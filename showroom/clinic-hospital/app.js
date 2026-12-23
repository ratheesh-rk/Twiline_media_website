(() => {
const { HOSP: H, DEPTS, DOCTORS, PACKAGES, iso, addDays, dateOf, nice, WEEK, dept, doctor, doctorsIn, worksOn, slotsFor, nextFree, pack, checkSlots, t12 } = TC;
const { esc, inr, isoDay } = Kit;
const $ = (s, r = document) => r.querySelector(s);
const q = new URLSearchParams(location.search);
const page = document.body.dataset.page;
const records = () => Kit.list("appointment");
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const when = d => d === isoDay(0) ? "Today" : d === isoDay(1) ? "Tomorrow" : nice(d);
const img = (name, alt, pos = "50% 50%", lazy = true) => `<img src="../_clinic/img/${name}.jpg" alt="${esc(alt)}" style="object-position:${pos}"${lazy ? ' loading="lazy"' : ""}>`;
const face = d => `<span class="face${d.photo === "doctor02" ? " face-zoom" : ""}">${img(d.photo, d.name, d.pos)}</span>`;
const setUrl = obj => {
  const p = new URLSearchParams();
  Object.entries(obj).forEach(([k, v]) => v && p.set(k, v));
  history.replaceState(null, "", location.pathname + (p.size ? `?${p}` : ""));
};

const PATHS = {
  dental: "M7.5 3C4.5 3 3.5 5.5 4 8.5c.4 2.3 1.4 3.3 1.8 6 .4 2.8.8 6.500 2.2 6.500 1.8 0 1.5-6 4-6s2.200 6 4 6c1.400 0 1.800-3.700 2.200-6.500.4-2.700 1.400-3.700 1.800-6 .5-3-.5-5.500-3.500-5.500-2 0-2.800 1-4.500 1s-2.500-1-4.500-1z",
  eye: "M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  ortho: "M7 14l7-7a2.500 2.500 0 1 1 3.500-1.500A2.500 2.500 0 1 1 17 10l-7 7a2.500 2.500 0 1 1-3.500 1.500A2.500 2.500 0 1 1 7 14z",
  women: "M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 15v7M8.500 19h7",
  cardio: "M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 6a4.500 4.500 0 0 1 9 2.500C21 14.500 12 20 12 20zM5 11.500h3.500L10 9l3 5.500 1.500-3H19",
  neuro: "M12 5a3.500 3.500 0 0 0-6.500 2A3.500 3.500 0 0 0 4 13a3.500 3.500 0 0 0 4 5.500A2.500 2.500 0 0 0 12 18V5zm0 0a3.500 3.500 0 0 1 6.500 2A3.500 3.500 0 0 1 20 13a3.500 3.500 0 0 1-4 5.500A2.500 2.500 0 0 1 12 18",
  medicine: "M6 3v6a5 5 0 0 0 10 0V3M11 14v2a5 5 0 0 0 10 0v-2M21 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  emergency: "M3 6h11v11H3zM14 9h4l3 4v4h-7M7 17a2 2 0 1 0 .1 0M17 17a2 2 0 1 0 .1 0M8.500 8.500v5M6 11h5",
  phone: "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"
};
const icon = id => `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[id]}"/></svg>`;

/* ---------- header and footer ---------- */
const NAV = [["index.html", "Home", "home"], ["specialities.html", "Specialities", "specialities"], ["doctors.html", "Find a doctor", "doctors"], ["checkups.html", "Health checks", "checkups"], ["emergency.html", "Emergency", "emergency"]];
const active = { department: "specialities", book: "doctors" }[page] || page;
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
<div class="strip"><div class="wrap"><span>${esc(H.area)}</span><a href="tel:${H.phone}">${icon("phone")}Ambulance and emergency <b>${H.phoneShown}</b> (sample)</a></div></div>
<header class="top"><div class="wrap">
  <a class="logo" href="index.html"><svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0a57b5"/><path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="#fff"/></svg><span><b>Neelima</b><small>Multispeciality Hospital</small></span></a>
  <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">${NAV.map(([h, t, id]) => `<a href="${h}"${id === active ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="book.html">Book appointment</a></nav>
</div></header>`);
const menu = $(".menu");
menu.onclick = () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", open); $("#nav").classList.toggle("open", open); };
addEventListener("keydown", e => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); } });
document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><div class="wrap">
  <div><h2>Neelima Hospital</h2><p>${esc(H.area)} (sample address)</p><p><a href="tel:${H.phone}">${H.phoneShown}</a></p><p><a href="${esc(Kit.waUrl("Hello Neelima Hospital,"))}" target="_blank" rel="noopener">Message us on WhatsApp</a></p></div>
  <div><h2>Hours</h2><p>Casualty and ambulance: all day, every day</p><p>Outpatient: Monday to Saturday, 8 am to 8 pm</p><p>Health checks: Monday to Saturday, from 7 am</p></div>
  <div><h2>Pages</h2>${NAV.map(([h, t]) => `<p><a href="${h}">${t}</a></p>`).join("")}<p><a href="owner.html">Front desk view</a></p></div>
  <p class="demo">Demo website. The hospital, doctors, fees, timings, packages and phone numbers are samples. Photos show stock models and places.</p>
</div></footer>`);

const deptCard = d => `<li><a href="department.html?id=${d.id}"><i>${icon(d.id)}</i><b>${esc(d.name)}</b><span>${esc(d.short)}</span></a></li>`;
const docCard = d => {
  const n = nextFree(d, records());
  return `<li class="doc">${face(d)}<div class="doc-info"><h3>${esc(d.name)}</h3><p class="tag">${esc(dept(d.dept).name)}</p><p>${esc(d.quals)}</p><p>Speaks ${esc(d.langs)}</p><p>${d.days.length === 6 && !d.days.includes(0) ? "Monday to Saturday" : d.days.map(x => WEEK[x]).join(", ")} · ${inr(d.fee)}</p></div>
  <div class="doc-go">${n ? `<p>Next free<b>${when(n.date)}, ${n.time}</b></p><a class="btn" href="book.html?doctor=${d.id}&date=${n.date}">Book</a>` : `<p>No free time in three weeks. Call ${H.phoneShown}.</p><a class="btn ghost" href="book.html?doctor=${d.id}">See times</a>`}</div></li>`;
};
const deptOptions = (sel, first) => `<option value="">${first}</option>${DEPTS.map(d => `<option value="${d.id}"${d.id === sel ? " selected" : ""}>${esc(d.name)}</option>`).join("")}`;

/* ---------- date strip and slots ---------- */
function dayStrip(slotsOn, selected) {
  const days = Array.from({ length: 14 }, (_, i) => {
    const date = isoDay(i), s = slotsOn(date), free = s.filter(x => x.state === "free").length;
    return { date, free, label: !s.length ? "Off" : free ? `${free} free` : s.every(x => x.state === "past") ? "Over" : "Full" };
  });
  const date = days.some(x => x.date === selected && x.free) ? selected : days.find(x => x.free)?.date || "";
  return { date, html: `<div class="days" role="group" aria-label="Date">${days.map(x => { const d = dateOf(x.date); return `<button type="button" data-date="${x.date}"${x.free ? "" : " disabled"} aria-pressed="${x.date === date}"><small>${WEEK[d.getDay()]}</small><b>${d.getDate()}</b><small>${x.label}</small></button>`; }).join("")}</div>` };
}
const slotGrid = (title, list, time) => list.length ? `<h3>${title}</h3><div class="slots">${list.map(s => `<button type="button" data-time="${s.time}" class="${s.state}"${s.state === "free" ? "" : " disabled"} aria-pressed="${s.time === time}">${s.time}${s.state === "free" ? "" : `<small>${s.state === "taken" ? "Booked" : "Passed"}</small>`}</button>`).join("")}</div>` : "";

/* ---------- patient form ---------- */
const RULES = {
  Patient: v => v.trim().length >= 2 ? "" : "Enter the patient's name.",
  Phone: v => /^(?:\+?91[\s-]?|0)?\d{5}[\s-]?\d{5}$/.test(v.trim()) ? "" : "Enter a 10 digit phone number.",
  Age: v => /^\d{1,3}$/.test(v.trim()) && Number(v) <= 120 ? "" : "Enter the age in years, 0 to 120.",
  consent: (v, el) => el.checked ? "" : "Tick this so the desk can contact you."
};
const field = (name, label, attrs) => `<div class="field"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" ${attrs} aria-describedby="f-${name}-err"><p class="err" id="f-${name}-err"></p></div>`;
const patientFields = () => `${field("Patient", "Patient's name", 'autocomplete="name" maxlength="60"')}<div class="two">${field("Phone", "Phone number", 'type="tel" autocomplete="tel" maxlength="16"')}${field("Age", "Age", 'inputmode="numeric" maxlength="3"')}</div>
<div class="field"><label for="f-Reason">Reason for the visit (optional)</label><textarea id="f-Reason" name="Reason" rows="3" maxlength="200"></textarea></div>
<div class="field check"><label><input type="checkbox" name="consent" id="f-consent" aria-describedby="f-consent-err"> The hospital may call or message me about this booking.</label><p class="err" id="f-consent-err"></p></div>`;
function validate(el) {
  const msg = RULES[el.name]?.(el.value, el) || "";
  el.setAttribute("aria-invalid", Boolean(msg));
  const out = document.getElementById(`${el.id}-err`);
  if (out) out.textContent = msg;
  return !msg;
}
function wire(form, submit) {
  form.addEventListener("input", e => { if (e.target.getAttribute("aria-invalid") === "true") validate(e.target); });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const bad = [...form.elements].filter(el => RULES[el.name] && !validate(el));
    if (bad.length) bad[0].focus(); else submit(form.elements);
  });
}
function done(wrap, record, title, text, next) {
  const box = Kit.confirm(wrap, record, { title, text, again: "Book another" });
  box.querySelector("button").onclick = () => location.assign(next);
  box.tabIndex = -1; box.focus({ preventScroll: true }); box.scrollIntoView();
}

