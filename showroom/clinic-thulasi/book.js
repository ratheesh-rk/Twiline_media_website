/* Department > doctor > date and time > patient details > token. */
(() => {
const { CLINIC: C, DEPTS, DOCTORS, iso, addDays, dateOf, nice, WEEK, dept, doctor, doctorsIn, slotsFor, nextFree } = TC;
const { $, esc, when, img } = UI;
const records = () => Kit.list("appointment");
const q = new URLSearchParams(location.search);
const state = { step: 1, dept: "", doctor: "", date: "", time: "" };

/* Prefill from links elsewhere on the site, but never with a slot that is not free. */
const start = doctor(q.get("doctor"));
if (start) {
  Object.assign(state, { dept: start.dept, doctor: start.id, step: 3 });
  const date = q.get("date"), time = q.get("time");
  if (date && slotsFor(start, date, records()).some(s => s.state === "free")) {
    state.date = date;
    if (slotsFor(start, date, records()).some(s => s.time === time && s.state === "free")) { state.time = time; state.step = 4; }
  }
} else if (dept(q.get("dept"))) Object.assign(state, { dept: q.get("dept"), step: 2 });

const panel = $("#panel"), slip = $("#slip"), steps = $("#steps"), form = $("#patient");
const slotNow = () => state.doctor && state.date && state.time ? slotsFor(doctor(state.doctor), state.date, records()).find(s => s.time === state.time) : null;
const reachable = n => n === 1 || (n === 2 && state.dept) || (n === 3 && state.doctor) || (n === 4 && state.time);

function go(step, note) {
  state.step = step;
  draw(note);
  const h = $("#panel h2, #patient h2:not([hidden])", $(".book-main"));
  const target = step === 4 ? $("#patient h2") : h;
  target?.focus({ preventScroll: true });
  if ($(".book-main").getBoundingClientRect().top < 0) $(".book-main").scrollIntoView();
}

function draw(note = "") {
  const d = doctor(state.doctor);
  steps.innerHTML = ["Department", "Doctor", "Date and time", "Your details"].map((t, i) => {
    const n = i + 1;
    return `<li class="${n === state.step ? "on" : n < state.step ? "done" : ""}"><button type="button" data-step="${n}"${reachable(n) ? "" : " disabled"}${n === state.step ? ' aria-current="step"' : ""}><i>${n}</i><span>${t}</span></button></li>`;
  }).join("");
  const slot = slotNow();
  slip.innerHTML = `<h2>Your appointment</h2><dl>
    <div><dt>Department</dt><dd>${state.dept ? esc(dept(state.dept).name) : "–"}</dd></div>
    <div><dt>Doctor</dt><dd>${d ? esc(d.name) : "–"}</dd></div>
    <div><dt>Date</dt><dd>${state.date ? nice(state.date) : "–"}</dd></div>
    <div><dt>Time</dt><dd>${state.time || "–"}</dd></div>
    <div><dt>Fee at the desk</dt><dd>${d ? `${Kit.inr(d.fee)} (sample)` : "–"}</dd></div></dl>
    <p class="slip-token">Token <b>${slot ? slot.token : "–"}</b></p>`;
  form.hidden = state.step !== 4; panel.hidden = state.step === 4;
  const msg = note ? `<p class="alert" role="alert">${esc(note)}</p>` : "";

  if (state.step === 1) panel.innerHTML = `${msg}<h2 tabindex="-1">Which department?</h2><div class="pick">${DEPTS.map(x => `<button type="button" data-dept="${x.id}" aria-pressed="${x.id === state.dept}">${img(x.photo, "", 120, 90, true)}<span><b>${esc(x.name)}</b><small>${esc(x.short)}</small></span></button>`).join("")}</div>`;

  if (state.step === 2) panel.innerHTML = `${msg}<h2 tabindex="-1">Which doctor?</h2><div class="pick">${doctorsIn(state.dept).map(x => { const n = nextFree(x, records()); return `<button type="button" data-doc="${x.id}" aria-pressed="${x.id === state.doctor}">${img(x.photo, "", 72, 90, true)}<span><b>${esc(x.name)}</b><small>${esc(x.quals)}</small><em>${n ? `Next free: ${when(n.date)}, ${n.time}` : "No free slot in three weeks"}</em></span></button>`; }).join("")}</div>`;

  if (state.step === 3) {
    const days = Array.from({ length: 14 }, (_, i) => {
      const date = iso(addDays(new Date(), i)), slots = slotsFor(d, date, records()), free = slots.filter(s => s.state === "free").length;
      return { date, free, label: !slots.length ? "Off" : free ? `${free} free` : slots.every(s => s.state === "past") ? "Over" : "Full" };
    });
    if (!days.some(x => x.date === state.date && x.free)) state.date = days.find(x => x.free)?.date || "";
    const slots = state.date ? slotsFor(d, state.date, records()) : [];
    const group = (title, list) => list.length ? `<h3>${title}</h3><div class="slots">${list.map(s => `<button type="button" data-time="${s.time}" class="${s.state}"${s.state === "free" ? "" : " disabled"} aria-pressed="${s.time === state.time}" aria-label="${s.time}, ${s.state === "free" ? `token ${s.token}` : s.state === "taken" ? "already booked" : "time has passed"}">${s.time}<small>${s.state === "free" ? `Token ${s.token}` : s.state === "taken" ? "Booked" : "Passed"}</small></button>`).join("")}</div>` : "";
    panel.innerHTML = `${msg}<h2 tabindex="-1">Pick a date and a free time</h2>
      <div class="days" role="group" aria-label="Date">${days.map(x => { const dt = dateOf(x.date); return `<button type="button" data-date="${x.date}"${x.free ? "" : " disabled"} aria-pressed="${x.date === state.date}"><small>${WEEK[dt.getDay()]}</small><b>${dt.getDate()}</b><small>${x.label}</small></button>`; }).join("")}</div>
      ${state.date ? group("Morning", slots.filter(s => s.min < 720)) + group("Afternoon and evening", slots.filter(s => s.min >= 720)) : `<p class="alert">No free time in the next two weeks. Please call ${C.phoneShown}.</p>`}
      <p class="note">Booked and passed times cannot be chosen.</p>`;
    const on = $('.days [aria-pressed="true"]', panel);
    if (on) $(".days", panel).scrollLeft = on.offsetLeft - $(".days", panel).offsetLeft - 8;
  }
}

$(".book").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  const v = b.dataset;
  if (v.step) go(Number(v.step));
  else if (v.dept) { if (v.dept !== state.dept) Object.assign(state, { dept: v.dept, doctor: "", date: "", time: "" }); go(2); }
  else if (v.doc) { if (v.doc !== state.doctor) Object.assign(state, { doctor: v.doc, date: "", time: "" }); go(3); }
  else if (v.date) { state.date = v.date; state.time = ""; draw(); $(`[data-date="${v.date}"]`, panel).focus({ preventScroll: true }); }
  else if (v.time) { state.time = v.time; go(4); }
});

