(() => {
const C = COLLEGE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = Kit.esc, inr = Kit.inr, today = Kit.isoDay(), page = document.body.dataset.page;
const q = new URLSearchParams(location.search);
Kit.init({ id: "school-college", name: C.name, whatsapp: C.whatsapp, statuses: C.statuses });
const byId = id => C.courses.find(c => c.id === id);
const streamOf = id => C.streams.find(s => s.id === id);
const longDate = v => new Date(v + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
const shortDate = v => new Date(v + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const phoneOk = v => /^(\+?91[\s-]?)?\d{5}[\s-]?\d{5}$/.test(v.trim());

const openDay = v => new Date(v + "T00:00").getDay() !== 0 && !C.holidays.includes(v);
const sampleDay = () => { let i = 9; while (!openDay(Kit.isoDay(i))) i++; return Kit.isoDay(i); };
Kit.seed([
  { kind: "application", status: "Under review", data: { "Applicant name": "Sample: Anjali S.", "Mobile number": "00000 00000", "First choice": "BSc Physics", "Home town": "Kunnamkulam" } },
  { kind: "application", status: "Offered", data: { "Applicant name": "Sample: Rahul M.", "Mobile number": "00000 00000", "First choice": "BCom Finance", "Home town": "Irinjalakuda" } },
  { kind: "application", status: "New", data: { "Applicant name": "Sample: Fathima K.", "Mobile number": "00000 00000", "First choice": "MA English", "Home town": "Chavakkad" } },
  { kind: "visit", status: "New", data: { "Visit date": sampleDay(), Time: "10:00 am", Name: "Sample: Joseph P.", "Mobile number": "00000 00000", Interest: "Science" } }
]);

/* Header and footer */
const NAV = [["index", "Home"], ["courses", "Courses"], ["apply", "Apply"], ["status", "Application status"], ["notices", "Notices"], ["visit", "Campus visit"]];
const here = page === "course" ? "courses" : page;
const header = $("#top");
header.innerHTML = `<a class="skip" href="#main">Skip to content</a>
<div class="mast"><div class="wrap">
<a class="brand" href="index.html"><svg viewBox="0 0 40 46" aria-hidden="true"><path d="M2 2h36v27L20 44 2 29z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M11 30V13l18 17V13" fill="none" stroke="currentColor" stroke-width="3"/></svg><span><b>${esc(C.name)}</b><small>Arts, Science and Commerce · ${esc(C.place)}</small></span></a>
<a class="office" href="tel:${C.phone}"><small>Admissions office</small>${C.phoneShown}</a>
<button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button></div></div>
<nav id="nav" aria-label="Main"><div class="wrap">${NAV.map(([p, t]) => `<a href="${p}.html"${p === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</div></nav>`;
$(".menu", header).onclick = e => {
  const open = header.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", open); e.currentTarget.textContent = open ? "Close" : "Menu";
};
$("#foot").innerHTML = `<div class="wrap foot">
<div><h2>${esc(C.full)}</h2><p>${esc(C.place)}<br><a href="tel:${C.phone}">${C.phoneShown}</a><br><a href="mailto:${C.email}">${C.email}</a></p></div>
<div><h2>Office hours</h2><p>Monday to Friday, 9.00 am to 4.00 pm<br>Saturday, 9.30 am to 12.30 pm<br>Closed on Sunday and public holidays</p></div>
<div><h2>Links</h2><p><a href="courses.html">Courses and fees</a><br><a href="status.html">Application status</a><br><a href="owner.html">Owner view</a><br><a href="${esc(Kit.waUrl("Hello, I have a question about admission."))}" target="_blank" rel="noopener">WhatsApp the office</a></p></div>
<p class="demo">Demo website. The college name, courses, fees, seats, dates, notices and people in records are samples. Photos are representative stock pictures, not this college or its students.</p></div>`;

const courseRow = (c, subs) => `<li><a href="course.html?id=${c.id}${subs ? `&sub=${encodeURIComponent(subs)}` : ""}">
<span class="code">${c.code}</span><span class="cname"><b>${esc(c.name)}</b><small>${esc(Rules.needText(c, C.subjects))}</small></span>
<span class="num"><small>Years</small>${Rules.years(c)}</span><span class="num"><small>Seats</small>${c.seats}</span><span class="num"><small>Fee a year</small>${inr(Rules.yearFee(c))}</span></a></li>`;
const noticeItem = ([d, cat, title, text]) => `<li><time datetime="${d}"><b>${new Date(d + "T00:00").getDate()}</b>${new Date(d + "T00:00").toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</time><div><span class="tag">${esc(cat)}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`;
const checks = (name, selected) => C.subjects.map(([id, nm]) => `<label class="chip"><input type="checkbox" name="${name}" value="${id}"${selected.includes(id) ? " checked" : ""}><span>${nm}</span></label>`).join("");

const pages = {
home() {
  $("#streams").innerHTML = C.streams.map(s => {
    const list = C.courses.filter(c => c.stream === s.id);
    return `<article><img src="../_school/img/${s.img}.jpg" alt="${esc(s.alt)}" loading="lazy" style="object-position:${s.pos}"><div><h3>${esc(s.name)}</h3><p>${esc(s.line)}</p><ul>${list.filter(c => c.level === "ug").map(c => `<li><a href="course.html?id=${c.id}">${esc(c.name)}</a></li>`).join("")}</ul><a class="more" href="courses.html?stream=${s.id}">All ${list.length} ${s.id === "commerce" ? "commerce" : s.name.toLowerCase()} courses</a></div></article>`;
  }).join("");
  $("#home-dates").innerHTML = C.dates.filter(d => d[0] >= today).slice(0, 4).map(([d, t, n]) => `<li><time datetime="${d}">${longDate(d)}</time><b>${esc(t)}</b><span>${esc(n)}</span></li>`).join("") || "<li>Dates for the next year will be put up here.</li>";
  $("#home-notices").innerHTML = C.notices.slice(0, 3).map(noticeItem).join("");
  $("#quick-subs").innerHTML = checks("sub", []);
  $("#quick").onsubmit = e => {
    e.preventDefault();
    const subs = $$("input:checked", e.target).map(i => i.value);
    location.href = "courses.html?level=ug" + (subs.length ? "&sub=" + subs.join(",") : "");
  };
},

courses() {
  const form = $("#filters"), list = $("#list");
  $("#subs").innerHTML = checks("sub", []);
  const fromUrl = () => {
    const p = new URLSearchParams(location.search), subs = (p.get("sub") || "").split(",");
    form.stream.value = streamOf(p.get("stream")) ? p.get("stream") : "";
    form.level.value = ["ug", "pg"].includes(p.get("level")) ? p.get("level") : "";
    form.q.value = p.get("q") || "";
    $$("#subs input").forEach(i => i.checked = subs.includes(i.value));
  };
  const draw = push => {
    const stream = form.stream.value, level = form.level.value, term = form.q.value.trim().toLowerCase(), subs = $$("#subs input:checked").map(i => i.value);
    const found = C.courses.filter(c => (!stream || c.stream === stream) && (!level || c.level === level) && (!term || (c.name + " " + c.code).toLowerCase().includes(term)) && (!subs.length || (c.level === "ug" && Rules.meets(c, subs))));
    if (push) {
      const p = new URLSearchParams();
      if (stream) p.set("stream", stream); if (level) p.set("level", level); if (subs.length) p.set("sub", subs.join(",")); if (term) p.set("q", form.q.value.trim());
      history.replaceState(null, "", p.toString() ? "?" + p : location.pathname);
    }
    $("#count").textContent = `${found.length} ${found.length === 1 ? "course" : "courses"}`;
    $("#pg-note").hidden = !subs.length;
    list.innerHTML = C.streams.map(s => {
      const rows = found.filter(c => c.stream === s.id);
      return rows.length ? `<section><h2>${esc(s.name)}</h2><ul class="catalogue">${rows.map(c => courseRow(c, subs.join(","))).join("")}</ul></section>` : "";
    }).join("") || `<div class="empty"><h2>No course matches these filters</h2><p>Remove a filter, or ask the office which courses suit your Plus Two group.</p><button type="button" class="btn" data-clear>Clear filters</button></div>`;
  };
  form.addEventListener("input", () => draw(true));
  form.addEventListener("submit", e => e.preventDefault());
  document.addEventListener("click", e => { if (e.target.closest("[data-clear]")) { history.replaceState(null, "", location.pathname); fromUrl(); draw(); } });
  if (innerWidth > 860) $("#subbox").open = true;
  fromUrl(); if (q.get("sub")) $("#subbox").open = true; draw();
},

course() {
  const c = byId(q.get("id")), box = $("#course");
  if (!c) { box.innerHTML = `<div class="wrap sec empty"><h1>Course not found</h1><p>The link may be old. See the full list of courses.</p><a class="btn" href="courses.html">All courses</a></div>`; return; }
  const s = streamOf(c.stream), years = Rules.years(c), names = ["First", "Second", "Third"];
  const subs = (q.get("sub") || "").split(",").filter(x => C.subjects.some(a => a[0] === x));
  document.title = `${c.name} | ${C.name}`;
  const feeRows = [["Tuition", c.fee[0]], ["Library, sport and other fees", c.fee[1]], ...(c.lab ? [["Laboratory", c.lab]] : [])];
  box.innerHTML = `<div class="course-head"><div class="wrap"><div><p class="crumb"><a href="courses.html">Courses</a> / <a href="courses.html?stream=${s.id}">${esc(s.name)}</a></p><h1>${esc(c.name)}</h1><p>${esc(c.about)}</p></div>
  <img src="../_school/img/${s.img}.jpg" alt="${esc(s.alt)}" style="object-position:${s.pos}"></div></div>
  <dl class="wrap keyfacts"><div><dt>Level</dt><dd>${c.level === "ug" ? "Degree" : "Postgraduate"}</dd></div><div><dt>Duration</dt><dd>${years} years, ${years * 2} semesters</dd></div><div><dt>Seats</dt><dd>${c.seats}</dd></div><div><dt>Fee a year</dt><dd>${inr(Rules.yearFee(c))}</dd></div></dl>
  <div class="wrap course-body"><div>
  <section><h2>Who can apply</h2><p>${esc(Rules.needText(c, C.subjects))}</p>${subs.length && c.level === "ug" ? `<p class="note">${Rules.meets(c, subs) ? "The subjects you chose meet this requirement." : "The subjects you chose do not meet this requirement."}</p>` : ""}</section>
  <section><h2>What you study</h2><p class="small">Main papers by year. The college's approved syllabus replaces this list.</p><ol class="years">${c.papers.map((p, i) => `<li><b>${names[i]} year</b><ul>${p.map(x => `<li>${esc(x)}</li>`).join("")}</ul></li>`).join("")}</ol></section>
  <section><h2>Fees</h2><p class="small">Sample figures, per year. University exam fees are extra.</p><table><tbody>${feeRows.map(r => `<tr><th scope="row">${r[0]}</th><td>${inr(r[1])}</td></tr>`).join("")}<tr class="total"><th scope="row">Each year</th><td>${inr(Rules.yearFee(c))}</td></tr><tr><th scope="row">Whole course, ${years} years</th><td>${inr(Rules.yearFee(c) * years)}</td></tr></tbody></table></section>
  <section><h2>Seats</h2><p class="small">A sample split. The real one follows the rules that apply to the college.</p><table><tbody>${Rules.seatSplit(c.seats).map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join("")}<tr class="total"><th scope="row">Total</th><td>${c.seats}</td></tr></tbody></table></section>
  </div><aside><h2>Apply for ${years === 3 ? "this degree" : "this programme"}</h2><p>Applications for ${C.year} close on ${longDate(C.closes)}.</p><a class="btn" href="apply.html?course=${c.id}">Start application</a><a class="btn line" href="visit.html">Visit the campus</a><a class="more" href="${esc(Kit.waUrl(`Hello, I have a question about ${c.name}.`))}" target="_blank" rel="noopener">Ask on WhatsApp</a></aside></div>`;
},

apply() {
  const form = $("#apply"), DRAFT = "school-college_draft", sets = $$("fieldset[data-step]", form);
  let step = 0;
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(DRAFT)) || null; } catch { return null; } },
    set(v) { try { localStorage.setItem(DRAFT, JSON.stringify(v)); return true; } catch { return false; } },
    clear() { try { localStorage.removeItem(DRAFT); } catch {} }
  };
  const options = (first, level) => `<option value="">${first}</option>` + C.streams.map(s => `<optgroup label="${esc(s.name)}">${C.courses.filter(c => c.stream === s.id && (!level || c.level === level)).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</optgroup>`).join("");
  form.course1.innerHTML = options("Choose a course");
  $("#subs").innerHTML = checks("sub", []);
  const fields = () => $$("input[name],select[name],textarea[name]", form).filter(e => e.name !== "agree");
  const chosen = () => byId(form.course1.value);
  const checked = n => $$(`input[name="${n}"]:checked`, form).map(i => i.value);

  const syncCourse = () => {
    const c = chosen(), keep = form.course2.value;
    form.course2.innerHTML = options("None", c ? c.level : "");
    form.course2.value = keep; if (form.course2.selectedIndex < 0 || keep === form.course1.value) form.course2.value = "";
    const pg = c && c.level === "pg";
    $("#plus2").hidden = pg; $("#degree").hidden = !pg;
    $$("#plus2 input,#plus2 select").forEach(e => e.disabled = pg);
    $$("#degree input").forEach(e => e.disabled = !pg);
    $("#need").textContent = c ? "Who can apply: " + Rules.needText(c, C.subjects) : "";
  };
  const save = () => {
    const values = {};
    fields().forEach(e => { if (e.type === "checkbox") { values[e.name] = values[e.name] || []; if (e.checked) values[e.name].push(e.value); } else values[e.name] = e.value; });
    $("#saved").textContent = store.set({ step, values }) ? "Draft saved in this browser." : "This browser could not save a draft.";
  };

  const draft = store.get();
  if (draft && draft.values) {
    if (byId(draft.values.course1)) form.course1.value = draft.values.course1;
    syncCourse();
    fields().forEach(e => { const v = draft.values[e.name]; if (v === undefined) return; if (e.type === "checkbox") e.checked = v.includes(e.value); else e.value = v; });
    step = Math.min(Math.max(0, draft.step | 0), sets.length - 1);
    $("#draft-note").hidden = false;
  }
  const asked = byId(q.get("course"));
  if (asked) { if (form.course1.value !== asked.id) step = 0; form.course1.value = asked.id; }
  syncCourse();

  const fail = (el, msg) => {
    const host = el.closest("label") || el;
    const p = document.createElement("p"); p.className = "err"; p.id = "e-" + (el.name || el.id); p.textContent = msg;
    host.closest(".fields") ? host.append(p) : host.after(p); el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", p.id);
  };
  const clearErrors = scope => { $$(".err[id^='e-']", scope).forEach(p => p.remove()); $$("[aria-invalid]", scope).forEach(e => { e.removeAttribute("aria-invalid"); e.removeAttribute("aria-describedby"); }); };
  const valid = i => {
    const set = sets[i], c = chosen(); clearErrors(set);
    $$("input,select,textarea", set).filter(e => !e.disabled && e.type !== "checkbox").forEach(e => {
      const v = e.value.trim();
      if (e.required && !v) fail(e, "Please fill this in.");
      else if (v && e.name === "phone" && !phoneOk(v)) fail(e, "Enter a 10 digit mobile number.");
      else if (v && e.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) fail(e, "Check the email address.");
      else if (v && e.name === "dob" && (v > today || v < "1950-01-01")) fail(e, "Check the date of birth.");
      else if (e.type === "number" && v && !(+v >= 0 && +v <= 100)) fail(e, "Enter a percentage from 0 to 100.");
    });
    if (set.dataset.step === "Marks" && c && c.level === "ug") {
      const subs = checked("sub");
      if (!subs.length) fail($("#subs"), "Tick the subjects you took.");
      else if (!Rules.meets(c, subs)) fail($("#subs"), `These subjects do not meet the requirement for ${c.name}. ${Rules.needText(c, C.subjects)}`);
      else { const c2 = byId(form.course2.value); if (c2 && !Rules.meets(c2, subs)) fail($("#subs"), `Your second choice, ${c2.name}, needs different subjects. Change it on the first step.`); }
    }
    if (set.dataset.step === "Check" && !form.agree.checked) fail(form.agree, "Tick the box to send.");
    const bad = $("[aria-invalid]", set); if (bad) (bad.matches("input,select,textarea") ? bad : $("input", bad)).focus();
    return !bad;
  };
  const summary = () => {
    const c = chosen(), c2 = byId(form.course2.value), pg = c.level === "pg", subName = id => C.subjects.find(s => s[0] === id)[1];
    return Object.fromEntries(Object.entries({
      "Applicant name": form.pname.value.trim(), "Date of birth": form.dob.value, "Mobile number": form.phone.value.trim(), Email: form.email.value.trim(), "Home town": form.town.value.trim(), "Guardian name": form.guardian.value.trim(),
      "First choice": c.name, "Second choice": c2 ? c2.name : "",
      ...(pg ? { Degree: form.degree.value.trim(), "Degree marks %": form.degmarks.value } : { "Plus Two board": form.board.value, "Year passed": form.passed.value, "Plus Two marks %": form.marks.value, Subjects: checked("sub").map(subName).join(", ") }),
      "Documents ready": checked("docs").join(", ") || "None yet"
    }).filter(([, v]) => v !== ""));
  };
  const show = focus => {
    sets.forEach((s, i) => s.hidden = i !== step);
    $("#progress").innerHTML = sets.map((s, i) => `<li class="${i < step ? "done" : ""}"${i === step ? ' aria-current="step"' : ""}><b>${i + 1}</b><span>${s.dataset.step}</span></li>`).join("");
    $("#back").hidden = step === 0;
    $("#next").textContent = step === sets.length - 1 ? "Send application" : "Continue";
    if (step === sets.length - 1) $("#review").innerHTML = Object.entries(summary()).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(Kit.day(v))}</dd></div>`).join("");
    if (focus) { const l = $("legend", sets[step]); l.tabIndex = -1; l.focus(); }
  };
  /* A restored draft may be on a later step with an earlier one now invalid. */
  for (let i = 0; i < step; i++) if (!valid(i)) { step = i; break; }
  sets.forEach(s => clearErrors(s)); show();

  form.addEventListener("input", e => { if (e.target.name === "course1") syncCourse(); save(); });
  $("#back").onclick = () => { step--; show(true); save(); };
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!valid(step)) return;
    if (step < sets.length - 1) { step++; show(true); save(); return; }
    for (let i = 0; i < sets.length; i++) if (!valid(i)) { step = i; show(); valid(i); return; }
    const record = Kit.save("application", summary());
    store.clear(); $("#draft-note").hidden = true; $("#saved").textContent = ""; $("#progress").hidden = true;
    const box = Kit.confirm(form, record, { title: "Application received", text: "Note the reference number. You need it, with your mobile number, to check the status. Bring your original documents when the office calls.", again: "Start another application" });
    $("button", box).onclick = () => location.assign("apply.html");
    const a = document.createElement("a"); a.className = "more"; a.href = "status.html"; a.textContent = "Check application status"; box.append(a);
  });
  $("#clear").onclick = () => { store.clear(); location.assign("apply.html"); };
},

status() {
  const form = $("#lookup"), out = $("#result");
  const STEPS = ["New", "Under review", "Offered", "Admitted"];
  const TEXT = { New: "The office has your application and has not started checking it.", "Under review": "The office is checking your marks and documents.", Offered: "A seat has been offered. Pay the first year's fee by the date the office gave you to hold it.", Admitted: "Your admission is complete.", Closed: "This application is closed. Call the office if you think this is a mistake." };
  form.addEventListener("submit", e => {
    e.preventDefault();
    const ref = form.ref.value.trim(), phone = form.phone.value;
    if (!ref || !phoneOk(phone)) { out.innerHTML = `<p class="err">Enter the reference number and the 10 digit mobile number used in the application.</p>`; return; }
    const r = Rules.findApplication(Kit.list("application"), ref, phone);
    if (!r) { out.innerHTML = `<div class="empty"><h2>No application found</h2><p>Check the reference and mobile number. If both are right, call ${C.phoneShown}.</p></div>`; return; }
    const at = STEPS.indexOf(r.status);
    out.innerHTML = `<article class="found"><p class="small">${esc(r.ref)} · ${esc(r.data["First choice"])}</p><h2>${esc(r.status === "New" ? "Received" : r.status)}</h2><p>${esc(TEXT[r.status] || "")}</p>${at < 0 ? "" : `<ol class="progress">${STEPS.map((s, i) => `<li class="${i < at ? "done" : ""}"${i === at ? ' aria-current="step"' : ""}><b>${i + 1}</b><span>${s === "New" ? "Received" : s}</span></li>`).join("")}</ol>`}<p><a class="more" href="${esc(Kit.waUrl(`Hello, I have a question about application ${r.ref}.`))}" target="_blank" rel="noopener">Ask about this application on WhatsApp</a></p></article>`;
  });
},

notices() {
  const form = $("#nf"), cats = ["", ...new Set(C.notices.map(n => n[1]))];
  $("#cats").innerHTML = cats.map(c => `<label class="chip"><input type="radio" name="cat" value="${c}"><span>${c || "All"}</span></label>`).join("");
  const reset = p => { const c = p.get("cat") || ""; form.cat.value = cats.includes(c) ? c : ""; form.q.value = p.get("q") || ""; };
  const draw = push => {
    const cat = form.cat.value, term = form.q.value.trim().toLowerCase();
    const found = C.notices.filter(n => (!cat || n[1] === cat) && (!term || (n[2] + " " + n[3]).toLowerCase().includes(term)));
    if (push) { const p = new URLSearchParams(); if (cat) p.set("cat", cat); if (term) p.set("q", form.q.value.trim()); history.replaceState(null, "", p.toString() ? "?" + p : location.pathname); }
    $("#count").textContent = `${found.length} ${found.length === 1 ? "notice" : "notices"}`;
    $("#list").innerHTML = found.length ? `<ul class="notices">${found.map(noticeItem).join("")}</ul>` : `<div class="empty"><h2>No notices found</h2><p>Try another word or category.</p><button type="button" class="btn" data-clear>Show all notices</button></div>`;
  };
  form.addEventListener("input", () => draw(true));
  form.addEventListener("submit", e => e.preventDefault());
  $("#list").addEventListener("click", e => { if (e.target.closest("[data-clear]")) { reset(new URLSearchParams()); history.replaceState(null, "", location.pathname); draw(); } });
  reset(q); draw();
},

visit() {
  const form = $("#visit"), date = form.date;
  const taken = (d, t) => Kit.list("visit").filter(r => r.status !== "Closed" && r.data["Visit date"] === d && r.data.Time === t).length;
  const days = [];
  for (let i = 1; days.length < 18 && i < 60; i++) { const iso = Kit.isoDay(i); if (openDay(iso)) days.push(iso); }
  date.innerHTML = `<option value="">Choose a day</option>` + days.map(d => `<option value="${d}">${new Date(d + "T00:00").toLocaleDateString("en-IN", { weekday: "short" })}, ${shortDate(d)}</option>`).join("");
  const slots = () => {
    const d = date.value, sat = d && new Date(d + "T00:00").getDay() === 6;
    $("#slots").innerHTML = !d ? `<p class="small">Choose a day to see the times.</p>` : C.slots.slice(0, sat ? 2 : 3).map(t => { const left = Math.max(0, C.perSlot - taken(d, t)); return `<label class="chip"><input type="radio" name="time" value="${t}"${left ? "" : " disabled"}><span>${t} <small>${left ? left + " left" : "full"}</small></span></label>`; }).join("");
  };
  date.onchange = slots; slots();
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.pname.value.trim(), phone = form.phone.value.trim(), time = $("input[name=time]:checked", form);
    const errors = [];
    if (!date.value) errors.push([date, "Choose a day."]);
    if (!time) errors.push([$("input[name=time]:not(:disabled)", form) || date, "Choose a time."]);
    if (!name) errors.push([form.pname, "Enter your name."]);
    if (!phoneOk(phone)) errors.push([form.phone, "Enter a 10 digit mobile number."]);
    $("#v-err").textContent = errors.map(x => x[1]).join(" ");
    $$("[aria-invalid]", form).forEach(el => el.removeAttribute("aria-invalid"));
    errors.forEach(x => x[0].setAttribute("aria-invalid", "true"));
    if (errors.length) { errors[0][0].focus(); return; }
    if (taken(date.value, time.value) >= C.perSlot) { slots(); $("#v-err").textContent = "That time has just filled. Choose another."; return; }
    const record = Kit.save("visit", { "Visit date": date.value, Time: time.value, Name: name, "Mobile number": phone, Interest: form.interest.value, "People coming": form.people.value });
    const box = Kit.confirm(form, record, { title: "Visit requested", text: "The office will call to confirm. Please report at the front office when you arrive.", again: "Book another visit" });
    $("button", box).addEventListener("click", slots);
  });
},

owner() {
  Kit.owner($("#own"), { title: "College office view", summary: list => `<div><b>${list.filter(r => r.kind === "application").length}</b><span>Applications</span></div>` });
}
};
pages[page]?.();
})();
