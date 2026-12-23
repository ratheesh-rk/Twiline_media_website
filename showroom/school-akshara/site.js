(() => {
const S = SCHOOL, R = Rules, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = Kit.esc, inr = Kit.inr, today = Kit.isoDay(), page = document.body.dataset.page;
Kit.init({ id: "school-akshara", name: S.name, whatsapp: S.whatsapp, statuses: S.statuses });

/* Sample records, the same on every page so booked visit times agree. */
const days = R.openDays(today, 14, S.holidays);
Kit.seed([
  { kind: "enquiry", status: "Enquiry", data: { "Parent name": "Sample: Sunitha R.", Phone: "00000 00000", "Class sought": "LKG", Question: "Is there a bus to Kalpathy?" } },
  { kind: "visit", status: "Visit", data: { "Visit date": days[1].iso, Time: "10:00 am", "Parent name": "Sample: Harish K.", Phone: "00000 00000", "Class sought": "Class 1" } },
  { kind: "visit", status: "Visit", data: { "Visit date": days[1].iso, Time: "10:00 am", "Parent name": "Sample: Mini Joseph", Phone: "00000 00000", "Class sought": "Class 5" } },
  { kind: "application", status: "Applied", data: { "Child's name": "Sample applicant A", "Class sought": "UKG", "Parent name": "Sample: Ramesh P.", Phone: "00000 00000", "School bus": "3 to 8 km" } },
  { kind: "application", status: "Admitted", data: { "Child's name": "Sample applicant B", "Class sought": "Class 6", "Parent name": "Sample: Shahida M.", Phone: "00000 00000", "School bus": "No school bus" } }
]);

const NAV = [["academics", "Academics"], ["teachers", "Teachers"], ["admissions", "Admissions"], ["fees", "Fees"], ["visit", "Visit"]];
const header = $("#top");
header.innerHTML = `<a class="skip" href="#main">Skip to content</a>
<div class="strip"><div class="wrap"><span>${today < S.dates[0].on ? "Admissions for 2027-28 open on 4 January" : today <= S.dates[2].on ? "Admissions for 2027-28 are open until 27 February" : "Admissions 2027-28: ask the office about seats"}</span><a href="tel:${S.phone}">Office ${S.phoneShown}</a></div></div>
<div class="mast wrap"><a class="brand" href="index.html"><span class="mark" aria-hidden="true">അ</span><span><b>${esc(S.name)}</b><small>${esc(S.place)}</small></span></a>
<button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${NAV.map(([p, t]) => `<a href="${p}.html"${p === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="apply.html">Apply</a></nav></div>`;
$(".menu", header).onclick = e => {
  const open = header.classList.toggle("open");
  e.target.setAttribute("aria-expanded", open); e.target.textContent = open ? "Close" : "Menu";
};

$("#foot").innerHTML = `<div class="wrap foot"><div><b>${esc(S.name)}</b><p>${esc(S.place)}<br><a href="tel:${S.phone}">${S.phoneShown}</a><br><a href="mailto:${S.email}">${S.email}</a></p></div>
<div><b>Office hours</b><p>Monday to Friday, 9.00 am to 4.00 pm<br>Second and fourth Saturday, 9.30 am to 12.30 pm</p></div>
<div><b>Pages</b><p><a href="apply.html">Apply online</a><br><a href="admissions.html#dates">Key dates</a><br><a href="owner.html">Owner view</a></p></div>
<p class="demo">This is a demo website. The school, its people, fees and dates are made up, and the photos are representative stock pictures: nobody shown is a pupil or member of staff here.</p></div>
<div class="bar"><a href="tel:${S.phone}">Call</a><a href="${esc(Kit.waUrl("Hello, I have an admission question."))}" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="${page === "apply" ? "visit.html" : "apply.html"}">${page === "apply" ? "Book a visit" : "Apply"}</a></div>`;

const photo = (name, alt, lazy = true) => `<img src="images/${name}.jpg" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""}>`;
const ALT = { kg: "Books, an apple and letter blocks on a table", class: "Classroom with wooden desks and a board", friends: "Two school friends laughing", desk: "Two pupils reading at a desk", board: "A pupil writing on a blackboard", library: "A stack of books", hands: "Pupils raising their hands in class", writing: "Pupils writing in notebooks", "lunch-lawn": "Pupils eating lunch on the lawn", room: "A bright classroom with fans and a board" };
const teacherList = list => `<ul class="people">${list.map(t => `<li><a href="teachers.html?id=${t.id}">${photo(t.img, "Portrait: " + t.name)}<b>${esc(t.name)}</b><span>${esc(t.role)}</span></a></li>`).join("")}</ul>`;

/* Class finder: any element with data-finder */
$$("[data-finder]").forEach(box => {
  box.innerHTML = `<form class="finder" novalidate><div><label for="f-dob">Child's date of birth</label><input id="f-dob" type="date" max="${today}"></div>
  <div><label for="f-year">Joining in June of</label><select id="f-year"><option>2027</option><option>2028</option></select></div>
  <output aria-live="polite"></output></form>`;
  const form = $("form", box), out = $("output", box);
  const run = () => {
    const year = +$("#f-year", box).value, dob = $("#f-dob", box).value, r = R.classFor(dob > today ? "" : dob, year, S.classes);
    if (!r.ok) { out.innerHTML = `<p class="big">${dob ? esc(r.reason) : "Enter the date of birth to see the class."}</p>`; return; }
    const st = R.stageOf(r.index, S.stages);
    out.innerHTML = `<p class="big">${r.label}</p><p>${r.age} years old on 1 June ${year}. The office confirms the class after checking documents.</p><p class="row"><a class="btn" href="apply.html?dob=${dob}&year=${year}">Apply for ${r.label}</a><a href="academics.html?id=${st.id}">About ${st.name.toLowerCase()}</a></p>`;
  };
  form.addEventListener("input", run); form.addEventListener("submit", e => e.preventDefault()); run();
});

/* Key dates: data-dates="3" shows the next three, data-dates="" shows all */
$$("[data-dates]").forEach(el => {
  const n = +el.dataset.dates, list = n ? S.dates.filter(d => d.on >= today).slice(0, n) : S.dates;
  el.innerHTML = list.map(d => {
    const p = R.parts(d.on), left = R.daysBetween(today, d.on);
    return `<li class="${left < 0 ? "past" : ""}"><time datetime="${d.on}"><b>${p.d}</b>${p.date.toLocaleString("en-IN", { month: "short" })} ${p.y}</time><div><h3>${esc(d.what)}</h3><p>${esc(d.note)}</p></div><span>${left < 0 ? "Over" : left === 0 ? "Today" : `In ${left} days`}</span></li>`;
  }).join("") || "<li>No more dates this year.</li>";
});

if (page === "home") {
  $("#stages").innerHTML = S.stages.map(s => `<li><a href="academics.html?id=${s.id}">${photo(s.img, ALT[s.img])}<div><h3>${s.name}</h3><p class="meta">${s.classes} · ${s.ages}</p><p>${esc(s.line)}</p></div></a></li>`).join("");
  $("#staff").innerHTML = teacherList(S.teachers.slice(0, 4));
}

if (page === "academics") {
  const s = S.stages.find(x => x.id === new URLSearchParams(location.search).get("id")), main = $("#main");
  const tabs = `<nav class="ladder" aria-label="Stages">${S.stages.map(x => `<a href="academics.html?id=${x.id}"${x === s ? ' aria-current="page"' : ""}><b>${x.name}</b><span>${x.classes}</span></a>`).join("")}</nav>`;
  if (!s) {
    main.innerHTML = `<div class="wrap sec"><h1>Academics by stage</h1><p class="lead">Thirteen years in four stages. Pick one to see the subjects, school hours and who teaches.</p>${tabs}
    <ul class="rows">${S.stages.map(x => `<li><a href="academics.html?id=${x.id}">${photo(x.img, ALT[x.img])}<div><h2>${x.name}</h2><p class="meta">${x.classes} · ${x.ages} · ${x.day}</p><p>${esc(x.line)}</p></div></a></li>`).join("")}</ul></div>`;
  } else {
    document.title = `${s.name} (${s.classes}) | ${S.name}`;
    main.innerHTML = `<div class="wrap sec">${tabs}<h1>${s.name}: ${s.classes}</h1><p class="lead">${esc(s.line)}</p>
    <div class="trio">${[s.img, ...s.more].map(n => photo(n, ALT[n], false)).join("")}</div>
    <div class="split"><section><h2>Periods in a week</h2><table class="plain"><tbody>${s.subjects.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${b}</td></tr>`).join("")}</tbody></table></section>
    <section><h2>Good to know</h2><dl class="facts"><div><dt>School hours</dt><dd>${s.day}</dd></div><div><dt>Class size</dt><dd>${esc(s.size)}</dd></div><div><dt>Age</dt><dd>${s.ages}</dd></div><div><dt>How progress is checked</dt><dd>${esc(s.assess)}</dd></div><div><dt>What to bring</dt><dd>${esc(s.bring)}</dd></div><div><dt>Tuition a year</dt><dd>${inr(S.fees[s.id].tuition)} (<a href="fees.html?stage=${s.id}">all fees</a>)</dd></div></dl></section></div>
    <h2>Teachers for this stage</h2>${teacherList(S.teachers.filter(t => t.stages.includes(s.id)))}
    <p class="row"><a class="btn" href="apply.html">Apply online</a><a class="btn line" href="visit.html">Book a campus visit</a></p></div>`;
  }
}

if (page === "teachers") {
  const t = S.teachers.find(x => x.id === new URLSearchParams(location.search).get("id")), main = $("#main");
  if (t) {
    document.title = `${t.name}, ${t.role} | ${S.name}`;
    main.innerHTML = `<div class="wrap sec"><p><a href="teachers.html">All teachers</a></p><div class="profile">${photo(t.img, "Portrait: " + t.name, false)}<div><h1>${esc(t.name)}</h1><p class="meta">${esc(t.role)}</p><p class="lead">${esc(t.about)}</p>
    <dl class="facts"><div><dt>Teaches</dt><dd>${esc(t.teaches)}</dd></div><div><dt>Qualification</dt><dd>${esc(t.quals)}</dd></div><div><dt>Years of teaching</dt><dd>${t.years}</dd></div><div><dt>Meeting time</dt><dd>${esc(t.when.replace("Parents: ", ""))}</dd></div></dl>
    <p class="row"><a class="btn line" href="visit.html">Meet on a campus visit</a></p><p class="small">Made-up name and details; representative stock photo.</p></div></div></div>`;
  } else {
    main.innerHTML = `<div class="wrap sec"><h1>Teachers</h1><p class="lead">Choose a stage to see who your child would learn from.</p><div class="chips" role="group" aria-label="Filter by stage">${[["", "All"], ...S.stages.map(s => [s.id, s.name])].map(([id, n], i) => `<button type="button" data-stage="${id}" aria-pressed="${!i}">${n}</button>`).join("")}</div><div id="staff">${teacherList(S.teachers)}</div><p class="small">Made-up names; the portraits are representative stock photos, not real staff.</p></div>`;
    $(".chips").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      $$(".chips button").forEach(x => x.setAttribute("aria-pressed", x === b));
      $("#staff").innerHTML = teacherList(S.teachers.filter(x => !b.dataset.stage || x.stages.includes(b.dataset.stage)));
    };
  }
}

