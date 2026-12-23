(() => {
const KEY = "jalakam_list", $ = id => document.getElementById(id), f = $("opening");
let list = [], editing = -1, unit = "mm";
try {
  list = JSON.parse(localStorage.getItem(KEY)).filter(o => TYPES[o.type] && COLOURS[o.colour] && GLASS[o.glass] && MATERIALS[o.material] && !problem(o));
} catch { list = []; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };

$("types").insertAdjacentHTML("beforeend", Object.entries(TYPES).map(([k, t], i) => `<label class="tile"><input type="radio" name="type" value="${k}"${i ? "" : " checked"}><span>${drawing({ type: k, w: t.door ? 1500 : k === "ventilator" ? 700 : 1200, h: t.door ? 2100 : k === "ventilator" ? 500 : 1200, colour: "Dark grey", glass: "Clear 5 mm" }, { dims: false })}${t.name}</span></label>`).join(""));
$("colours").insertAdjacentHTML("beforeend", swatches("colour", "White"));
f.material.innerHTML = options(MATERIALS, "uPVC");
f.glass.innerHTML = options(GLASS, "Clear 5 mm");

const toMM = v => Math.round(unit === "ft" ? v * 304.8 : +v);
const fromMM = mm => unit === "ft" ? Math.round(mm / 304.8 * 1000) / 1000 : mm;
const show = mm => unit === "ft" ? (mm / 304.8).toFixed(1) : mm;
function current() {
  const v = new FormData(f);
  return { room: String(v.get("room") || "").trim().slice(0, 40), type: v.get("type"), w: toMM(v.get("w")), h: toMM(v.get("h")), material: v.get("material"), colour: v.get("colour"), glass: v.get("glass"), mesh: v.get("mesh") === "on", qty: Number(v.get("qty")) };
}
function put(o) {
  f.room.value = o.room || "";
  f.querySelector(`[name=type][value="${o.type}"]`).checked = true;
  f.w.value = fromMM(o.w); f.h.value = fromMM(o.h);
  f.material.value = o.material; f.glass.value = o.glass; f.qty.value = o.qty;
  f.querySelector(`[name=colour][value="${o.colour}"]`).checked = true;
  f.mesh.checked = !!o.mesh;
}
function preview() {
  const o = current(), t = TYPES[o.type], bad = problem(o);
  f.mesh.disabled = !t.mesh;
  $("limits").textContent = `${t.name}: width ${show(t.w[0])} to ${show(t.w[1])} ${unit}, height ${show(t.h[0])} to ${show(t.h[1])} ${unit}.`;
  if (o.w > 0 && o.h > 0) $("svg").innerHTML = drawing(o);
  const r = bad ? null : range([o]);
  $("price").textContent = bad ? "Check the size" : `${Kit.inr(r.low)} to ${Kit.inr(r.high)}`;
  $("error").textContent = bad;
  $("advice").textContent = bad ? "" : advice(o);
}
function drawList() {
  const r = range(list);
  $("items").innerHTML = list.map((o, i) => `<li><div class="mini">${drawing(o)}</div><div><h3>${i + 1}. ${Kit.esc(o.room || TYPES[o.type].name)}</h3><p>${Kit.esc(describe({ ...o, room: "" }))}</p><p class="line-price">${Kit.inr(range([o]).low)} to ${Kit.inr(range([o]).high)}</p>
<p class="row-actions"><button type="button" data-edit="${i}">Edit</button><button type="button" data-copy="${i}">Duplicate</button><button type="button" data-del="${i}">Remove</button></p></div></li>`).join("");
  $("empty").hidden = list.length > 0;
  $("totals").hidden = !list.length;
  $("total").textContent = `${Kit.inr(r.low)} to ${Kit.inr(r.high)}`;
  $("count").textContent = `${r.units} ${r.units === 1 ? "unit" : "units"}, about ${Math.round(r.area)} sq ft`;
  $("list-count").textContent = list.length;
  save();
}
const stopEdit = () => { editing = -1; $("add-btn").textContent = "Add to list"; $("cancel").hidden = true; };
f.addEventListener("input", e => {
  if (e.target.name === "unit") {
    const w = toMM(f.w.value), h = toMM(f.h.value);
    unit = e.target.value;
    f.w.value = fromMM(w); f.h.value = fromMM(h);
    f.w.step = f.h.step = unit === "ft" ? "0.001" : "1";
  }
  if (e.target.name === "type") {
    const p = PRODUCTS.find(x => x.type === e.target.value);
    f.w.value = fromMM(p.start[0]); f.h.value = fromMM(p.start[1]);
    f.glass.value = TYPES[p.type].door ? "Toughened 6 mm" : p.type === "ventilator" ? "Frosted" : "Clear 5 mm";
  }
  preview();
});
f.addEventListener("submit", e => {
  e.preventDefault();
  const o = current(), bad = problem(o);
  if (bad) { $("error").textContent = bad; return; }
  if (!TYPES[o.type].mesh) o.mesh = false;
  const done = editing >= 0 ? "Opening updated." : "Added to your list.";
  if (editing >= 0) list[editing] = o; else list.push(o);
  stopEdit(); f.room.value = ""; f.qty.value = 1; drawList(); preview();
  $("said").textContent = `${done} ${list.length} in the list.`;
});
$("cancel").onclick = () => { stopEdit(); preview(); };
$("items").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.edit) { editing = +b.dataset.edit; put(list[editing]); preview(); $("add-btn").textContent = "Save changes"; $("cancel").hidden = false; f.scrollIntoView(); f.room.focus({ preventScroll: true }); return; }
  if (b.dataset.copy) list.splice(+b.dataset.copy + 1, 0, { ...list[+b.dataset.copy] });
  if (b.dataset.del) list.splice(+b.dataset.del, 1);
  stopEdit(); drawList();
});
$("print").onclick = () => window.print();
$("printed").textContent = Kit.day(Kit.isoDay(0));

const send = $("send");
send.elements["Measure date"].min = Kit.isoDay(1);
/* registered before Kit.form, so a failed check stops the kit from saving */
send.addEventListener("submit", e => {
  const d = send.elements["Measure date"];
  const bad = !list.length ? "Add at least one window or door to the list first." : new Date(d.value + "T00:00").getDay() === 0 ? "We do not measure on Sundays. Pick another day." : "";
  $("send-error").textContent = bad;
  if (bad) { e.preventDefault(); e.stopImmediatePropagation(); }
});
Kit.form(send, {
  kind: "quote", title: "Quote request sent", text: "We will call, then measure at the site before giving a written price.", again: "Back to the form",
  extra: () => { const r = range(list); return { Openings: list.map(describe).join(" | "), "Rough price": `${Kit.inr(r.low)} to ${Kit.inr(r.high)}` }; }
});

/* a size passed in from the home or product page */
const q = new URLSearchParams(location.search);
const start = { room: "", type: "sliding", w: 1500, h: 1200, material: "uPVC", colour: "White", glass: "Clear 5 mm", mesh: false, qty: 1 };
if (TYPES[q.get("type")]) {
  Object.assign(start, { type: q.get("type"), w: +q.get("w") || start.w, h: +q.get("h") || start.h });
  if (MATERIALS[q.get("material")]) start.material = q.get("material");
  if (COLOURS[q.get("colour")]) start.colour = q.get("colour");
  if (GLASS[q.get("glass")]) start.glass = q.get("glass");
}
put(start); preview(); drawList();
})();
