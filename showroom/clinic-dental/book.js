/* One page: treatment > dentist > day > free time > details. Choices are kept in the URL. */
(() => {
const { CLINIC: C, TREATMENTS, DENTISTS, WEEK, iso, addDays, dateOf, nice, treatment, dentist, dentistsFor, slotsFor, nextFree } = PD;
const { $, esc, inr, img, when, params, setParams, valid, values } = UI;
const form = $("#book"), sel = $("#treat");
const records = () => Kit.list("appointment");
const q = params();
const s = { t: treatment(q.get("t")) ? q.get("t") : "checkup", doctor: "", date: "", time: "" };

const start = dentist(q.get("doctor"));
if (start) {
  s.doctor = start.id;
  if (!start.does.includes(s.t)) s.t = "checkup";
  const slots = /^\d{4}-\d\d-\d\d$/.test(q.get("date")) ? slotsFor(start, q.get("date"), records()) : [];
  if (slots.some(x => x.state === "free")) {
    s.date = q.get("date");
    if (slots.some(x => x.time === q.get("time") && x.state === "free")) s.time = q.get("time");
  }
}
sel.innerHTML = TREATMENTS.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join("");
form.elements["Note"].value = (q.get("why") || "").slice(0, 200);

const slotNow = () => s.doctor && s.date && s.time ? slotsFor(dentist(s.doctor), s.date, records()).find(x => x.time === s.time) : null;

function draw() {
  sel.value = s.t;
  const able = dentistsFor(s.t);
  if (!able.some(d => d.id === s.doctor)) Object.assign(s, { doctor: able.length === 1 ? able[0].id : "", date: "", time: "" });
  $("#who").innerHTML = able.map(d => { const n = nextFree(d, records()); return `<button type="button" data-doc="${d.id}" aria-pressed="${d.id === s.doctor}">${img(d.photo, "", 64, 64, `style="object-position:${d.pos}"`)}<span><b>${esc(d.name)}</b><small>${n ? `Next free ${esc(when(n.date))}, ${n.time}` : "No free time in three weeks"}</small></span></button>`; }).join("");
  const d = dentist(s.doctor);
  if (!d) {
    $("#days").innerHTML = "";
    $("#times").innerHTML = `<p class="note">Choose a dentist to see free days and times.</p>`;
  } else {
    const days = Array.from({ length: 14 }, (_, i) => {
      const date = iso(addDays(new Date(), i)), slots = slotsFor(d, date, records()), free = slots.filter(x => x.state === "free").length;
      return { date, free, label: !slots.length ? "Off" : free ? `${free} free` : "Full" };
    });
    if (!days.some(x => x.date === s.date && x.free)) Object.assign(s, { date: days.find(x => x.free)?.date || "", time: "" });
    if (slotNow()?.state !== "free") s.time = "";
    $("#days").innerHTML = days.map(x => { const dt = dateOf(x.date); return `<button type="button" data-date="${x.date}"${x.free ? "" : " disabled"} aria-pressed="${x.date === s.date}"><small>${WEEK[dt.getDay()]}</small><b>${dt.getDate()}</b><small>${x.label}</small></button>`; }).join("");
    const slots = s.date ? slotsFor(d, s.date, records()) : [];
    const part = (title, list) => list.length ? `<h3>${title}</h3><div class="times">${list.map(x => `<button type="button" data-time="${x.time}"${x.state === "free" ? "" : " disabled"} aria-pressed="${x.time === s.time}" aria-label="${x.time}${x.state === "taken" ? ", already booked" : x.state === "past" ? ", time has passed" : ""}">${x.time}</button>`).join("")}</div>` : "";
    $("#times").innerHTML = s.date ? part("Morning", slots.filter(x => x.min < 720)) + part("Afternoon and evening", slots.filter(x => x.min >= 720)) + `<p class="note">Crossed out times are booked or have passed.</p>` : `<p class="note">No free time in the next two weeks. Please call ${C.phoneShown}.</p>`;
    const on = $('#days [aria-pressed="true"]');
    if (on) $("#days").scrollLeft = on.offsetLeft - 8;
  }
  const t = treatment(s.t);
  $("#summary").innerHTML = [["Treatment", t.name], ["Dentist", d?.name], ["Day", s.date && nice(s.date)], ["Time", s.time], ["Starting fee", `${inr(t.fee)} (sample)`]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v || "Not chosen")}</dd></div>`).join("");
  setParams({ t: s.t, doctor: s.doctor, date: s.date, time: s.time });
}

sel.onchange = () => { s.t = sel.value; s.time = ""; draw(); };
form.addEventListener("click", e => {
  const b = e.target.closest("button[type=button]");
  if (!b || b.disabled) return;
  const v = b.dataset;
  let key;
  if (v.doc) { if (v.doc !== s.doctor) Object.assign(s, { doctor: v.doc, date: "", time: "" }); key = `[data-doc="${v.doc}"]`; }
  else if (v.date) { s.date = v.date; s.time = ""; key = `[data-date="${v.date}"]`; }
  else if (v.time) { s.time = v.time; key = `[data-time="${v.time}"]`; $("#slot-err").textContent = ""; }
  else return;
  draw();
  $(key, form)?.focus({ preventScroll: true });
});

form.onsubmit = e => {
  e.preventDefault();
  const slot = slotNow();
  if (!slot || slot.state !== "free") {
    s.time = ""; draw();
    $("#slot-err").textContent = "Choose a dentist, day and free time.";
    ($("#times button:not(:disabled)") || $("#who button"))?.focus();
    return;
  }
  if (!valid(form)) return;
  const d = dentist(s.doctor), v = values(form);
  const record = Kit.save("appointment", { Patient: v.Patient, Phone: v.Phone, Age: v.Age, Treatment: treatment(s.t).name, Dentist: d.name, Date: s.date, Time: s.time, Note: v.Note || "" });
  const box = Kit.confirm($("#booking"), record, { title: "Your slot is held", text: `The desk will confirm by phone or WhatsApp. Please come ten minutes before ${s.time}.`, again: "Book another" });
  box.querySelector("button").onclick = () => location.assign("book.html");
  history.replaceState(null, "", "book.html");
  box.tabIndex = -1; box.focus({ preventScroll: true }); box.scrollIntoView();
};

/* Another tab may take the slot or cancel one. */
addEventListener("storage", () => { if (!$("#booking").hidden) draw(); });
draw();
})();