if (page === "admissions") {
  const pick = $("#doc-class");
  pick.innerHTML = S.classes.map(c => `<option>${c}</option>`).join("");
  const docs = () => { $("#doc-list").innerHTML = R.documentsFor(pick.selectedIndex).map(d => `<li>${esc(d[1])}</li>`).join(""); };
  pick.onchange = docs; docs();
  const form = $("#enquiry");
  form.elements.cls.innerHTML = S.classes.map(c => `<option>${c}</option>`).join("");
  Kit.form(form, { kind: "enquiry", title: "Question received", text: "The office replies by phone or WhatsApp on working days.", again: "Ask another" });
}

if (page === "fees") {
  $("#fee-rows").innerHTML = S.stages.map(s => { const f = S.fees[s.id]; return `<tr><th scope="row">${s.classes}</th><td>${inr(f.admission)}</td><td>${inr(f.tuition)}</td><td>${inr(f.books)}</td></tr>`; }).join("");
  $("#bus-rows").innerHTML = S.buses.filter(b => b.fee).map(b => `<tr><th scope="row">${b.label}</th><td>${inr(b.fee)}</td></tr>`).join("");
  $("#routes").textContent = S.routes.join(", ");
  const form = $("#calc"), el = form.elements;
  el.stage.innerHTML = S.stages.map(s => `<option value="${s.id}">${s.classes}</option>`).join("");
  el.bus.innerHTML = S.buses.map(b => `<option value="${b.id}">${b.label}</option>`).join("");
  const want = new URLSearchParams(location.search).get("stage");
  if (S.fees[want]) el.stage.value = want;
  const run = () => {
    const e = R.estimate({ stage: el.stage.value, bus: el.bus.value, fresh: el.fresh.checked }, S);
    $("#calc-out").innerHTML = `<table class="plain"><tbody>${e.lines.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${inr(b)}</td></tr>`).join("")}<tr class="total"><th scope="row">First year total</th><td>${inr(e.total)}</td></tr></tbody></table><h3>If paid in three parts</h3><table class="plain"><tbody>${e.terms.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${inr(b)}</td></tr>`).join("")}</tbody></table>`;
  };
  form.oninput = run; form.onsubmit = e => e.preventDefault(); run();
}

