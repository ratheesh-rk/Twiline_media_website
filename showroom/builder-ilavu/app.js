const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const B = BUILDER, esc = Kit.esc, inr = Kit.inr;
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const project = PROJECTS.find(p => p.id === (params.get("id") || params.get("p"))) || PROJECTS[0];
const fmtDay = (iso, o) => Logic.dayName(iso).toLocaleDateString("en-IN", o);

/* ---- header, footer, phone bar ---- */
const NAV = [["projects.html", "Projects", "projects"], ["projects.html#compare", "Compare plans", ""], ["index.html#loan", "Home loan", ""], ["index.html#team", "Our team", ""]];
$("#top").innerHTML = `<a class="logo" href="index.html">${B.name}</a>
  <button class="menu" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav">${NAV.map(([h, t, id]) => `<a href="${h}"${id === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn sm" href="visit.html">Book a site visit</a></nav>`;
const closeMenu = () => { document.body.classList.remove("menu-open"); $("#menu").setAttribute("aria-expanded", "false"); };
$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", String(document.body.classList.toggle("menu-open")));
$("#nav").addEventListener("click", e => e.target.closest("a") && closeMenu());
addEventListener("keydown", e => e.key === "Escape" && closeMenu());
$("#foot").innerHTML = `<div><p class="logo">${B.name}</p><p>${B.address}<br>${B.hours}</p></div>
  <div><p><a href="tel:${B.phone}">${B.phoneShown}</a></p><p><a href="mailto:${B.email}">${B.email}</a></p></div>
  <div><p><a href="projects.html">Projects</a></p><p><a href="visit.html">Book a site visit</a></p><p><a href="owner.html">Owner view</a></p></div>
  <p class="demo">Demo site. The company, people, projects and figures are made up. Photos are representative stock photos and show no real staff, customers or projects.</p>`;
if (page !== "owner") document.body.insertAdjacentHTML("beforeend", `<div class="dock"><a href="tel:${B.phone}">Call</a><a href="${esc(Kit.waUrl(`Hello ${B.name}, I have a question about your homes.`))}" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="visit.html${page === "project" ? `?project=${project.id}` : ""}">Site visit</a></div>`);

/* ---- plan drawing: 1 ft = 1 unit, so rooms stay in proportion ---- */
function extent(key) {
  const r = PLANS[key].rooms, x = Math.min(...r.map(a => a[1])), y = Math.min(...r.map(a => a[2]));
  return { x, y, w: Math.max(...r.map(a => a[1] + a[3])) - x, h: Math.max(...r.map(a => a[2] + a[4])) - y };
}
/* box: share one viewBox size between two plans so they compare at the same scale */
function drawPlan(key, box) {
  const e = extent(key), W = box ? box.w : e.w, H = box ? box.h : e.h;
  return `<svg viewBox="${e.x - (W - e.w) / 2 - 1} ${e.y - 1} ${W + 2} ${H + 2}" role="img" aria-label="${PLANS[key].name} plan">${PLANS[key].rooms.map(([n, x, y, w, h, k]) => {
    const size = Math.min(1.25, w / (n.length * 0.58));
    return `<g class="${k || ""}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/><text x="${x + w / 2}" y="${y + h / 2}" font-size="${size}">${n}<tspan x="${x + w / 2}" dy="1.4em">${w}′ × ${h}′</tspan></text></g>`;
  }).join("")}</svg>`;
}
const area = (key, open = false) => PLANS[key].rooms.filter(r => (r[5] === "open") === open).reduce((s, r) => s + r[3] * r[4], 0);
const sqft = n => `${n.toLocaleString("en-IN")} sq ft`;

const card = p => `<a class="card" href="project.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="${p.name}" loading="lazy"><div><span class="tag">${p.status}</span><h3>${p.name}</h3><p>${p.summary}</p><p class="where">${p.where}</p><p class="more">${p.plans.map(k => PLANS[k].name.replace(" apartment", "").replace(", ground floor", "")).join(" and ")} · view project</p></div></a>`;

