(() => {
const $ = id => document.getElementById(id);
const SLOTS = ["10:00", "11:30", "14:00", "16:00", "17:30"];
const form = $("book-form");
const want = new URLSearchParams(location.search).get("d");
const chosen = DESIGNERS.some(d => d.id === want) ? want : DESIGNERS[0].id;
$("who").insertAdjacentHTML("beforeend", DESIGNERS.map(d => `<label class="pick"><input type="radio" name="Designer" value="${d.name}" data-id="${d.id}" required${d.id === chosen ? " checked" : ""}><img src="images/${d.img}.jpg" alt=""><span><b>${d.name}</b>${d.works}</span></label>`).join(""));
const value = name => (form.querySelector(`[name="${name}"]:checked`) || {}).value || "";
/* a slot is free when this designer has no live visit then, and it is not already past today */
function free(designer, date, time) {
  const now = new Date();
  if (date === Kit.isoDay(0) && time <= `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`) return false;
  return !Kit.list("visit").some(r => r.status !== "Cancelled" && r.data.Designer === designer && r.data.Date === date && r.data.Time === time);
}
const days = [];
for (let i = 0; days.length < 12; i++) if (new Date(Kit.isoDay(i) + "T00:00").getDay() !== 0) days.push(Kit.isoDay(i));
function draw() {
  const who = value("Designer"), was = value("Date"), wasTime = value("Time");
  const open = d => SLOTS.some(t => free(who, d, t));
  const date = was && open(was) ? was : days.find(open);
  $("days").innerHTML = days.map(d => { const x = new Date(d + "T00:00"); return `<label class="day"><input type="radio" name="Date" value="${d}" required${d === date ? " checked" : ""}${open(d) ? "" : " disabled"}><span><small>${x.toLocaleDateString("en-IN", { weekday: "short" })}</small>${x.getDate()} ${x.toLocaleDateString("en-IN", { month: "short" })}</span></label>`; }).join("");
  $("times").innerHTML = SLOTS.map(t => { const ok = date && free(who, date, t); return `<label class="day"><input type="radio" name="Time" value="${t}" required${ok ? "" : " disabled"}${ok && t === wasTime ? " checked" : ""}><span>${t}${ok ? "" : "<small>Taken</small>"}</span></label>`; }).join("");
}
form.addEventListener("change", e => { if (e.target.name === "Designer" || e.target.name === "Date") { const n = e.target.name, v = e.target.value; draw(); form.querySelector(`[name="${n}"][value="${v}"]`).focus(); } });
/* runs before the kit saves: stops a slot taken meanwhile in another tab */
form.addEventListener("submit", e => {
  if (!free(value("Designer"), value("Date"), value("Time"))) { e.preventDefault(); e.stopImmediatePropagation(); $("warn").textContent = "That time was just taken. Please pick another."; draw(); }
  else $("warn").textContent = "";
});
Kit.form(form, { kind: "visit", title: "Visit requested", text: "The designer will call to confirm the time and address.", again: "Book another" });
form.addEventListener("reset", () => setTimeout(draw));
addEventListener("storage", draw);
draw();
})();
