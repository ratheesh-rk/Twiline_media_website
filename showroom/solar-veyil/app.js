Kit.init({ id: "solar-veyil", name: "Veyil Solar", statuses: ["New", "Confirmed", "Surveyed", "Quoted", "Cancelled"] });
Kit.seed(SAMPLES);
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = Kit.esc, inr = Kit.inr, page = document.body.dataset.page, params = new URLSearchParams(location.search);
const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : NaN; };
const pack = id => PACKAGES.find(p => p.id === id);
/* One set of stated assumptions, used on every page. */
const BASE = { tariff: 7, gen: 120, perKw: 60000, rise: 4, fade: 0.7, upkeep: 0.5, years: 25, down: 20, rate: 9, term: 5, invPerKw: 8000 };

const nav = [["packages", "Packages"], ["projects", "Installations"], ["savings", "Savings and loan"]];
const here = page === "package" ? "packages" : page;
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a class="logo" href="index.html">Veyil<span> Solar</span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${nav.map(([p, t]) => `<a href="${p}.html"${p === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="survey.html">Book a site survey</a></nav></div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><div class="wrap"><div><p class="logo">Veyil<span> Solar</span></p><p>Rooftop solar for homes and businesses.<br>R.S. Puram, Coimbatore</p></div>
<div><a href="tel:+910000000000">00000 00000</a><a href="mailto:hello@veyilsolar.example">hello@veyilsolar.example</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp us</a></div>
<div>${nav.map(([p, t]) => `<a href="${p}.html">${t}</a>`).join("")}<a href="survey.html">Site survey</a></div>
<p class="demo">Demo website. Veyil Solar is a made-up business; prices and projects are samples and the photographs are representative stock photos. <a href="owner.html">Owner view</a></p></div></footer>
<div class="dock"><a href="tel:+910000000000">Call</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="survey.html">Book survey</a></div>`);
const menu = $(".menu");
menu.onclick = () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", open); $("#nav").classList.toggle("open", open); };
$$("[data-designer]").forEach(a => a.href = SOLAR_DESIGNER);

const figures = (kw, cost) => project({ ...BASE, kw, cost, units: kw * BASE.gen, inverter: kw * BASE.invPerKw });
const short = v => Math.abs(v) >= 1e5 ? `${+(v / 1e5).toFixed(1)} L` : `${Math.round(v / 1000)}k`;

function chart(r, cost) {
  const W = 480, H = 300, L = 52, R = 6, T = 10, B = 30, n = r.rows.length;
  const vals = [-cost, ...r.rows.flatMap(x => [x.cash, x.loan])];
  const span = Math.max(...vals) - Math.min(0, ...vals), p = 10 ** Math.floor(Math.log10(span / 5 || 1)), step = [1, 2, 2.5, 5, 10].find(k => k * p >= span / 5) * p;
  const lo = Math.floor(Math.min(0, ...vals) / step) * step, hi = Math.ceil(Math.max(0, ...vals) / step) * step;
  const y = v => +(T + (hi - v) / (hi - lo) * (H - T - B)).toFixed(1), slot = (W - L - R) / n, x = i => +(L + i * slot + slot / 2).toFixed(1);
  let g = "";
  for (let v = lo; v <= hi + 1; v += step) g += `<line class="${Math.abs(v) < 1 ? "zero" : "grid"}" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${short(v)}</text>`;
  g += r.rows.map((d, i) => `<rect class="${d.cash < 0 ? "neg" : "pos"}" x="${+(x(i) - slot * 0.36).toFixed(1)}" width="${+(slot * 0.72).toFixed(1)}" y="${y(Math.max(d.cash, 0))}" height="${Math.max(1, Math.abs(y(d.cash) - y(0))).toFixed(1)}"><title>Year ${d.year}: ${inr(d.cash)} paying cash, ${inr(d.loan)} with loan</title></rect>`).join("");
  g += `<polyline class="loan" points="${r.rows.map((d, i) => `${x(i)},${y(d.loan)}`).join(" ")}"/>`;
  g += r.rows.map((d, i) => d.year === 1 || d.year % 5 === 0 ? `<text x="${x(i)}" y="${H - 10}" text-anchor="middle">Yr ${d.year}</text>` : "").join("");
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Running total of savings minus costs over ${n} years. Paying cash ends at ${inr(r.rows[n - 1].cash)}, with a loan at ${inr(r.rows[n - 1].loan)}.">${g}</svg><figcaption><span><i class="k-bar"></i>Paying cash (bars)</span><span><i class="k-line"></i>With loan (line)</span><span>Running total in rupees; L = lakh.</span></figcaption></figure>`;
}

const pages = {
  home() {
    const f = $("#quick"), out = $("#quickout");
    const run = () => {
      const bill = num(f.bill.value);
      if (!(bill >= 500)) { out.innerHTML = `<p>Enter a monthly bill of ₹500 or more.</p>`; return; }
      const kw = sizeFor(bill, BASE.tariff, BASE.gen), cost = kw * BASE.perKw, r = project({ ...BASE, kw, cost, units: bill / BASE.tariff, inverter: kw * BASE.invPerKw });
      out.innerHTML = `<dl><div><dt>System size</dt><dd>${kw} kW</dd></div><div><dt>Saving, year one</dt><dd>${inr(r.rows[0].saving)}</dd></div><div><dt>Loan instalment</dt><dd>${inr(r.emi)}<small> a month</small></dd></div></dl><p><a href="savings.html?bill=${bill}">See 25 years and the assumptions</a></p>`;
    };
    f.oninput = run; f.onsubmit = e => { e.preventDefault(); location.href = `savings.html?bill=${encodeURIComponent(f.bill.value)}`; }; run();
  },
  packages() {
    const f = $("#filter"), list = $("#plist");
    const draw = () => {
      const rows = PACKAGES.filter(p => !f.who.value || p.who === f.who.value);
      list.innerHTML = rows.map(p => { const r = figures(p.kw, p.price); return `<li class="pack"><img src="images/${p.img}.jpg" alt="" loading="lazy"><div><h2><a href="package.html?id=${p.id}">${esc(p.name)}</a></h2><p>${esc(p.text)}</p><p class="fits">${esc(p.fits)}</p></div>
        <dl><div><dt>Sample price</dt><dd>${inr(p.price)}</dd></div><div><dt>Units a month</dt><dd>about ${p.kw * BASE.gen}</dd></div><div><dt>Instalment</dt><dd>${inr(r.emi)}</dd></div></dl><a class="btn ghost" href="package.html?id=${p.id}">Details</a></li>`; }).join("");
    };
    f.onchange = draw; f.onsubmit = e => e.preventDefault(); draw();
  },
  package() {
    const p = pack(params.get("id")), root = $("#pack");
    if (!p) { root.innerHTML = `<div class="wrap pad"><h1>Package not found</h1><p><a class="btn" href="packages.html">See packages</a></p></div>`; return; }
    document.title = `${p.name} | Veyil Solar`;
    const r = figures(p.kw, p.price), panels = Math.ceil(p.kw * 1000 / 540), back = payback(r.rows, -p.price, "cash");
    const parts = [["Panels", `${panels} mono PERC panels of 540 W (sample)`], ["Inverter", `${p.kw} kW ${p.type.toLowerCase()} inverter with phone monitoring`], ...(p.type === "Hybrid" ? [["Battery", "5 kWh lithium, wall mounted"]] : []), ["Mounting", "Galvanised or aluminium rails, sealed roof fixings"], ["Protection", "AC and DC isolators, surge protection, earthing"], ["Paperwork", "Net meter and subsidy application filed for you where eligible"]];
    root.innerHTML = `<div class="wrap pad"><p class="crumb"><a href="packages.html">Packages</a> / ${esc(p.name)}</p>
      <div class="detail"><div><img class="shot" src="images/${p.img}.jpg" alt="Solar installation, representative photograph"></div>
      <div><h1>${esc(p.name)}</h1><p class="lead">${esc(p.text)}</p><p class="price">${inr(p.price)} <small>sample price before subsidy</small></p>
        <dl class="facts"><div><dt>Type</dt><dd>${p.type}</dd></div><div><dt>Roof space</dt><dd>about ${p.kw * 100} sq ft</dd></div><div><dt>Units a month</dt><dd>about ${p.kw * BASE.gen}</dd></div><div><dt>Saving, year one</dt><dd>${inr(r.rows[0].saving)}</dd></div><div><dt>Pays back in</dt><dd>${back === null ? "over 25 years" : `about ${back.toFixed(1)} years`}</dd></div><div><dt>Instalment</dt><dd>${inr(r.emi)} a month</dd></div></dl>
        <p class="small">Assumes ₹${BASE.tariff} a unit, all output used, ${BASE.down}% down, ${BASE.rate}% interest over ${BASE.term} years.</p>
        <p class="row"><a class="btn" href="survey.html?package=${p.id}">Book a survey for this</a><a class="btn ghost" href="savings.html?package=${p.id}">Change the figures</a></p></div></div>
      <h2>What is included</h2><dl class="parts">${parts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <h2>Not included</h2><p>Roof repairs, tree cutting, electricity board fees and any extra cable run beyond 30 metres are priced after the survey.</p></div>`;
  },
  projects() {
    const root = $("#projects"), p = PROJECTS.find(x => x.id === params.get("id"));
    if (p) {
      document.title = `${p.title}, ${p.place} | Veyil Solar`;
      root.innerHTML = `<div class="wrap pad"><p class="crumb"><a href="projects.html">Installations</a> / ${esc(p.title)}</p><h1>${esc(p.title)}</h1>
        <p class="lead">${esc(p.place)}, Coimbatore. ${p.kw} kW. Sample project.</p><p>${esc(p.note)}</p>
        <div class="pair"><img src="images/${p.img}.jpg" alt="${esc(p.title)}, representative photograph"><img src="images/${p.also}.jpg" alt="Related work, representative photograph" loading="lazy"></div>
        <dl class="facts"><div><dt>Panels</dt><dd>${Math.ceil(p.kw * 1000 / 540)}</dd></div><div><dt>Units a month</dt><dd>about ${p.kw * BASE.gen}</dd></div><div><dt>Roof space</dt><dd>about ${p.kw * 100} sq ft</dd></div></dl>
        <p><a class="btn" href="survey.html">Book a survey</a></p></div>`;
      return;
    }
    const f = $("#filter"), grid = $("#grid");
    const draw = () => {
      grid.innerHTML = PROJECTS.filter(x => !f.who.value || x.who === f.who.value).map(x => `<li><a href="projects.html?id=${x.id}"><img src="images/${x.img}.jpg" alt="" loading="lazy"><b>${esc(x.title)}</b><span>${esc(x.place)}, ${x.kw} kW</span></a></li>`).join("");
    };
    f.onchange = draw; f.onsubmit = e => e.preventDefault(); draw();
  },
  savings() {
    const f = $("#calc"), out = $("#result");
    const p = pack(params.get("package"));
    Object.entries(BASE).forEach(([k, v]) => { if (f[k]) f[k].value = v; });
    if (p) { f.bill.value = p.kw * BASE.gen * BASE.tariff; f.kw.value = p.kw; f.perKw.value = Math.round(p.price / p.kw); }
    if (num(params.get("bill")) > 0) f.bill.value = num(params.get("bill"));
    const run = () => {
      const v = {}; ["bill", "tariff", "gen", "perKw", "subsidy", "rise", "fade", "upkeep", "down", "rate", "term", "invPerKw"].forEach(k => v[k] = num(f[k].value));
      const bad = !(v.bill > 0 && v.tariff > 0 && v.gen > 0 && v.perKw > 0 && v.term >= 1 && v.term <= 25 && v.down >= 0 && v.down <= 100) || ["subsidy", "rise", "fade", "upkeep", "rate", "invPerKw"].some(k => !(v[k] >= 0));
      if (bad) { out.innerHTML = `<p class="bad" role="alert">Check the figures: bill, rate, units and cost must be above zero; loan term 1 to 25 years; down payment 0 to 100%.</p>`; return; }
      const auto = sizeFor(v.bill, v.tariff, v.gen), kw = num(f.kw.value) > 0 ? num(f.kw.value) : auto, gross = kw * v.perKw, cost = Math.max(0, gross - v.subsidy);
      const r = project({ ...v, kw, cost, units: v.bill / v.tariff, inverter: kw * v.invPerKw, years: BASE.years, term: Math.round(v.term) });
      const back = payback(r.rows, -cost, "cash"), month = r.rows[0].saving / 12, last = r.rows[r.rows.length - 1];
      out.innerHTML = `<div class="big"><div><span>System size</span><b>${kw} kW</b><small>${kw === auto ? "matched to your bill" : `your bill suggests ${auto} kW`}</small></div><div><span>Cost after subsidy</span><b>${inr(cost)}</b><small>${Math.round(kw * 100)} sq ft of roof</small></div><div><span>Pays back in</span><b>${back === null ? "Over 25 yrs" : `${back.toFixed(1)} years`}</b><small>if paid in cash</small></div></div>
        <h2>Twenty-five years</h2>${chart(r, cost)}<p>Ahead by about <b>${inr(last.cash)}</b> paying cash, or <b>${inr(last.loan)}</b> with the loan.</p>
        <h2>Loan against saving, year one</h2><dl class="facts"><div><dt>Down payment</dt><dd>${inr(r.down)}</dd></div><div><dt>Monthly instalment</dt><dd>${inr(r.emi)}</dd></div><div><dt>Monthly saving</dt><dd>${inr(month)}</dd></div><div><dt>Total interest</dt><dd>${inr(r.interest)}</dd></div></dl>
        <p>${r.emi > month ? `The instalment is ${inr(r.emi - month)} a month more than the first year's saving.` : `The first year's saving covers the instalment with ${inr(month - r.emi)} a month to spare.`}</p>
        <details><summary>Year by year</summary><div class="scroll"><table><thead><tr><th scope="col">Year</th><th scope="col">Saving</th><th scope="col">Upkeep</th><th scope="col">Loan paid</th><th scope="col">Total, cash</th><th scope="col">Total, loan</th></tr></thead><tbody>${r.rows.map(d => `<tr><th scope="row">${d.year}</th><td>${inr(d.saving)}</td><td>${inr(d.spend)}</td><td>${inr(d.paid)}</td><td>${inr(d.cash)}</td><td>${inr(d.loan)}</td></tr>`).join("")}</tbody></table></div></details>
        <p><a class="btn" href="survey.html?bill=${v.bill}">Check my roof: book a survey</a></p>`;
    };
    f.oninput = run; f.onsubmit = e => e.preventDefault(); run();
  },
  survey() {
    const f = $("#book"), steps = $$("fieldset", f), bar = $$("#steps li"), days = $("#days"), slots = $("#slots"), err = $("#err");
    let step = 0, date = "", time = "";
    const booked = () => Kit.list("survey booking");
    const p = pack(params.get("package"));
    if (p) { $("#chosen").textContent = `Survey for: ${p.name}`; if (p.who === "business") f.building.value = "Shop or office"; }
    if (num(params.get("bill")) > 0) f.bill.value = num(params.get("bill"));
    const dates = [];
    for (let i = 1; dates.length < 12; i++) { const d = Kit.isoDay(i); if (new Date(`${d}T12:00`).getDay() !== 0) dates.push(d); }
    const drawDays = () => {
      days.innerHTML = dates.map(d => { const n = freeSlots(d, SLOTS, booked()).length, dt = new Date(`${d}T12:00`); return `<button type="button" data-date="${d}" aria-pressed="${d === date}"${n ? "" : " disabled"}><span>${dt.toLocaleDateString("en-IN", { weekday: "short" })}</span><b>${dt.getDate()} ${dt.toLocaleDateString("en-IN", { month: "short" })}</b><small>${n ? `${n} free` : "Full"}</small></button>`; }).join("");
      const free = date ? freeSlots(date, SLOTS, booked()) : [];
      if (!free.includes(time)) time = "";
      slots.innerHTML = date ? SLOTS.map(s => `<button type="button" data-time="${s}" aria-pressed="${s === time}"${free.includes(s) ? "" : " disabled"}>${s}${free.includes(s) ? "" : " (taken)"}</button>`).join("") : `<p class="small">Choose a date first.</p>`;
    };
    const show = n => {
      step = n; err.textContent = "";
      steps.forEach((s, i) => s.hidden = i !== n);
      bar.forEach((b, i) => { b.className = i < n ? "done" : ""; if (i === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      $("#back").hidden = !n; $("#next").textContent = n === 2 ? "Book this survey" : "Continue";
    };
    f.addEventListener("click", e => {
      const d = e.target.closest("[data-date]"), t = e.target.closest("[data-time]");
      if (d) { date = d.dataset.date; time = ""; drawDays(); $(`[data-date="${date}"]`).focus(); }
      if (t) { time = t.dataset.time; drawDays(); $(`[data-time="${time}"]`).focus(); }
    });
    $("#back").onclick = () => show(step - 1);
    f.onsubmit = e => {
      e.preventDefault();
      if ($$("input,select,textarea", steps[step]).some(el => !el.reportValidity())) return;
      if (step === 1) { drawDays(); if (!date || !time) { err.textContent = "Choose a date and a time."; return; } }
      if (step < 2) { show(step + 1); if (step === 1) drawDays(); return; }
      if (!freeSlots(date, SLOTS, booked()).includes(time)) { show(1); time = ""; drawDays(); err.textContent = "That slot was just taken. Choose another."; return; }
      const data = { "Name": f.fullname.value.trim(), "Phone": f.phone.value.trim(), "Area": f.area.value.trim(), "Building": f.building.value, "Roof": f.roof.value, "Monthly bill (₹)": f.bill.value, "Package": p ? p.name : "", "Date": date, "Time": time, "Note": f.note.value.trim() };
      const rec = Kit.save("survey booking", data);
      const box = Kit.confirm(f, rec, { title: "Survey requested", text: "We will call to confirm the visit. It takes about 45 minutes; please keep a recent electricity bill ready.", again: "Book another" });
      $("#steps").hidden = true;
      box.querySelector("button").addEventListener("click", () => { f.reset(); date = time = ""; $("#steps").hidden = false; drawDays(); show(0); });
    };
    drawDays(); show(0);
  },
  owner() {
    Kit.owner($("#owner"), { title: "Survey bookings", summary: list => `<div><b>${list.filter(r => r.status !== "Cancelled" && r.data.Date >= Kit.isoDay()).length}</b><span>Visits ahead</span></div>` });
  }
};
pages[page]?.();
})();