function filterList(holder, tabs) {
  const filters = ["All", "Ongoing", "Completed", "Apartments", "Villas"];
  const draw = f => {
    tabs.innerHTML = filters.map(x => `<button type="button" data-f="${x}" aria-pressed="${x === f}" class="${x === f ? "on" : ""}">${x}</button>`).join("");
    holder.innerHTML = PROJECTS.filter(p => f === "All" || p.status === f || p.type === f).map(card).join("");
  };
  tabs.onclick = e => { const b = e.target.closest("[data-f]"); if (b) draw(b.dataset.f); };
  draw("All");
}

/* ---- home ---- */
if (page === "home") {
  filterList($("#cards"), $("#tabs"));
  $("#people").innerHTML = TEAM.map(t => `<figure><img src="images/${t.img}.jpg" alt="${t.name}, ${t.role}" loading="lazy"><figcaption><h3>${t.name}</h3><p class="role">${t.role}</p><p>${t.does}</p></figcaption></figure>`).join("");
  $("#faq").innerHTML = FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

  const f = $("#emi");
  const calc = () => {
    const price = +f.price.value, down = +f.down.value, rate = +f.rate.value, years = +f.years.value;
    const r = f.price.value && f.rate.value && f.years.value ? Logic.loan(price, down, rate, years) : null;
    const out = $("#emiout");
    if (!r || years > 30 || rate > 30) { out.innerHTML = `<p class="err">Check the figures: the down payment must be less than the price, and the loan term 1 to 30 years.</p>`; $("#years").innerHTML = ""; return; }
    const share = Math.round(r.amount / r.total * 100);
    out.innerHTML = `<p class="big">${inr(r.monthly)} <small>a month</small></p>
      <div class="split-bar" role="img" aria-label="Of the total paid, ${share}% is the loan and ${100 - share}% is interest"><i style="width:${share}%"></i></div>
      <dl><div><dt>Loan</dt><dd>${inr(r.amount)}</dd></div><div><dt>Interest over the term</dt><dd>${inr(r.interest)}</dd></div><div><dt>Total repaid</dt><dd>${inr(r.total)}</dd></div></dl>`;
    $("#years").innerHTML = `<table><thead><tr><th>Year</th><th>Loan repaid</th><th>Interest</th><th>Balance</th></tr></thead><tbody>${Logic.schedule(r.amount, rate, years, r.monthly).map(y => `<tr><td>${y.year}</td><td>${inr(y.principal)}</td><td>${inr(y.interest)}</td><td>${inr(y.left)}</td></tr>`).join("")}</tbody></table>`;
  };
  f.oninput = calc; f.onsubmit = e => e.preventDefault(); calc();
}

/* ---- project list and plan comparison ---- */
if (page === "projects") {
  filterList($("#cards"), $("#tabs"));
  const options = PROJECTS.flatMap(p => p.plans.map(k => ({ id: `${p.id}:${k}`, p, k, label: `${p.name}: ${PLANS[k].name}` })));
  const a = $("#planA"), b = $("#planB");
  [a, b].forEach((s, i) => { s.innerHTML = options.map(o => `<option value="${o.id}">${o.label}</option>`).join(""); s.selectedIndex = i; });
  const compare = () => {
    const sel = [a, b].map(s => options.find(o => o.id === s.value));
    const ex = sel.map(o => extent(o.k)), box = { w: Math.max(...ex.map(e => e.w)), h: Math.max(...ex.map(e => e.h)) };
    $("#drawings").innerHTML = sel.map(o => `<figure>${drawPlan(o.k, box)}<figcaption>${o.label}</figcaption></figure>`).join("");
    const rows = [["Enclosed rooms", o => sqft(area(o.k))], ["Open areas", o => sqft(area(o.k, true))], ["Bedrooms", o => PLANS[o.k].rooms.filter(r => r[0].startsWith("Bedroom")).length], ["Toilets shown", o => PLANS[o.k].baths], ["Kitchen", o => { const r = PLANS[o.k].rooms.find(x => x[0] === "Kitchen"); return `${r[3]}′ × ${r[4]}′`; }], ["Living room", o => { const r = PLANS[o.k].rooms.find(x => x[0].startsWith("Living")); return `${r[3]}′ × ${r[4]}′`; }], ["Project status", o => o.p.status], ["Area", o => o.p.where]];
    $("#ctable").innerHTML = `<thead><tr><th scope="col"><span class="vh">Detail</span></th>${sel.map(o => `<th scope="col">${o.label}</th>`).join("")}</tr></thead><tbody>${rows.map(([n, f]) => { const v = sel.map(f); return `<tr class="${v[0] !== v[1] ? "diff" : ""}"><th scope="row">${n}</th>${v.map(x => `<td>${x}</td>`).join("")}</tr>`; }).join("")}</tbody>`;
    $("#clinks").innerHTML = sel.map((o, i) => `<a class="btn ${i ? "line" : ""}" href="visit.html?project=${o.p.id}&plan=${o.k}">Visit: ${o.p.name}</a>`).join("");
  };
  a.onchange = b.onchange = compare; compare();
}

