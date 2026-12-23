(() => {
const { esc } = Kit;
const $ = (s, r = document) => r.querySelector(s);
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
Kit.init({ id: "kadavu-study", name: DATA.name, whatsapp: DATA.whatsapp, statuses: DATA.statuses });

const course = id => DATA.courses.find(c => c.id === id);
const country = id => DATA.countries.find(c => c.id === id);
const rupees = n => Kit.inr(n);
const lakh = v => (Math.round(v * 10) / 10).toLocaleString("en-IN");
const range = ([a, b]) => `₹${lakh(a)} to ${lakh(b)} lakh`;
const asDate = iso => new Date(`${iso}T00:00:00`);
const nice = iso => asDate(iso).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
const open = iso => asDate(iso).getDay() !== 0 && !DATA.holidays.includes(iso);
const nextDay = days => { let i = 1; while (!open(Kit.isoDay(i)) || !days.includes(asDate(Kit.isoDay(i)).getDay())) i++; return Kit.isoDay(i); };
const startDate = b => {
  const want = b.days === "weekend" ? 6 : 1;
  let i = 1; while (asDate(Kit.isoDay(i)).getDay() !== want) i++;
  i += b.week * 7;
  while (!open(Kit.isoDay(i))) i++;
  return Kit.isoDay(i);
};

Kit.seed([
  { kind: "demo class", status: "New", data: { Name: "Sample: Anjali", Phone: "00000 00000", Course: "IELTS preparation", Date: nextDay([2, 6]), Time: "6.00 pm", Mode: "Online" } },
  { kind: "demo class", status: "Contacted", data: { Name: "Sample: Jithin", Phone: "00000 00000", Course: "German language, A1 to B2", Date: nextDay([1, 5]), Time: "10.00 am", Mode: "Classroom" } },
  { kind: "counselling", status: "New", data: { Name: "Sample: Sneha", Phone: "00000 00000", "Call time": "Evening", Goal: "Work as a nurse abroad", Country: "Germany", Qualification: "BSc Nursing" } }
]);

/* ---------- header and footer ---------- */
const links = [["timetable.html", "Batches", "timetable"], ["index.html#courses", "Courses", "course"], ["countries.html", "Countries", "countries"], ["budget.html", "Budget", "budget"], ["eligibility.html", "Eligibility check", "eligibility"]];
$("#top").innerHTML = `<a class="skip" href="#main">Skip to content</a><div class="wrap bar">
<a class="brand" href="index.html"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#2233c4"/><path d="M7 27c4-3 9-3 13 0s9 3 13 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M12 20 28 9l-4 14-4-5z" fill="#ffcc1d"/></svg><span><b>Kadavu</b><small>Study Centre, Kottayam</small></span></a>
<button type="button" class="menu" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Menu</button>
<nav id="nav" aria-label="Main">${links.map(([h, t, p]) => `<a href="${h}"${p === page && p !== "course" ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn sun" href="demo.html">Free demo class</a></nav></div>`;
const menu = $(".menu");
menu.onclick = () => menu.setAttribute("aria-expanded", String($("#nav").classList.toggle("open")));
$("#nav").addEventListener("click", e => { if (e.target.closest("a")) { $("#nav").classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });

$("#foot").innerHTML = `<div class="wrap cols">
<div><h2>${esc(DATA.name)}</h2><p>IELTS, OET and German classes, and help with applications abroad.</p><p><a class="btn sun" href="${esc(Kit.waUrl(`Hello ${DATA.name}, I have a question.`))}" target="_blank" rel="noopener">Ask on WhatsApp</a></p></div>
<div><h3>Visit or call</h3><p>${esc(DATA.place)}<br>(sample address)</p><p><a href="tel:${DATA.phone}">${DATA.phoneShown}</a></p></div>
<div><h3>Hours</h3><p>Monday to Saturday<br>6.45 am to 9.00 pm</p><p>Sunday closed</p></div>
<div><h3>Pages</h3><ul>${[...links, ["demo.html", "Free demo class"], ["owner.html", "Owner view"]].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
</div><p class="wrap fine">Demo website. The name, batches, fees, seats and cost figures are samples. Photos are representative and do not show this centre or its students. No test score, admission, visa or job is promised.</p>`;

/* ---------- shared pieces ---------- */
const batchRow = b => {
  const c = course(b.course), full = b.seats === 0;
  return `<li class="batch ${esc(b.course)}">
<span class="code">${esc(c.code)}</span>
<span class="what"><b>${esc(b.level)}</b><small>${b.days === "weekend" ? "Saturdays" : "Mon to Fri"} · ${esc(b.mode)}</small></span>
<span class="when"><b>${esc(b.time)}</b><small>Starts ${nice(startDate(b))}</small></span>
<span class="seats ${full ? "full" : ""}">${full ? "Full" : `${b.seats} seats left`}</span>
<a class="btn small-btn" href="demo.html?course=${esc(b.course)}&batch=${esc(b.id)}" aria-label="${full ? "Join the waiting list" : "Try a demo"} for ${esc(c.code)} ${esc(b.level)}, ${esc(b.time)}">${full ? "Waiting list" : "Try a demo"}</a></li>`;
};
const batchLabel = b => `${b.level}, ${b.time}, ${b.days === "weekend" ? "weekend" : "weekdays"}, ${b.mode}`;

/* simple validation: returns true when fine, else marks fields */
const phoneOk = v => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0)/, ""));
const check = (form, rules) => {
  let first = null;
  for (const [name, test, msg] of rules) {
    const el = form.elements[name], box = el.closest("label");
    box.querySelector("em")?.remove();
    const good = test(el.type === "checkbox" ? el.checked : el.value.trim());
    el.setAttribute("aria-invalid", String(!good));
    if (!good) { box.insertAdjacentHTML("beforeend", `<em>${esc(msg)}</em>`); first ||= el; }
  }
  first?.focus();
  return !first;
};
const collect = form => Object.fromEntries([...form.elements].filter(el => el.name && el.dataset.label && el.value.trim()).map(el => [el.dataset.label, el.value.trim()]));
const setUrl = obj => {
  const q = new URLSearchParams(Object.entries(obj).filter(([, v]) => v !== "" && v != null)).toString().replace(/%2C/g, ",");
  history.replaceState(null, "", q ? `?${q}` : location.pathname);
};

const pages = {};

pages.home = () => {
  const soon = DATA.batches.filter(b => b.seats).sort((a, b) => startDate(a).localeCompare(startDate(b))).slice(0, 4);
  $("#soon").innerHTML = soon.map(batchRow).join("");
  $("#cards").innerHTML = DATA.courses.map(c => `<article class="card ${c.id}">
<img src="../_school/img/${c.img}.jpg" alt="${esc(c.alt)}" style="object-position:${c.pos}" loading="lazy">
<div><p class="code">${esc(c.code)}</p><h3>${esc(c.name)}</h3><p>${esc(c.line)}</p>
<dl><div><dt>Length</dt><dd>${esc(c.length)}</dd></div><div><dt>Fee (sample)</dt><dd>${rupees(c.fee)}${c.feeNote ? ` ${esc(c.feeNote)}` : ""}</dd></div></dl>
<a class="btn line" href="course.html?id=${c.id}">About ${esc(c.code)}</a></div></article>`).join("");
  $("#places").innerHTML = DATA.countries.map(c => `<li><a href="countries.html?c=${c.id},${c.id === "de" ? "uk" : "de"}"><b>${esc(c.name)}</b><span>Tuition ${range(c.tuition)} a year</span></a></li>`).join("");
};

pages.course = () => {
  const c = course(params.get("id"));
  const main = $("#main");
  if (!c) { main.innerHTML = `<section class="wrap sec"><h1>Course not found</h1><p>Choose one of these.</p><p class="row">${DATA.courses.map(x => `<a class="btn line" href="course.html?id=${x.id}">${esc(x.name)}</a>`).join("")}</p></section>`; return; }
  document.title = `${c.name} | ${DATA.name}`;
  main.innerHTML = `<section class="course-head ${c.id}"><div class="wrap head-grid"><div><p class="code">${esc(c.code)}</p><h1>${esc(c.name)}</h1><p class="lead">${esc(c.line)}</p></div>
<img src="../_school/img/${c.img}.jpg" alt="${esc(c.alt)}" style="object-position:${c.pos}"></div></section>
<div class="wrap detail">
<div>
<section><h2>Who it is for</h2><p>${esc(c.who)}</p><h3>Before you join</h3><p>${esc(c.entry)}</p></section>
<section><h2>${c.id === "german" ? "Levels" : "Week by week"}</h2><ol class="plan">${c.plan.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ol></section>
<section><h2>Batches</h2><ul class="board">${DATA.batches.filter(b => b.course === c.id).map(batchRow).join("")}</ul></section>
</div>
<aside class="side-box"><p class="price">${rupees(c.fee)}<small>${esc(c.feeNote || "full course")} · sample fee</small></p>
<dl><div><dt>Length</dt><dd>${esc(c.length)}</dd></div><div><dt>Class</dt><dd>${esc(c.hours)}</dd></div><div><dt>Batch size</dt><dd>${esc(c.size)}</dd></div></dl>
<p class="small">The official test or certificate fee is separate and paid to the test body.</p>
<a class="btn sun" href="demo.html?course=${c.id}">Book a free demo</a><a class="btn line" href="timetable.html?course=${c.id}">Filter batches</a></aside>
</div>`;
};

pages.timetable = () => {
  const form = $("#filters"), keys = ["course", "mode", "slot", "days", "q"];
  keys.forEach(k => { if (params.get(k)) form.elements[k].value = params.get(k); });
  form.elements.open.checked = params.get("open") === "1";
  keys.forEach(k => { if (form.elements[k].tagName === "SELECT" && form.elements[k].selectedIndex < 0) form.elements[k].value = ""; });
  const draw = () => {
    const f = Object.fromEntries(keys.map(k => [k, form.elements[k].value.trim()]));
    const onlyOpen = form.elements.open.checked, q = f.q.toLowerCase();
    const list = DATA.batches.filter(b => {
      const c = course(b.course);
      return (!f.course || b.course === f.course) && (!f.mode || b.mode.toLowerCase() === f.mode) && (!f.slot || b.slot === f.slot) && (!f.days || b.days === f.days) && (!onlyOpen || b.seats > 0) && (!q || `${c.code} ${c.name} ${b.level} ${b.time} ${b.mode}`.toLowerCase().includes(q));
    }).sort((a, b) => startDate(a).localeCompare(startDate(b)));
    $("#count").textContent = `${list.length} of ${DATA.batches.length} batches`;
    $("#list").innerHTML = list.map(batchRow).join("");
    $("#none").hidden = list.length > 0;
    setUrl({ ...f, open: onlyOpen ? "1" : "" });
  };
  form.addEventListener("input", draw);
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(draw));
  $("#none button").onclick = () => { keys.forEach(k => form.elements[k].value = ""); form.elements.open.checked = false; draw(); };
  draw();
};