if (page === "visit") {
  const form = $("#visit"), dayBox = $("#days"), timeBox = $("#times"), err = $("#visit-err");
  let date = "", time = "";
  const visits = () => Kit.list("visit");
  const left = (d, t) => R.slotsLeft(d, t, visits(), S.familiesPerSlot);
  const slotsFor = d => S.visitSlots[days.find(x => x.iso === d).saturday ? "saturday" : "weekday"];
  const draw = () => {
    dayBox.innerHTML = days.map(d => {
      const p = R.parts(d.iso).date, full = slotsFor(d.iso).every(t => !left(d.iso, t));
      return `<button type="button" data-day="${d.iso}" aria-pressed="${d.iso === date}"${full ? " disabled" : ""}><span>${p.toLocaleString("en-IN", { weekday: "short" })}</span><b>${p.getDate()}</b><span>${full ? "Full" : p.toLocaleString("en-IN", { month: "short" })}</span></button>`;
    }).join("");
    timeBox.innerHTML = date ? slotsFor(date).map(t => { const n = left(date, t); return `<button type="button" data-time="${t}" aria-pressed="${t === time}"${n ? "" : " disabled"}><b>${t}</b><span>${n ? `${n} of ${S.familiesPerSlot} places free` : "Booked"}</span></button>`; }).join("") : "<p>Pick a day first.</p>";
  };
  dayBox.onclick = e => { const b = e.target.closest("[data-day]"); if (b) { date = b.dataset.day; time = ""; err.textContent = ""; draw(); $(`[data-day="${date}"]`).focus(); } };
  timeBox.onclick = e => { const b = e.target.closest("[data-time]"); if (b) { time = b.dataset.time; err.textContent = ""; draw(); $(`[data-time="${time}"]`).focus(); } };
  form.elements.cls.innerHTML = S.classes.map(c => `<option>${c}</option>`).join("");
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!date || !time) { err.textContent = "Pick a day and a time."; return; }
    if (!left(date, time)) { err.textContent = "That time was just taken. Pick another."; time = ""; draw(); return; }
    if (!form.reportValidity()) return;
    const el = form.elements;
    const record = Kit.save("visit", { "Visit date": date, Time: time, "Parent name": el.parent.value.trim(), Phone: el.phone.value.trim(), "Class sought": el.cls.value, "Visitors": el.people.value }, "Visit");
    date = time = ""; form.reset(); draw();
    Kit.confirm(form, record, { title: "Visit booked", text: "Come to the office 5 minutes early. To change the time, call or WhatsApp us.", again: "Book another" });
  });
  draw();
}

