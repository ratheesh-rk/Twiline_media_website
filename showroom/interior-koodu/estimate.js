(() => {
const KEY = "koodu_estimate";
const $ = id => document.getElementById(id);
let rooms;
try { rooms = JSON.parse(localStorage.getItem(KEY)).filter(r => ROOMS[r.type]); } catch { rooms = null; }
if (!rooms) rooms = [newRoom("kitchen"), newRoom("bedroom")];
const asked = new URLSearchParams(location.search).get("room");
if (ROOMS[asked] && !rooms.some(r => r.type === asked)) rooms.push(newRoom(asked));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(rooms)); } catch {} };
const opts = (obj, sel) => Object.keys(obj).map(k => `<option${k === sel ? " selected" : ""}>${k}</option>`).join("");
const lakh = n => money(n);

$("add").innerHTML = Object.entries(ROOMS).map(([k, r]) => `<button type="button" data-add="${k}">+ ${r.label}</button>`).join("");

function drawRooms() {
  const e = estimate(rooms);
  $("rooms").innerHTML = rooms.length ? e.rooms.map((x, i) => {
    const def = ROOMS[x.room.type];
    return `<article class="room" data-i="${i}"><header><h2>${x.name}</h2><button type="button" class="link" data-remove>Remove</button></header>
<div class="fields"><label>Size<select data-f="size">${def.sizes.map((s, n) => `<option value="${n}"${n === x.room.size ? " selected" : ""}>${s}</option>`).join("")}</select></label>
<label>Board<select data-f="carcass">${opts(RATES.carcass, x.room.carcass)}</select></label>
<label>Shutter finish<select data-f="finish">${opts(RATES.finish, x.room.finish)}</select></label>
${def.counter ? `<label>Counter<select data-f="counter">${opts(RATES.counter, x.room.counter)}</select></label>` : ""}</div>
<fieldset><legend>Include</legend>${def.items.map(it => `<label class="check"><input type="checkbox" data-item="${it.id}"${x.room.items.includes(it.id) ? " checked" : ""}> ${it.label}</label>`).join("")}</fieldset>
<p class="room-total">Room total <b></b></p></article>`;
  }).join("") : `<p class="empty">No rooms yet. Add one above.</p>`;
  drawSheet();
}
function drawSheet() {
  const e = estimate(rooms);
  document.querySelectorAll(".room").forEach((el, i) => el.querySelector(".room-total b").textContent = lakh(e.rooms[i].total));
  $("lines").innerHTML = e.rooms.map(r => `<tbody><tr><th colspan="2" scope="rowgroup">${r.name}<small>${ROOMS[r.room.type].sizes[r.room.size]} · ${r.room.carcass} · ${r.room.finish}</small></th></tr>${r.lines.map(l => `<tr><td>${l.label}<small>${l.detail}</small></td><td>${lakh(l.amount)}</td></tr>`).join("") || `<tr><td colspan="2">Nothing selected</td></tr>`}</tbody>`).join("") +
    (e.work ? `<tbody class="sum"><tr><td>Work</td><td>${lakh(e.work)}</td></tr><tr><td>Design and site supervision, 8%</td><td>${lakh(e.fee)}</td></tr></tbody>` : "");
  $("range").textContent = e.work ? `${lakh(e.low)} to ${lakh(e.high)}` : "Add a room";
  $("send-btn").disabled = !e.work;
  $("print").disabled = !e.work;
  save();
}
$("main").addEventListener("click", ev => {
  const add = ev.target.closest("[data-add]"), rem = ev.target.closest("[data-remove]");
  if (add) { rooms.push(newRoom(add.dataset.add)); drawRooms(); document.querySelector(".room:last-child select").focus(); }
  if (rem) { rooms.splice(+rem.closest(".room").dataset.i, 1); drawRooms(); }
});
$("rooms").addEventListener("change", ev => {
  const r = rooms[+ev.target.closest(".room").dataset.i], t = ev.target;
  if (t.dataset.f) r[t.dataset.f] = t.dataset.f === "size" ? +t.value : t.value;
  if (t.dataset.item) r.items = t.checked ? [...r.items, t.dataset.item] : r.items.filter(x => x !== t.dataset.item);
  drawSheet();
});
$("date").textContent = Kit.day(Kit.isoDay(0));
$("print").onclick = () => window.print();
Kit.form($("send"), {
  kind: "estimate", title: "Estimate sent", text: "A designer will call to fix a site measurement.",
  extra: () => {
    const e = estimate(rooms);
    return { Rooms: e.rooms.map(r => `${r.name} (${ROOMS[r.room.type].sizes[r.room.size]}, ${r.room.finish}): ${lakh(r.total)}`).join("; "), Estimate: `${lakh(e.low)} to ${lakh(e.high)}` };
  }
});
drawRooms();
})();