pages.demo = () => {
  const form = $("#demo"), el = form.elements;
  el.course.innerHTML = `<option value="">Choose a course</option>` + DATA.courses.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("");
  const asked = DATA.batches.find(b => b.id === params.get("batch"));
  const preset = asked?.course || params.get("course");
  const taken = (cid, date, time) => Kit.list("demo class").filter(r => r.status !== "Closed" && !r.sample && r.data.Course === course(cid).name && r.data.Date === date && r.data.Time === time).length;
  const fillDates = () => {
    const c = course(el.course.value);
    const dates = [];
    for (let i = 1; c && i <= 28 && dates.length < 6; i++) { const d = Kit.isoDay(i); if (open(d) && c.demo.days.includes(asDate(d).getDay())) dates.push(d); }
    el.date.innerHTML = `<option value="">${c ? "Choose a day" : "Choose a course first"}</option>` + dates.map(d => `<option value="${d}">${nice(d)}</option>`).join("");
    fillTimes();
  };
  const fillTimes = () => {
    const c = course(el.course.value), d = el.date.value;
    const times = c && d ? c.demo.times.filter((t, i) => asDate(d).getDay() !== 6 || i === 0) : [];
    el.time.innerHTML = `<option value="">${d ? "Choose a time" : "Choose a day first"}</option>` + times.map(t => { const left = DATA.seatsPerDemo - taken(c.id, d, t); return `<option value="${t}"${left > 0 ? "" : " disabled"}>${t}, ${left > 0 ? `${left} seats` : "full"}</option>`; }).join("");
  };
  const setup = () => {
    el.course.value = course(preset) ? preset : "";
    fillDates();
    if (asked) { el.note.value = `${asked.seats ? "Interested in batch" : "Waiting list for batch"}: ${batchLabel(asked)}`; el.mode.value = asked.mode; }
  };
  setup();
  el.course.onchange = fillDates;
  el.date.onchange = fillTimes;
  form.addEventListener("reset", () => setTimeout(setup));
  form.addEventListener("submit", e => {
    e.preventDefault();
    $("#dup").hidden = true;
    if (!check(form, [
      ["name", v => v.length >= 2, "Enter your name."],
      ["phone", phoneOk, "Enter a 10 digit mobile number."],
      ["course", v => !!v, "Choose a course."],
      ["date", v => !!v, "Choose a day."],
      ["time", v => !!v, "Choose a time."],
      ["agree", v => v, "Tick this so we can call you."]
    ])) return;
    const c = course(el.course.value), data = collect(form);
    data.Course = c.name;
    const same = Kit.list("demo class").find(r => r.status !== "Closed" && r.data.Phone === data.Phone && r.data.Course === data.Course && r.data.Date === data.Date);
    if (same) { $("#dup").textContent = `This number already has a ${c.code} demo on ${nice(data.Date)} (reference ${same.ref}).`; $("#dup").hidden = false; return; }
    if (taken(c.id, data.Date, data.Time) >= DATA.seatsPerDemo) { fillTimes(); return; }
    Kit.confirm(form, Kit.save("demo class", data), { title: "Demo class requested", text: "We will call to confirm your seat. Online classes get a link on WhatsApp.", again: "Book another" });
  });
};