if (page === "apply") apply();

function apply() {
  const KEY = "akshara_draft", form = $("#apply"), el = form.elements, steps = $$("fieldset[data-step]", form), bar = $("#progress"), note = $("#draft-note");
  let step = 0, have = [];
  el.year.innerHTML = "<option>2027</option><option>2028</option>";
  el.bus.innerHTML = S.buses.map(b => `<option>${b.label}</option>`).join("");
  el.route.innerHTML = ["Not needed", ...S.routes].map(r => `<option>${r}</option>`).join("");
  const fields = () => [...el].filter(f => f.name && f.type !== "checkbox");
  const found = () => R.classFor(el.dob.value > today ? "" : el.dob.value, +el.year.value, S.classes);
  const classIndex = () => el.cls.value ? S.classes.indexOf(el.cls.value) : -1;
  const fillClasses = () => { const keep = el.cls.value, r = found(); el.cls.innerHTML = `<option value="">Choose a class</option>` + S.classes.map((c, i) => `<option value="${c}">${c}${r.ok && r.index === i ? " (matches age)" : ""}</option>`).join(""); el.cls.value = keep; };
  const save = () => {
    const data = Object.fromEntries(fields().map(f => [f.name, f.value]));
    try { localStorage.setItem(KEY, JSON.stringify({ data, have, step })); $("#saved").textContent = "Draft saved on this device."; }
    catch { $("#saved").textContent = "This browser cannot save drafts. Finish in one sitting."; }
  };
  const drawDocs = () => {
    $("#docs").innerHTML = R.documentsFor(Math.max(0, classIndex())).map(([id, label]) => `<label class="check"><input type="checkbox" name="doc" value="${id}"${have.includes(id) ? " checked" : ""}><span>${esc(label)}</span></label>`).join("");
    count();
  };
  const count = () => { const all = R.documentsFor(Math.max(0, classIndex())), n = all.filter(d => have.includes(d[0])).length; $("#doc-count").textContent = `${n} of ${all.length} ready. You can apply now and bring the rest later.`; };
  const summary = () => {
    const docs = R.documentsFor(classIndex()), list = f => docs.filter(f).map(d => d[1]).join(", ");
    return { "Child's name": el.child.value.trim(), "Date of birth": el.dob.value, "Joining": `June ${el.year.value}`, "Class sought": el.cls.value, "Present school": el.prev.value.trim(), "Parent name": el.parent.value.trim(), Phone: el.phone.value.trim(), Email: el.email.value.trim(), "Area": el.area.value.trim(), "School bus": el.bus.value, "Bus stop area": el.route.value, "Second language": el.lang.value, "Notes": el.notes.value.trim(), "Documents ready": list(d => have.includes(d[0])), "To bring": list(d => !have.includes(d[0])) };
  };
  const show = (n, focus) => {
    step = n;
    steps.forEach((s, i) => s.hidden = i !== n);
    bar.innerHTML = steps.map((s, i) => `<li class="${i < n ? "done" : ""}"${i === n ? ' aria-current="step"' : ""}><span>${i + 1}</span>${esc(s.dataset.step)}</li>`).join("");
    $("#back").hidden = n === 0;
    $("#next").textContent = n === steps.length - 1 ? "Send application" : "Continue";
    if (n === 3) drawDocs();
    if (n === 4) $("#review").innerHTML = Object.entries(summary()).filter(([, v]) => v).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(Kit.day(v))}</dd></div>`).join("");
    if (focus) { const h = $("legend", steps[n]); h.tabIndex = -1; h.focus(); }
  };
  const check = i => {
    const bad = [...steps[i].querySelectorAll("input,select,textarea")].filter(f => {
      f.setCustomValidity("");
      if (f.name === "phone" && f.value && !/^(91)?\d{10}$/.test(f.value.replace(/[\s+-]/g, ""))) f.setCustomValidity("Enter a 10-digit mobile number.");
      if (f.required && !f.value.trim()) f.setCustomValidity("Please fill this in.");
      if (f.name === "dob" && f.value > today) f.setCustomValidity("The date of birth cannot be in the future.");
      const box = f.closest("label"), ok = f.checkValidity();
      if (box && f.type !== "checkbox") {
        let m = box.querySelector("em");
        if (!ok && !m) { m = document.createElement("em"); box.append(m); }
        if (m) m.textContent = ok ? "" : f.validationMessage;
        f.setAttribute("aria-invalid", !ok);
      }
      return !ok;
    });
    bad[0]?.focus();
    return !bad.length;
  };

  /* restore draft, then take anything passed from the class finder */
  let draft = null;
  try { draft = JSON.parse(localStorage.getItem(KEY)); } catch {}
  const q = new URLSearchParams(location.search);
  if (draft?.data) {
    have = Array.isArray(draft.have) ? draft.have : [];
    for (const [k, v] of Object.entries(draft.data)) if (el[k] && k !== "cls") el[k].value = v;
    note.hidden = false;
  }
  if (R.parts(q.get("dob"))) { el.dob.value = q.get("dob"); el.year.value = q.get("year") === "2028" ? "2028" : "2027"; }
  fillClasses();
  if (R.parts(q.get("dob")) && found().ok) el.cls.value = found().label;
  else if (draft?.data?.cls) el.cls.value = draft.data.cls;
  const firstBad = () => [0, 1].find(i => [...steps[i].querySelectorAll("[required]")].some(f => !f.value));
  let start = q.get("dob") ? 0 : Math.min(Math.max(+draft?.step || 0, 0), steps.length - 1);
  if (firstBad() !== undefined) start = Math.min(start, firstBad());
  show(start);

  form.addEventListener("input", e => {
    if (e.target.name === "doc") { have = e.target.checked ? [...new Set([...have, e.target.value])] : have.filter(x => x !== e.target.value); count(); }
    if (e.target.name === "dob" || e.target.name === "year") { fillClasses(); const r = found(); if (r.ok) el.cls.value = r.label; }
    if (e.target.getAttribute("aria-invalid") === "true") { e.target.setAttribute("aria-invalid", "false"); const m = e.target.closest("label")?.querySelector("em"); if (m) m.textContent = ""; }
    save();
  });
  $("#back").onclick = () => { show(step - 1, true); save(); };
  $("#clear").onclick = () => { try { localStorage.removeItem(KEY); } catch {} location.href = "apply.html"; };
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (step < steps.length - 1) { if (check(step)) { show(step + 1, true); save(); } return; }
    for (const i of [0, 1]) { show(i); if (!check(i)) return; }
    show(steps.length - 1);
    if (!el.agree.checked) { $("#agree-err").textContent = "Tick the box to send."; el.agree.focus(); return; }
    const record = Kit.save("application", summary(), "Applied");
    try { localStorage.removeItem(KEY); } catch {}
    bar.hidden = note.hidden = true; $("#saved").textContent = "";
    const box = Kit.confirm(form, record, { title: "Application received", text: "The office checks it and calls you about the family meeting. Bring the documents listed under \"To bring\".", again: "Apply for another child" });
    box.querySelector("button").onclick = () => { location.href = "apply.html"; };
  });
}

if (page === "owner") {
  Kit.owner($("#main"), { title: "Admissions desk", summary: list => `<div><b>${list.filter(r => r.kind === "application").length}</b><span>Applications</span></div><div><b>${list.filter(r => r.kind === "visit" && r.status !== "Closed" && r.data["Visit date"] >= today).length}</b><span>Visits coming up</span></div>` });
}
})();
