/* Header, footer and the content pages. The booking flow is in book.js, the owner view in owner.js. */
(() => {
const { CLINIC: C, DEPTS, DOCTORS, FAQ, WEEK, iso, addDays, t12, nice, dept, doctor, doctorsIn, worksOn, slotsFor, nextFree } = TC;
const $ = (s, el = document) => el.querySelector(s);
const esc = Kit.esc;
const page = document.body.dataset.page;
const param = new URLSearchParams(location.search).get("id");
const records = () => Kit.list("appointment");
const today = iso(new Date());
const when = date => date === today ? "Today" : date === iso(addDays(new Date(), 1)) ? "Tomorrow" : nice(date);
const bookUrl = (doc, slot) => `book.html?doctor=${doc.id}${slot ? `&date=${slot.date}&time=${encodeURIComponent(slot.time)}` : ""}`;
const img = (name, alt, w, h, eager) => `<img src="images/${name}.jpg" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? "" : ' loading="lazy"'}>`;
const portrait = (d, eager) => img(d.photo, `${d.name}, ${dept(d.dept).name} (stock photo)`, 720, 900, eager);
const hoursText = d => d.sessions.map(([a, b]) => `${t12(a)} to ${t12(b)}`).join(", ");
const daysText = d => d.days.length === 6 ? "Monday to Saturday" : d.days.length === 5 && !d.days.includes(6) ? "Monday to Friday" : d.days.map(n => WEEK[n]).join(", ");
window.UI = { $, esc, when, bookUrl, img, portrait };

/* ---------- shared header and footer ---------- */
const NAV = [["departments.html", "Departments", "departments"], ["doctors.html", "Doctors", "doctors"], ["faq.html", "Common questions", "faq"], ["reach.html", "How to reach", "reach"]];
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
<div class="topline"><div class="wrap"><span>${C.area}</span><span>Mon to Sat, 9 am to 8 pm</span><a href="tel:${C.phone}">${C.phoneShown}</a></div></div>
<header class="site"><div class="wrap">
<a class="brand" href="index.html"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 30V12"/><path class="leaf" d="M16 18C8 18 4 13 4 6c8 0 12 4 12 12Z"/><path class="leaf" d="M16 14c0-7 4-11 12-12 0 8-4 12-12 12Z"/></svg><span>Thulasi Clinic<small lang="ml">തുളസി ക്ലിനിക്</small></span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${NAV.map(([h, t, p]) => `<a href="${h}"${p === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="book.html">Book a token</a></nav>
</div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer class="site"><div class="wrap">
<div><p class="f-brand">Thulasi Clinic</p><p>${C.area}<br>${C.hours}</p></div>
<div><p><a href="tel:${C.phone}">${C.phoneShown}</a><br><a href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener">WhatsApp the desk</a><br><a href="mailto:${C.email}">${C.email}</a></p></div>
<div><p><a href="book.html">Book a token</a><br><a href="reach.html">How to reach</a><br><a href="owner.html">Owner view</a></p></div>
<p class="demo">Demo website. Thulasi Clinic and its doctors are made up. The people in the photographs are stock models, not real doctors or patients of any clinic, and do not endorse it. Fees and timings are samples.</p>
</div></footer>
<div class="bar"><a href="tel:${C.phone}">Call</a><a href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener">WhatsApp</a><a class="go" href="book.html">Book a token</a></div>`);
const menu = $(".menu");
const setMenu = open => { menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; $("#nav").classList.toggle("open", open); };
menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") !== "true");
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* ---------- pieces used on several pages ---------- */
const nextLine = d => { const n = nextFree(d, records()); return n ? `${when(n.date)}, ${n.time}` : "No free slot in three weeks"; };

const deptRows = () => DEPTS.map(dp => `<li class="dept">
  <a class="dept-pic" href="departments.html?id=${dp.id}" tabindex="-1" aria-hidden="true">${img(dp.photo, "", 640, 480)}</a>
  <div class="dept-text"><h3><a href="departments.html?id=${dp.id}">${esc(dp.name)}</a></h3><p>${esc(dp.short)}</p></div>
  <ul class="dept-docs">${doctorsIn(dp.id).map(d => `<li><a href="doctors.html?id=${d.id}">${img(d.photo, "", 48, 60)}<span><b>${esc(d.name)}</b><small>${daysText(d)}</small></span></a></li>`).join("")}</ul>
</li>`).join("");

const docCard = d => `<li class="doc-card"><a href="doctors.html?id=${d.id}">${portrait(d)}<h3>${esc(d.name)}</h3></a>
  <p class="quals">${esc(d.quals)}</p><p>${esc(dept(d.dept).name)} · ${daysText(d)}</p>
  <p class="next">Next free: <b>${nextLine(d)}</b></p><a class="btn ghost" href="${bookUrl(d)}">Book<span class="vh"> ${esc(d.name)}</span></a></li>`;

const faqList = list => list.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

/* ---------- pages ---------- */
const pages = {
  home() {
    /* finder: next free slot in a department */
    const sel = $("#finder-dept"), out = $("#finder-out");
    sel.innerHTML = DEPTS.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join("");
    const find = () => {
      const best = doctorsIn(sel.value).map(d => ({ d, n: nextFree(d, records()) })).filter(x => x.n)
        .sort((a, b) => a.n.date.localeCompare(b.n.date) || a.n.min - b.n.min)[0];
      out.innerHTML = best ? `${img(best.d.photo, "", 56, 70, true)}<p><b>${when(best.n.date)}, ${best.n.time}</b><span>${esc(best.d.name)} · token ${best.n.token}</span></p><a class="btn" href="${bookUrl(best.d, best.n)}">Take this slot</a>`
        : `<p>No free slot in the next three weeks. Please call ${C.phoneShown}.</p>`;
    };
    sel.onchange = find; find();

    /* board: who is in today */
    const rows = DOCTORS.map(d => {
      const slots = slotsFor(d, today, records()), free = slots.filter(s => s.state === "free");
      const n = nextFree(d, records());
      const status = !slots.length ? "Not in today" : free.length ? `${free.length} slot${free.length > 1 ? "s" : ""} left today` : slots.every(s => s.state === "past") ? "Finished for today" : "Full today";
      return { d, n, inToday: slots.length > 0, open: free.length, status };
    }).sort((a, b) => (b.open > 0) - (a.open > 0) || b.inToday - a.inToday);
    $("#board-date").textContent = nice(today);
    $("#board").innerHTML = rows.map(({ d, n, open, inToday, status }) => `<li class="${open ? "" : "away"}">
      ${img(d.photo, "", 64, 80)}
      <div class="who"><a href="doctors.html?id=${d.id}">${esc(d.name)}</a><span>${esc(dept(d.dept).name)}</span></div>
      <div class="hrs">${inToday ? hoursText(d) : daysText(d)}<span>${status}</span></div>
      <div class="nxt">${n ? `<span>Next free</span><b>${when(n.date)}, ${n.time}</b>` : "<span>Call the desk</span>"}</div>
      <a class="btn" href="${n ? bookUrl(d, n) : bookUrl(d)}">Book<span class="vh"> ${esc(d.name)}</span></a></li>`).join("");
    $("#dept-list").innerHTML = deptRows();
    $("#home-faq").innerHTML = faqList(FAQ.filter((f, i) => [0, 1, 5, 9].includes(i)));
  },

  departments() {
    const dp = dept(param), main = $("#main");
    if (!dp) {
      main.innerHTML = `<section class="wrap head"><h1>Departments</h1><p>Four departments under one roof. Choose one to see what it treats, who sees you and when.</p></section><section class="wrap"><ul class="depts">${deptRows()}</ul></section>`;
      return;
    }
    document.title = `${dp.name} department | Thulasi Clinic, Palakkad`;
    const docs = doctorsIn(dp.id);
    main.innerHTML = `<nav class="wrap crumbs" aria-label="Breadcrumb"><a href="departments.html">Departments</a> / <span>${esc(dp.name)}</span></nav>
    <section class="wrap dept-hero"><div><h1>${esc(dp.name)}</h1><p class="lead">${esc(dp.short)}</p><p><a class="btn" href="book.html?dept=${dp.id}">Book in ${esc(dp.name)}</a></p></div>
      ${img(dp.wide, dp.wideAlt, 1100, 760, true)}</section>
    <section class="wrap two"><div><h2>Come to us for</h2><ul class="ticks">${dp.sees.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
      <div><h2>Please bring</h2><ul class="ticks">${dp.bring.map(s => `<li>${esc(s)}</li>`).join("")}</ul><p class="note">Consultation from ${Kit.inr(Math.min(...docs.map(d => d.fee)))} (sample fee). Tests and treatment are explained and priced before they are done.</p></div></section>
    ${dp.id === "dental" ? `<section class="wrap strip" aria-label="Dental rooms">${img("dental-consult", "A dentist talking with a patient seated in the dental chair", 1300, 975)}${img("dental-team", "A dentist and an assistant working in gloves and masks", 900, 1100)}${img("patient-mirror", "A patient smiling into a hand mirror", 900, 1080)}</section>` : ""}
    <section class="wrap"><h2>Doctors in this department</h2><ul class="doc-grid">${docs.map(docCard).join("")}</ul></section>
    <section class="wrap"><h2>Other departments</h2><p class="chips">${DEPTS.filter(x => x !== dp).map(x => `<a href="departments.html?id=${x.id}">${esc(x.name)}</a>`).join("")}</p></section>`;
  },

  doctors() {
    const d = doctor(param), main = $("#main");
    if (!d) {
      const chosen = new URLSearchParams(location.search).get("dept") || "";
      main.innerHTML = `<section class="wrap head"><h1>Doctors</h1><p>Six doctors, with their qualifications, days and the next free time.</p>
        <div class="chips" role="group" aria-label="Filter by department">${[["", "All"], ...DEPTS.map(x => [x.id, x.name])].map(([v, t]) => `<button type="button" data-f="${v}">${esc(t)}</button>`).join("")}</div></section>
        <section class="wrap"><h2 class="vh">Doctor list</h2><ul class="doc-grid" id="docs"></ul></section>`;
      const show = v => {
        $("#docs").innerHTML = DOCTORS.filter(x => !v || x.dept === v).map(docCard).join("");
        main.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === v));
      };
      main.querySelectorAll("[data-f]").forEach(b => b.onclick = () => show(b.dataset.f));
      show(dept(chosen) ? chosen : "");
      return;
    }
    document.title = `${d.name}, ${dept(d.dept).name} | Thulasi Clinic, Palakkad`;
    const soon = [];
    for (let i = 0; i < 21 && soon.length < 3; i++) {
      const date = iso(addDays(new Date(), i)), free = slotsFor(d, date, records()).filter(s => s.state === "free");
      if (free.length) soon.push({ date, free });
    }
    const others = DOCTORS.filter(x => x.dept === d.dept && x !== d);
    main.innerHTML = `<nav class="wrap crumbs" aria-label="Breadcrumb"><a href="doctors.html">Doctors</a> / <span>${esc(d.name)}</span></nav>
    <section class="wrap profile">
      <figure>${portrait(d, true)}<figcaption>Stock photo, not a real doctor</figcaption></figure>
      <div><h1>${esc(d.name)}</h1><p class="quals">${esc(d.quals)}</p><p class="lead">${esc(d.about)}</p>
        <dl class="facts"><div><dt>Department</dt><dd><a href="departments.html?id=${d.dept}">${esc(dept(d.dept).name)}</a></dd></div>
          <div><dt>Speaks</dt><dd>${esc(d.langs)}</dd></div><div><dt>Consultation fee</dt><dd>${Kit.inr(d.fee)} (sample)</dd></div>
          <div><dt>Registration</dt><dd>Number shown here on a live site</dd></div></dl>
        <h2>Weekly timings</h2>
        <table class="week"><tbody>${[1, 2, 3, 4, 5, 6, 0].map(n => `<tr class="${d.days.includes(n) ? "" : "off"}${n === new Date().getDay() ? " now" : ""}"><th scope="row">${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][n]}${n === new Date().getDay() ? " <em>today</em>" : ""}</th><td>${d.days.includes(n) ? hoursText(d) : "Not in"}</td></tr>`).join("")}</tbody></table>
      </div></section>
    <section class="wrap"><h2>Free times coming up</h2>${soon.length ? soon.map(s => `<div class="soon"><h3>${when(s.date)}</h3><p>${s.free.slice(0, 8).map(f => `<a href="${bookUrl(d, { date: s.date, time: f.time })}">${f.time}</a>`).join("")}<a class="all" href="${bookUrl(d)}&date=${s.date}">All times</a></p></div>`).join("") : `<p>No free time in three weeks. Please call ${C.phoneShown}.</p>`}</section>
    ${others.length ? `<section class="wrap"><h2>Also in ${esc(dept(d.dept).name)}</h2><ul class="doc-grid">${others.map(docCard).join("")}</ul></section>` : ""}`;
  },

  faq() {
    const groups = [...new Set(FAQ.map(f => f.g))];
    $("#faq").innerHTML = groups.map(g => `<section class="faq-group"><h2>${g === "Visit" ? "Your visit" : g}</h2><div>${faqList(FAQ.filter(f => f.g === g))}</div></section>`).join("");
    $("#faq-search").oninput = e => {
      const t = e.target.value.trim().toLowerCase();
      let found = 0;
      document.querySelectorAll(".faq-group").forEach(sec => {
        let any = 0;
        sec.querySelectorAll("details").forEach(el => { const hit = el.textContent.toLowerCase().includes(t); el.hidden = !hit; if (hit) any++; });
        sec.hidden = !any; found += any;
      });
      $("#faq-none").hidden = found > 0;
    };
  },

  reach() {
    const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
    const open = now.getDay() !== 0 && m >= 540 && m < 1200;
    $("#open-now").textContent = open ? "Open now, until 8 pm" : `Closed now. Opens ${now.getDay() !== 0 && m < 540 ? "today" : now.getDay() === 6 ? "on Monday" : "tomorrow"} at 9 am`;
    $("#open-now").className = `open-now ${open ? "yes" : ""}`;
    $("#timings").innerHTML = DOCTORS.map(d => `<tr><th scope="row"><a href="doctors.html?id=${d.id}">${esc(d.name)}</a><small>${esc(dept(d.dept).name)}</small></th><td>${daysText(d)}</td><td>${hoursText(d)}</td></tr>`).join("");
  }
};
pages[page]?.();
})();