pages.countries = () => {
  const box = $("#pick");
  const asked = (params.get("c") || "").split(",").filter(country);
  const chosen = new Set(params.has("c") ? asked : ["de", "uk", "ca"]);
  box.innerHTML = DATA.countries.map(c => `<label class="chip"><input type="checkbox" value="${c.id}"${chosen.has(c.id) ? " checked" : ""}><span>${esc(c.name)}</span></label>`).join("");
  const draw = () => {
    const list = [...box.querySelectorAll("input:checked")].map(i => country(i.value));
    setUrl({ c: list.map(c => c.id).join(",") || "none" });
    $("#none").hidden = list.length > 0;
    $("#compare").hidden = !list.length;
    const rows = [["Tuition a year (estimate)", c => range(c.tuition)], ["Living a year (estimate)", c => range(c.living)], ["One-time costs (estimate)", c => range(c.oneTime)], ["First year in all (estimate)", c => `<b>${range([0, 1].map(i => c.tuition[i] + c.living[i] + c.oneTime[i]))}</b>`], ["Usual intakes", c => esc(c.intakes)], ["Language usually asked", c => esc(c.language)], ["Worth knowing", c => esc(c.note)], ["", c => `<a class="btn small-btn" href="budget.html?country=${c.id}" aria-label="Work out a budget for ${esc(c.name)}">Budget</a>`]];
    $("#compare").innerHTML = `<table style="--n:${list.length}"><caption class="vh">Country comparison</caption><thead><tr><td></td>${list.map(c => `<th scope="col">${esc(c.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([h, f]) => `<tr><th scope="row">${h || '<span class="vh">Budget link</span>'}</th>${list.map(c => `<td>${f(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  };
  box.addEventListener("change", draw);
  draw();
};

pages.budget = () => {
  const form = $("#calc"), el = form.elements;
  el.country.innerHTML = DATA.countries.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("");
  const classes = { none: ["No class with us", 0], ielts: ["IELTS", 12000], oet: ["OET", 18000], a: ["German A1 and A2", 28000], b: ["German A1 to B2", 56000] };
  el.class.innerHTML = Object.entries(classes).map(([k, [t]]) => `<option value="${k}">${t}</option>`).join("");
  ["country", "years", "stay", "class", "have"].forEach(k => {
    const v = params.get(k); if (v == null) return;
    const before = el[k].value; el[k].value = v; if (el[k].value === "" && v !== "") el[k].value = before;
  });
  const draw = () => {
    const c = country(el.country.value), y = Number(el.years.value);
    const stay = { shared: 1, own: 1.25 }[el.stay.value];
    const have = Math.max(0, Math.min(1000, Number(el.have.value) || 0));
    const fee = classes[el.class.value][1] / 1e5;
    const lines = [[`Tuition, ${y} ${y > 1 ? "years" : "year"}`, c.tuition.map(v => v * y)], [`Living, ${y} ${y > 1 ? "years" : "year"}`, c.living.map(v => v * y * stay)], ["Applications, visa fee, insurance, flight", c.oneTime], ["Language class here", [fee, fee]]];
    const total = [0, 1].map(i => lines.reduce((s, [, v]) => s + v[i], 0));
    const gap = total.map(v => Math.max(0, v - have));
    $("#result").innerHTML = `<p class="small">Estimated total for ${esc(c.name)}</p><p class="total">${range(total)}</p>
<table><tbody>${lines.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v[0] === v[1] ? `₹${lakh(v[0])} lakh` : range(v)}</td></tr>`).join("")}</tbody></table>
<p class="verdict">${have >= total[1] ? "Your amount covers the higher estimate. A counsellor can check which money counts as proof of funds." : have >= total[0] ? `Your amount covers the lower estimate. Up to <b>₹${lakh(gap[1])} lakh</b> more may be needed.` : `Still to arrange: about <b>₹${lakh(gap[0])} to ${lakh(gap[1])} lakh</b> (loan, scholarship or family support).`}</p>
<p class="small">Sample estimates, not a quotation. Exchange rates, university fees and visa rules change. Part-time earnings are left out on purpose.</p>
<a class="btn sun" href="eligibility.html?country=${c.id}">Check eligibility</a>`;
    setUrl({ country: c.id, years: y, stay: el.stay.value, class: el.class.value, have: el.have.value });
  };
  form.addEventListener("input", draw);
  form.addEventListener("submit", e => e.preventDefault());
  draw();
};

pages.eligibility = () => {
  const quiz = $("#quiz"), req = $("#request"), out = $("#out"), q = quiz.elements;
  q.country.innerHTML = `<option value="">Not decided</option>` + DATA.countries.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("");
  if (country(params.get("country"))) q.country.value = params.get("country");
  let answers = null;
  quiz.addEventListener("submit", e => {
    e.preventDefault();
    if (!check(quiz, [
      ["goal", v => !!v, "Choose a goal."],
      ["qual", v => !!v, "Choose your qualification."],
      ["marks", v => v !== "" && +v >= 35 && +v <= 100, "Enter a percentage from 35 to 100."],
      ["backlogs", v => v !== "" && +v >= 0 && +v <= 60, "Enter 0 if you have none."]
    ])) return;
    const goal = q.goal.value, qual = q.qual.value, marks = +q.marks.value, backlogs = +q.backlogs.value, eng = q.english.value, de = q.german.value, c = country(q.country.value);
    const items = [];
    const add = (state, title, text) => items.push({ state, title, text });
    if (goal === "nurse") {
      if (/Nursing/.test(qual)) add("ok", "Nursing qualification", "You have one. The registration body of each country decides whether it is recognised.");
      else add("todo", "Nursing qualification", "Nurse registration abroad needs a recognised nursing diploma or degree.");
    } else if (goal === "masters") {
      if (/degree|BSc/.test(qual)) add("ok", "Degree for a Master's", "A finished degree is the usual starting point.");
      else add("todo", "Degree for a Master's", "A Master's normally needs a finished bachelor's degree. A diploma may lead to a top-up or bachelor's route first.");
    } else if (/Plus Two|degree|BSc|Diploma|GNM/.test(qual)) add("ok", "Entry qualification", c?.id === "de" ? "Germany may ask for a foundation year after Plus Two. Ask us to check your board." : "Meets the usual starting point. Each university sets its own rule.");
    if (marks >= 60) add("ok", "Marks", `${marks}% is within what many courses consider. Some ask for more.`);
    else add("ask", "Marks", `${marks}% narrows the choice. There may still be courses that fit.`);
    if (backlogs > 0) add("ask", "Backlogs", `${backlogs} to declare. Universities differ on how many they accept.`);
    else add("ok", "Backlogs", "None.");
    const needDe = c?.id === "de" && goal !== "masters" && goal !== "bachelors";
    if (needDe) add(["b1", "b2"].includes(de) ? "ok" : "todo", "German level", ["b1", "b2"].includes(de) ? "You have B1 or higher. Some employers and states ask for B2." : "Nursing and work routes usually need B1 or B2. Start with the next level.");
    else {
      if (eng === "high") add("ok", "English test", "Your score is in a range many courses accept. Check the exact one for your course and its date of expiry.");
      else if (eng === "mid") add("ask", "English test", "Some courses accept this. A higher score opens more choices.");
      else add("todo", "English test", goal === "nurse" ? "You will need OET or IELTS at the level your registration body sets." : "You will usually need IELTS or another accepted test.");
      if (c?.id === "de" && de === "none") add("ask", "German", "English-taught courses exist, but daily life and part-time work are easier with A2 or more.");
    }
    answers = { Goal: q.goal.selectedOptions[0].text, Country: c ? c.name : "Not decided", Qualification: qual, Marks: `${marks}%`, Backlogs: String(backlogs), "English test": q.english.selectedOptions[0].text, German: q.german.selectedOptions[0].text };
    const label = { ok: "In place", ask: "To discuss", todo: "To work on" };
    const next = needDe ? "german" : goal === "nurse" ? "oet" : "ielts";
    $("#findings").innerHTML = items.map(i => `<li class="${i.state}"><span>${label[i.state]}</span><div><b>${esc(i.title)}</b><p>${esc(i.text)}</p></div></li>`).join("");
    $("#next").innerHTML = `<a href="course.html?id=${next}">See the ${esc(course(next).code)} course</a>`;
    req.parentElement.querySelector(".kit-done")?.remove(); req.hidden = false;
    out.hidden = false;
    $("#out h2").focus();
  });
  req.addEventListener("submit", e => {
    e.preventDefault();
    if (!answers || !check(req, [
      ["name", v => v.length >= 2, "Enter your name."],
      ["phone", phoneOk, "Enter a 10 digit mobile number."],
      ["agree", v => v, "Tick this so we can call you."]
    ])) return;
    Kit.confirm(req, Kit.save("counselling", { ...collect(req), ...answers }), { title: "Counselling requested", text: "A counsellor will call to fix a time. Bring mark lists, passport if you have one and any test scores.", again: "Send another" });
  });
};

pages.owner = () => Kit.owner($("#owner"), { title: "Enquiries and demo bookings", summary: list => `<div><b>${list.filter(r => r.kind === "demo class" && r.data.Date >= Kit.isoDay()).length}</b><span>Upcoming demos</span></div>` });

pages[page]?.();
})();