/* ---- project detail ---- */
if (page === "project") {
  const p = project;
  document.title = `${p.name}, ${B.name}`;
  $("#project").innerHTML = `
  <section class="phead"><img src="images/${p.img}.jpg" alt="${p.name}"><div><span class="tag">${p.status}</span><h1>${p.name}</h1><p>${p.summary}</p><p class="where">${p.where}</p>
    <dl>${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl><p class="rera">${p.rera}</p>
    <p class="act"><a class="btn" href="visit.html?project=${p.id}">Book a site visit</a><a class="btn line" href="${p.updates.length ? "#updates" : "#plans"}">${p.updates.length ? "Latest work" : "Floor plans"}</a></p></div></section>
  <section class="sec gallery" aria-label="Photos">${p.gallery.map(([i, alt]) => `<figure><img src="images/${i}.jpg" alt="${alt}" loading="lazy"></figure>`).join("")}</section>
  <section class="sec" id="plans"><h2>Floor plans</h2><div class="tabs" id="ptabs">${p.plans.map((k, i) => `<button type="button" data-plan="${k}" aria-pressed="${!i}" class="${i ? "" : "on"}">${PLANS[k].name}</button>`).join("")}</div>
    <div class="planbox"><div id="plan"></div><div><p id="area"></p><p class="muted">Sample layout. Ask for the approved drawing.</p><p class="act"><a class="btn line" href="projects.html#compare">Compare with another plan</a><a class="btn line" href="${B.configurator}?p=estate&quote=1" target="_blank" rel="noopener">Try finishes in 3D</a></p></div></div></section>
  ${p.updates.length ? `<section class="sec" id="updates"><h2>Construction progress</h2><p class="muted">Sample updates, written for this demo. On a live site your team posts them from the site.</p>
    <div class="prog"><div>${p.progress.map(([n, v]) => `<div class="bar"><p><span>${n}</span><b>${v}%</b></p><i><u style="width:${v}%"></u></i></div>`).join("")}</div>
    <ol class="timeline">${p.updates.map(([ago, h, t, img]) => `<li><p class="when">${fmtDay(Kit.isoDay(-ago), { day: "numeric", month: "long", year: "numeric" })}</p><h3>${h}</h3><p>${t}</p><img src="images/${img}.jpg" alt="${h}" loading="lazy"></li>`).join("")}</ol></div></section>` : ""}
  <section class="sec"><h2>What is included</h2><ul class="ticks">${p.amenities.map(a => `<li>${a}</li>`).join("")}</ul></section>
  <section class="sec ask"><div><h2>Ask a question</h2><p>We call you back. To see the building, <a href="visit.html?project=${p.id}">pick a visit time</a>.</p></div>
    <form id="ask" class="form"><label>Your name<input name="Name" required autocomplete="name"></label><label>Phone<input name="Phone" type="tel" required pattern="[0-9 +]{10,15}" inputmode="tel" autocomplete="tel" title="10 digit mobile number"></label><label class="full">Question<textarea name="Question" rows="3" required></textarea></label><button class="btn">Request a call back</button></form></section>
  <section class="sec"><h2>Other projects</h2><div class="cards">${PROJECTS.filter(x => x.id !== p.id).map(card).join("")}</div></section>`;
  const show = k => { $("#plan").innerHTML = drawPlan(k); $("#area").innerHTML = `Enclosed rooms add up to <b>${sqft(area(k))}</b>, with ${sqft(area(k, true))} of open areas.`; };
  show(p.plans[0]);
  $("#ptabs").onclick = e => { const b = e.target.closest("[data-plan]"); if (!b) return; $$("#ptabs button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); show(b.dataset.plan); };
  Kit.form($("#ask"), { kind: "callback", extra: () => ({ Project: p.name }), title: "Question received", text: "We will call you back in office hours." });
}

/* ---- site visit booking ---- */
if (page === "visit") {
  const f = $("#book");
  const days = Logic.openDays(Kit.isoDay, 14);
  let date = "", time = "";
  f.project.innerHTML = PROJECTS.map(p => `<option value="${p.id}">${p.name}</option>`).join("");
  if (PROJECTS.some(p => p.id === params.get("project"))) f.project.value = params.get("project");
  const current = () => PROJECTS.find(p => p.id === f.project.value);
  const plans = () => { f.plan.innerHTML = current().plans.map(k => `<option value="${k}">${PLANS[k].name}</option>`).join(""); const want = params.get("plan"); if (current().plans.includes(want)) f.plan.value = want; };
  const draw = () => {
    const booked = Logic.taken(Kit.list("visit"), date);
    if (booked.has(time)) time = "";
    $("#days").innerHTML = days.map(d => { const full = Logic.taken(Kit.list("visit"), d).size >= Logic.SLOTS.length; return `<button type="button" data-day="${d}" aria-pressed="${d === date}" class="${d === date ? "on" : ""}" ${full ? "disabled" : ""}><span>${fmtDay(d, { weekday: "short" })}</span><b>${fmtDay(d, { day: "numeric" })}</b><span>${fmtDay(d, { month: "short" })}</span></button>`; }).join("");
    $("#slots").innerHTML = date ? Logic.SLOTS.map(s => `<button type="button" data-time="${s}" aria-pressed="${s === time}" class="${s === time ? "on" : ""}" ${booked.has(s) ? "disabled" : ""}>${s}${booked.has(s) ? "<small>Booked</small>" : ""}</button>`).join("") : `<p class="muted">Choose a day first.</p>`;
    const p = current();
    $("#summary").innerHTML = `<img src="images/${p.img}.jpg" alt="${p.name}"><h2>${p.name}</h2><p class="where">${p.where}</p><p>${date ? fmtDay(date, { weekday: "long", day: "numeric", month: "long" }) : "No day chosen"}${time ? `, ${time}` : ""}</p>`;
  };
  $("#days").onclick = e => { const b = e.target.closest("[data-day]"); if (b) { date = b.dataset.day; draw(); $("#err").textContent = ""; } };
  $("#slots").onclick = e => { const b = e.target.closest("[data-time]"); if (b) { time = b.dataset.time; draw(); $("#err").textContent = ""; } };
  f.project.onchange = () => { plans(); draw(); };
  f.addEventListener("reset", () => setTimeout(() => { date = time = ""; plans(); draw(); }));
  f.onsubmit = e => {
    e.preventDefault();
    if (!date || !time || Logic.taken(Kit.list("visit"), date).has(time)) { $("#err").textContent = "Choose a day and a free time."; draw(); return; }
    const record = Kit.save("visit", { Name: f.who.value.trim(), Phone: f.phone.value.trim(), Project: current().name, Plan: PLANS[f.plan.value].name, Date: date, Time: time, People: f.people.value, Note: f.note.value.trim() });
    Kit.confirm(f, record, { title: "Visit requested", text: "The time is held for you. We will confirm by phone and send the location.", again: "Book another visit" });
  };
  addEventListener("storage", draw);
  plans(); draw();
}

if (page === "owner") {
  Kit.owner($("#owner"), { title: "Site visits and enquiries", summary: list => `<div><b>${list.filter(r => r.kind === "visit" && r.status !== "Cancelled" && r.data.Date >= Kit.isoDay()).length}</b><span>Visits coming up</span></div>` });
}