/* ---------- patient details ---------- */
const rules = {
  Patient: v => v.trim().length >= 2 ? "" : "Enter the patient's name.",
  Phone: v => /^(?:\+?91[\s-]?|0)?\d{5}[\s-]?\d{5}$/.test(v.trim()) ? "" : "Enter a 10 digit phone number.",
  Age: v => /^\d{1,3}$/.test(v.trim()) && Number(v) <= 120 ? "" : "Enter the age in years, 0 to 120.",
  consent: (v, el) => el.checked ? "" : "Tick this so the desk can contact you."
};
function check(el) {
  const msg = rules[el.name]?.(el.value, el) || "", out = document.getElementById(`${el.id}-err`);
  el.setAttribute("aria-invalid", Boolean(msg));
  if (out) out.textContent = msg;
  return !msg;
}
form.addEventListener("input", e => { if (e.target.getAttribute("aria-invalid") === "true") check(e.target); });
form.addEventListener("submit", e => {
  e.preventDefault();
  const bad = [...form.elements].filter(el => rules[el.name] && !check(el));
  if (bad.length) { bad[0].focus(); return; }
  const slot = slotNow();
  if (!slot || slot.state !== "free") { state.time = ""; go(3, "That time has just been taken or has passed. Please choose another."); return; }
  const f = form.elements, d = doctor(state.doctor);
  const record = Kit.save("appointment", {
    Patient: f.Patient.value.trim(), Phone: f.Phone.value.trim(), Age: f.Age.value.trim(), Visit: f.Visit.value,
    Department: dept(d.dept).name, Doctor: d.name, Date: state.date, Time: state.time, Token: String(slot.token), Reason: f.Reason.value.trim()
  });
  const book = $(".book");
  const box = Kit.confirm(book, record, { title: "Your slot is held", text: `The desk will confirm by phone or WhatsApp. Please arrive ten minutes before ${state.time} and show this token at the desk.`, again: "Book another" });
  box.insertAdjacentHTML("afterbegin", `<p class="token"><span>Token</span><b>${slot.token}</b><span>${esc(d.name)}<br>${nice(state.date)}, ${state.time}</span></p>`);
  box.querySelector("button").onclick = () => location.assign("book.html");
  history.replaceState(null, "", "book.html");
  box.tabIndex = -1; box.focus({ preventScroll: true }); box.scrollIntoView();
});

/* Another tab may take the slot or cancel one. */
addEventListener("storage", () => {
  if ($(".book").hidden) return;
  if (state.time && slotNow()?.state !== "free") { state.time = ""; go(3, "That time has just been taken. Please choose another."); }
  else draw();
});
draw();
})();