const PAGES = {
  home() {
    $("#finder").innerHTML = `<h2>Find a doctor</h2>
      <div class="field"><label for="h-dept">Department</label><select id="h-dept" name="dept">${deptOptions("", "All departments")}</select></div>
      <div class="two"><div class="field"><label for="h-q">Doctor's name (optional)</label><input id="h-q" name="q" type="search" maxlength="40"></div>
      <div class="field"><label for="h-day">Day</label><select id="h-day" name="day"><option value="">Any day</option>${DAYS.map((d, i) => `<option value="${i}">${d}</option>`).join("")}</select></div></div>
      <button class="btn wide" type="submit">Show doctors</button>`;
    const out = $("#soon");
    const show = () => {
      const id = $("#h-dept").value;
      const list = (id ? doctorsIn(id) : DOCTORS).map(d => ({ d, n: nextFree(d, records()) })).filter(x => x.n)
        .sort((a, b) => a.n.date.localeCompare(b.n.date) || a.n.min - b.n.min).slice(0, 3);
      out.innerHTML = list.length ? list.map(({ d, n }) => `<li><a href="book.html?doctor=${d.id}&date=${n.date}">${face(d)}<span><b>${esc(d.name)}</b><small>${esc(dept(d.dept).name)}</small></span><em>${when(n.date)}<br>${n.time}</em></a></li>`).join("") : `<li class="none">No free time soon. Call ${H.phoneShown}.</li>`;
    };
    $("#h-dept").onchange = show; show();
    $("#grid").innerHTML = DEPTS.map(deptCard).join("");
    $("#packs").innerHTML = PACKAGES.slice(0, 3).map(p => `<li><h3>${esc(p.name)}</h3><p>${esc(p.note)}</p><p class="price">${inr(p.price)} <small>sample · ${p.tests.length} items</small></p><a class="btn ghost" href="checkups.html?pkg=${p.id}">Book this check</a></li>`).join("");
  },

  specialities() {
    const input = $("#sq"), grid = $("#grid"), empty = $("#empty");
    input.value = q.get("q") || "";
    const draw = () => {
      const term = input.value.trim().toLowerCase();
      const list = DEPTS.filter(d => [d.name, d.short, ...d.sees].join(" ").toLowerCase().includes(term));
      grid.innerHTML = list.map(deptCard).join("");
      empty.hidden = list.length > 0;
      $("#count").textContent = `${list.length} of ${DEPTS.length} departments`;
      setUrl({ q: input.value.trim() });
    };
    input.oninput = draw;
    $("#clear").onclick = () => { input.value = ""; draw(); input.focus(); };
    $("form.search").onsubmit = e => e.preventDefault();
    draw();
  },

  department() {
    const d = dept(q.get("id")), root = $("#main");
    if (!d) { root.innerHTML = `<div class="wrap empty"><h1>Department not found</h1><p>The link may be old.</p><a class="btn" href="specialities.html">All specialities</a></div>`; return; }
    document.title = `${d.name} - Neelima Hospital, Edappally, Kochi`;
    const list = ul => `<ul class="ticks">${ul.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    root.innerHTML = `<div class="wrap crumbs"><a href="index.html">Home</a> / <a href="specialities.html">Specialities</a> / <span>${esc(d.name)}</span></div>
    <section class="wrap dhead"><div><i class="big">${icon(d.id)}</i><h1>${esc(d.name)}</h1><p>${esc(d.short)}</p>${d.id === "emergency" ? `<p><a class="btn red" href="tel:${H.phone}">Call ${H.phoneShown}</a></p>` : `<p><a class="btn" href="doctors.html?dept=${d.id}">Book in ${esc(d.name)}</a></p>`}</div><figure>${img(d.photo, d.alt, d.pos, false)}<figcaption>Representative photo</figcaption></figure></section>
    <section class="wrap cols"><div><h2>What we see</h2>${list(d.sees)}</div><div><h2>What to bring</h2>${list(d.bring)}</div></section>
    <section class="wrap"><h2>Doctors in ${esc(d.name)}</h2><ul class="docs">${doctorsIn(d.id).map(docCard).join("")}</ul></section>
    <nav class="wrap others" aria-label="Other departments"><h2>Other departments</h2>${DEPTS.filter(x => x !== d).map(x => `<a href="department.html?id=${x.id}">${esc(x.name)}</a>`).join("")}</nav>`;
  },

  doctors() {
    const f = $("#filters"), langs = [...new Set(DOCTORS.flatMap(d => d.langs.split(", ")))].sort();
    f.dept.innerHTML = deptOptions(q.get("dept"), "All departments");
    f.lang.innerHTML = `<option value="">Any language</option>${langs.map(l => `<option>${l}</option>`).join("")}`;
    f.day.innerHTML = `<option value="">Any day</option>${DAYS.map((d, i) => `<option value="${i}">${d}</option>`).join("")}`;
    f.q.value = q.get("q") || "";
    ["lang", "day"].forEach(k => { f[k].value = q.get(k) || ""; if (f[k].selectedIndex < 0) f[k].value = ""; });
    const draw = () => {
      const s = { dept: f.dept.value, q: f.q.value.trim(), lang: f.lang.value, day: f.day.value };
      const list = DOCTORS.filter(d => (!s.dept || d.dept === s.dept) && (!s.q || d.name.toLowerCase().includes(s.q.toLowerCase())) && (!s.lang || d.langs.split(", ").includes(s.lang)) && (s.day === "" || d.days.includes(Number(s.day))));
      $("#list").innerHTML = list.map(docCard).join("");
      $("#empty").hidden = list.length > 0;
      $("#count").textContent = `${list.length} ${list.length === 1 ? "doctor" : "doctors"}`;
      setUrl(s);
    };
    f.addEventListener("input", draw);
    f.onsubmit = e => e.preventDefault();
    $("#clear").onclick = () => { f.q.value = ""; f.dept.value = f.lang.value = f.day.value = ""; draw(); f.dept.focus(); };
    draw();
  },

  book() {
    const wrap = $("#booking"), pick = $("#who"), times = $("#times"), form = $("#patient");
    let d = doctor(q.get("doctor")), date = q.get("date") || "", time = q.get("time") || "";
    let dep = d ? d.dept : dept(q.get("dept")) ? q.get("dept") : "";
    form.innerHTML = `<h2>3. Patient details</h2>${patientFields()}<p class="summary" id="summary" aria-live="polite"></p><p class="err" id="form-err" role="alert"></p><button class="btn wide" type="submit">Request appointment</button>`;
    const slotNow = () => d && date && time ? slotsFor(d, date, records()).find(s => s.time === time && s.state === "free") : null;
    function draw() {
      const list = dep ? doctorsIn(dep) : DOCTORS;
      pick.innerHTML = `<h2>1. Doctor</h2><div class="two"><div class="field"><label for="b-dept">Department</label><select id="b-dept">${deptOptions(dep, "All departments")}</select></div>
        <div class="field"><label for="b-doc">Doctor</label><select id="b-doc"><option value="">Choose a doctor</option>${list.map(x => `<option value="${x.id}"${x === d ? " selected" : ""}>${esc(x.name)}${dep ? "" : ` (${esc(dept(x.dept).name)})`}</option>`).join("")}</select></div></div>
        ${d ? `<div class="chosen">${face(d)}<p><b>${esc(d.name)}</b><br>${esc(d.quals)}<br>${esc(d.about)}<br>Consultation ${inr(d.fee)} (sample), paid at the desk.</p></div>` : ""}`;
      let body = `<p class="hint">Choose a doctor to see free times.</p>`;
      if (d) {
        const strip = dayStrip(x => slotsFor(d, x, records()), date);
        date = strip.date;
        const slots = date ? slotsFor(d, date, records()) : [];
        if (!slots.some(s => s.time === time && s.state === "free")) time = "";
        body = strip.html + (date ? slotGrid("Morning", slots.filter(s => s.min < 720), time) + slotGrid("Afternoon and evening", slots.filter(s => s.min >= 720), time) : `<p class="hint">No free time in the next two weeks. Please call ${H.phoneShown}.</p>`);
      } else time = "";
      times.innerHTML = `<h2>2. Date and time</h2>${body}`;
      const on = $('.days [aria-pressed="true"]', times);
      if (on) $(".days", times).scrollLeft = on.offsetLeft - 8;
      const s = slotNow();
      $("#summary").textContent = s ? `${d.name}, ${nice(date)}, ${s.time}. Token ${s.token}.` : "No time chosen yet.";
      $("#form-err").textContent = "";
      setUrl({ doctor: d?.id, dept: d ? "" : dep, date: d ? date : "", time });
    }
    wrap.addEventListener("change", e => {
      if (e.target.id === "b-dept") { dep = e.target.value; if (d && dep && d.dept !== dep) d = undefined, date = time = ""; draw(); $("#b-dept").focus(); }
      if (e.target.id === "b-doc") { d = doctor(e.target.value); date = time = ""; draw(); $("#b-doc").focus(); }
    });
    times.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const isDate = Boolean(b.dataset.date);
      if (isDate) { date = b.dataset.date; time = ""; } else time = b.dataset.time;
      draw();
      $(isDate ? `[data-date="${date}"]` : `[data-time="${time}"]`, times)?.focus({ preventScroll: true });
    });
    wire(form, f => {
      const s = slotNow();
      if (!s) { draw(); $("#form-err").textContent = d ? "Choose a free time in step 2." : "Choose a doctor in step 1."; times.scrollIntoView(); return; }
      const record = Kit.save("appointment", { Patient: f.Patient.value.trim(), Phone: f.Phone.value.trim(), Age: f.Age.value.trim(), Department: dept(d.dept).name, Doctor: d.name, Date: date, Time: s.time, Token: String(s.token), Reason: f.Reason.value.trim() });
      history.replaceState(null, "", "book.html");
      done(wrap, record, `Token ${s.token} is held for you`, `The desk will confirm by phone or WhatsApp. Please arrive 15 minutes before ${s.time}.`, "book.html");
    });
    addEventListener("storage", () => { if (!wrap.hidden) draw(); });
    draw();
  },

  checkups() {
    const wrap = $("#booking"), times = $("#times"), form = $("#patient"), chips = $("#chips"), sel = () => form.Package;
    let group = ["women", "senior"].includes(q.get("for")) ? q.get("for") : "", chosen = pack(q.get("pkg"))?.id || "", date = q.get("date") || "", time = "";
    form.innerHTML = `<h2>3. Patient details</h2>${patientFields()}<p class="summary" id="summary" aria-live="polite"></p><p class="err" id="form-err" role="alert"></p><button class="btn wide" type="submit">Request health check</button>`;
    $("#pkg").innerHTML = `<option value="">Choose a health check</option>${PACKAGES.map(p => `<option value="${p.id}"${p.id === chosen ? " selected" : ""}>${esc(p.name)} - ${inr(p.price)}</option>`).join("")}`;
    const url = () => setUrl({ for: group, pkg: chosen, date: chosen ? date : "" });
    function drawList() {
      chips.innerHTML = [["", "All"], ["women", "For women"], ["senior", "Above 60"]].map(([v, t]) => `<button type="button" data-for="${v}" aria-pressed="${v === group}">${t}</button>`).join("");
      const list = PACKAGES.filter(p => !group || p.for === group || p.for === "all");
      $("#packs").innerHTML = list.map(p => `<li class="${p.id === chosen ? "on" : ""}"><h3>${esc(p.name)}</h3><p>${esc(p.note)}</p><p class="price">${inr(p.price)} <small>sample</small></p><ul class="ticks">${p.tests.map(t => `<li>${esc(t)}</li>`).join("")}</ul><button type="button" class="btn ghost" data-pkg="${p.id}">${p.id === chosen ? "Chosen" : "Choose"}</button></li>`).join("");
    }
    function draw() {
      const strip = dayStrip(x => checkSlots(x), date);
      date = strip.date;
      const slots = date ? checkSlots(date) : [];
      if (!slots.some(s => s.time === time && s.state === "free")) time = "";
      times.innerHTML = `<h2>2. Date and time</h2>${strip.html}${date ? slotGrid("Morning start times", slots, time) : `<p class="hint">No free time in the next two weeks. Please call ${H.phoneShown}.</p>`}`;
      const on = $('.days [aria-pressed="true"]', times);
      if (on) $(".days", times).scrollLeft = on.offsetLeft - 8;
      $("#summary").textContent = chosen && time ? `${pack(chosen).name}, ${nice(date)}, ${time}. ${inr(pack(chosen).price)} (sample), paid at the desk.` : "Choose a check and a time.";
      $("#form-err").textContent = "";
      url();
    }
    const choose = id => { chosen = id; $("#pkg").value = id; drawList(); draw(); };
    chips.addEventListener("click", e => { const b = e.target.closest("[data-for]"); if (b) { group = b.dataset.for; drawList(); url(); $(`[data-for="${group}"]`, chips).focus(); } });
    $("#packs").addEventListener("click", e => { const b = e.target.closest("[data-pkg]"); if (b) { choose(b.dataset.pkg); wrap.scrollIntoView(); $("#pkg").focus({ preventScroll: true }); } });
    $("#pkg").onchange = e => choose(e.target.value);
    times.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const isDate = Boolean(b.dataset.date);
      if (isDate) { date = b.dataset.date; time = ""; } else time = b.dataset.time;
      draw();
      $(isDate ? `[data-date="${date}"]` : `[data-time="${time}"]`, times)?.focus({ preventScroll: true });
    });
    wire(form, f => {
      const free = checkSlots(date).some(s => s.time === time && s.state === "free");
      if (!chosen || !free) { draw(); $("#form-err").textContent = !chosen ? "Choose a health check in step 1." : "Choose a free time in step 2."; (!chosen ? $("#pkg") : times).scrollIntoView(); return; }
      const record = Kit.save("checkup", { Patient: f.Patient.value.trim(), Phone: f.Phone.value.trim(), Age: f.Age.value.trim(), Package: pack(chosen).name, Date: date, Time: time, Reason: f.Reason.value.trim() });
      history.replaceState(null, "", "checkups.html");
      done(wrap, record, "Your health check time is held", "Come without food or drink other than water for 10 hours before your time. The desk will confirm by phone or WhatsApp.", "checkups.html");
    });
    addEventListener("storage", () => { if (!wrap.hidden) draw(); });
    drawList(); draw();
  },

  emergency() {},

  owner() {
    Kit.owner($("#main"), { title: "Front desk", summary: list => `<div><b>${list.filter(r => r.data.Date === isoDay(0) && r.status !== "Cancelled").length}</b><span>Booked for today</span></div>` });
  }
};
/* Emergency block, used on the home and emergency pages. */
const sos = $("#sos");
if (sos) sos.innerHTML = `<div class="wrap"><div><i>${icon("emergency")}</i><h2>Ambulance and emergency</h2><p>Casualty is open all day and night. Do not book online for an emergency. Call.</p></div><div><a class="sos-num" href="tel:${H.phone}">${H.phoneShown}</a><p>Sample number. The public ambulance number in India is <a href="tel:108">108</a>.</p></div></div>`;
PAGES[page]?.();
})();
