(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = Kit.esc, inr = Kit.inr;
const num = (n, d = 0) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: d }).format(n);
/* Lakh and crore are how these sums are read. */
const money = n => { const a = Math.abs(n), s = n < 0 ? "-" : ""; return a >= 1e7 ? `${s}₹${num(a / 1e7, 2)} crore` : a >= 1e5 ? `${s}₹${num(a / 1e5, 2)} lakh` : `${s}${inr(a)}`; };
const yrs = v => v === null ? "Not within the period" : `${num(v, 1)} years`;

Kit.init({ id: "solar-commercial", name: "Kilovar Rooftop", whatsapp: "910000000000", statuses: ["New", "Confirmed", "Surveyed", "Proposal sent", "Cancelled"] });
Kit.seed(SAMPLES);

/* Header and footer */
const page = document.body.dataset.page;
const NAV = [["index", "Overview"], ["calculator", "Savings calculator"], ["finance", "Ways to pay"], ["sites", "Site types"], ["stages", "Project stages"]];
const mark = '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><rect width="32" height="32" fill="currentColor"/><path d="M5 23 11 9h16l-6 14Z M8 16h16 M19 9l-6 14" fill="none" stroke="#fff" stroke-width="1.8"/></svg>';
$("#top").innerHTML = `<a class="skip" href="#main">Skip to content</a><div class="wrap bar"><a class="logo" href="index.html">${mark}<span>Kilovar<small>Rooftop solar for industry</small></span></a><button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${NAV.map(([p, t]) => `<a href="${p}.html"${p === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="survey.html"${page === "survey" ? ' aria-current="page"' : ""}>Request site survey</a></nav></div>`;
$(".menu").onclick = e => { const open = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", open); };
$("#foot").innerHTML = `<div class="wrap cols"><div><a class="logo" href="index.html">${mark}<span>Kilovar<small>Rooftop solar for industry</small></span></a><p>Design and installation of rooftop solar for factories, hospitals, colleges and warehouses.</p></div><div><h2>Office (sample)</h2><p>Peenya Industrial Area, Bengaluru</p><p>Monday to Saturday, 9:30 am to 6:00 pm</p><p>Phone 00000 00000</p><p><a href="${esc(Kit.waUrl("Hello Kilovar Rooftop, I want to ask about rooftop solar for our site."))}" target="_blank" rel="noopener">Message on WhatsApp</a></p></div><div><h2>Pages</h2><ul>${NAV.concat([["survey", "Request site survey"], ["owner", "Owner view"]]).map(([p, t]) => `<li><a href="${p}.html">${t}</a></li>`).join("")}</ul></div></div><div class="wrap fine"><p>Demo website. The business, people, prices, timelines and records are samples. All savings figures are estimates, not offers. Photos are stock images and do not show this company's projects.</p></div>`;

/* Calculator inputs, shared by the calculator and finance pages and kept in the URL. */
const LIMITS = Object.fromEntries([["bill", "Monthly bill", 5000, 1e8], ["tariff", "Energy tariff", 2, 30], ["area", "Shade-free roof area", 100, 1e7], ...ASSUMPTIONS.map(a => [a[0], a[1], a[2], a[3]]), ["down", "Own contribution", 0, 100], ["rate", "Interest rate", 0, 30], ["term", "Loan term", 1, 15], ["ppa", "Supplier price per unit", 1, 20], ["pparise", "Supplier price rise", 0, 10]].map(([k, label, min, max]) => [k, { label, min, max }]));
function readState() {
  const q = new URLSearchParams(location.search), o = { ...DEFAULTS };
  Object.keys(LIMITS).forEach(k => { const v = parseFloat(q.get(k)); if (v >= LIMITS[k].min && v <= LIMITS[k].max) o[k] = v; });
  if (LOADS[q.get("load")]) o.load = q.get("load");
  return o;
}
const query = o => { const q = new URLSearchParams(); Object.keys(DEFAULTS).forEach(k => { if (o[k] !== DEFAULTS[k] || ["bill", "tariff", "area", "load"].includes(k)) q.set(k, o[k]); }); return q.toString(); };
/* Binds a form of named number inputs. draw(o) runs only when every value is in range. */
function bind(form, out, draw) {
  const state = readState();
  [...form.elements].forEach(el => { if (el.name) el.value = state[el.name]; });
  const run = () => {
    let bad = "";
    [...form.elements].forEach(el => {
      if (!el.name) return;
      if (el.name === "load") { state.load = el.value; return; }
      const { label, min, max } = LIMITS[el.name], v = el.value.trim() === "" ? NaN : Number(el.value);
      const ok = v >= min && v <= max;
      el.setAttribute("aria-invalid", !ok);
      if (ok) state[el.name] = v; else bad = bad || `${label}: enter a number from ${num(min)} to ${num(max)}.`;
    });
    const err = $(".formerr", form);
    err.textContent = bad; err.hidden = !bad;
    out.classList.toggle("stale", !!bad);
    if (bad) return;
    history.replaceState(null, "", `?${query(state)}`);
    draw(state);
  };
  form.addEventListener("input", run);
  form.addEventListener("submit", e => { e.preventDefault(); run(); out.scrollIntoView({ block: "start" }); });
  $("[data-reset]", form)?.addEventListener("click", () => { [...form.elements].forEach(el => { if (el.name) el.value = DEFAULTS[el.name]; }); run(); });
  run();
}
const loadOptions = () => Object.entries(LOADS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join("");
const stat = (label, value, note = "") => `<div><dt>${label}</dt><dd>${value}</dd>${note ? `<small>${note}</small>` : ""}</div>`;

/* Running total chart. series: [[key, label, start]] */
function chart(rows, series) {
  const W = 640, H = 260, L = 8, R = 8, T = 14, B = 26;
  const vals = series.flatMap(([k, , start]) => [start, ...rows.map(r => r[k])]);
  const max = Math.max(0, ...vals), min = Math.min(0, ...vals), span = max - min || 1;
  const x = y => L + (W - L - R) * y / rows.length, y = v => T + (H - T - B) * (max - v) / span;
  const lines = series.map(([k, , start], i) => `<polyline class="s${i}" points="${[`${x(0)},${y(start)}`, ...rows.map(r => `${x(r.year).toFixed(1)},${y(r[k]).toFixed(1)}`)].join(" ")}"/>`).join("");
  const ticks = rows.filter(r => r.year % 5 === 0).map(r => `<line class="grid" x1="${x(r.year)}" x2="${x(r.year)}" y1="${T}" y2="${H - B}"/><text x="${x(r.year)}" y="${H - 6}" text-anchor="${r.year === rows.length ? "end" : "middle"}">Year ${r.year}</text>`).join("");
  return `<figure class="chart"><figcaption>${series.map(([, l], i) => `<span class="key s${i}">${l}</span>`).join("")}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Running total of money saved minus money paid over ${rows.length} years. ${series.map(([k, l]) => `${l}: ${money(rows.at(-1)[k])} at the end`).join(". ")}">${ticks}<line class="zero" x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}"/><text x="${L}" y="${y(0) - 5}">₹0</text>${lines}</svg><p class="ends"><span>Highest ${money(max)}</span><span>Lowest ${money(min)}</span></p></figure>`;
}
const noPlant = r => `<div class="empty"><h2>No plant size from these figures</h2><p>${r.limit === "roof" ? "The roof area is too small for 1 kW at the area per kW you set." : "The daytime use worked out from this bill is below 1 kW."} Raise the roof area or the bill, or ask for a survey.</p></div>`;

/* Home: worked example */
if (page === "index") {
  const r = project(DEFAULTS);
  $("#example").innerHTML = `<p class="tag">Worked example, estimate</p><h2>${money(DEFAULTS.bill)} monthly bill, one day shift</h2><dl>${stat("Plant size", `${num(r.kw)} kW`)}${stat("Estimated cost", money(r.cost))}${stat("First year saving", money(r.rows[0].saving))}${stat("Simple payback", yrs(payback(r.rows, -r.cost, "buy")))}</dl><a href="calculator.html">Change these figures</a>`;
  $("#quick select").innerHTML = loadOptions();
  $("#siterows").innerHTML = Object.entries(SITES).map(([k, s]) => `<a href="sites.html?type=${k}"><b>${s.name}</b><span>${s.lead}</span><em>${LOADS[s.load].dayShare}% daytime use assumed</em></a>`).join("");
  $("#stagerows").innerHTML = STAGES.map(s => `<li><b>${s.n}</b><span>${s.out}</span></li>`).join("");
}

if (page === "calculator") {
  const form = $("#calc"), out = $("#result");
  $("[name=load]", form).innerHTML = loadOptions();
  $("#assume").innerHTML = ASSUMPTIONS.map(([k, label, , , note]) => `<label>${label}<input type="number" name="${k}" inputmode="decimal" step="any">${note ? `<small>${note}</small>` : ""}</label>`).join("");
  bind(form, out, o => {
    const r = project(o);
    if (!r.kw) { out.innerHTML = noPlant(r); return; }
    const back = payback(r.rows, -r.cost, "buy"), q = query(o);
    out.innerHTML = `<p class="tag">Estimate for buying outright</p>
<dl class="stats">${stat("Plant size", `${num(r.kw)} kW`, r.limit === "roof" ? `Limited by roof. Your daytime use could take ${num(r.byLoad)} kW.` : `Limited by daytime use. The roof could hold ${num(r.byRoof)} kW.`)}${stat("Cost before tax", money(r.cost))}${stat("First year saving", money(r.rows[0].saving), "Before upkeep")}${stat("Simple payback", yrs(back))}${stat(`Net gain in ${o.years} years`, money(r.rows.at(-1).buy), "After cost and upkeep, not discounted")}</dl>
<table class="plain"><caption>Where the units go in year one</caption><tbody><tr><th>Units you use a month, from the bill</th><td>${num(r.units)}</td></tr><tr><th>Of which in daylight (${r.load.dayShare}%)</th><td>${num(r.dayUnits)}</td></tr><tr><th>Solar units made a year</th><td>${num(r.made)}</td></tr><tr><th>Used on site</th><td>${num(r.used)}</td></tr><tr><th>Sent to the grid</th><td>${num(r.sent)}</td></tr><tr><th>Roof area used</th><td>${num(r.kw * o.spk)} sq ft</td></tr></tbody></table>
<h2>Running total</h2>${chart(r.rows, [["buy", "Buy outright", -r.cost]])}
<p class="row"><a class="btn" href="finance.html?${esc(q)}">Compare ways to pay</a><a class="btn line" href="survey.html?${esc(q)}">Request a site survey</a></p>
<details><summary>Year by year table</summary><div class="scroll" tabindex="0" role="region" aria-label="Year by year table"><table class="years"><thead><tr><th>Year</th><th>Units made</th><th>Saving</th><th>Upkeep</th><th>Running total</th></tr></thead><tbody>${r.rows.map(y => `<tr><th>${y.year}</th><td>${num(y.made)}</td><td>${money(y.saving)}</td><td>${money(y.upkeep)}</td><td>${money(y.buy)}</td></tr>`).join("")}</tbody></table></div></details>`;
  });
}

if (page === "finance") {
  const form = $("#fin"), out = $("#result");
  $("[name=load]", form).innerHTML = loadOptions();
  bind(form, out, o => {
    const r = project(o);
    $("#back").href = `calculator.html?${query(o)}`;
    if (!r.kw) { out.innerHTML = noPlant(r); return; }
    const y1 = r.rows[0], at = n => r.rows[Math.min(n, r.rows.length) - 1];
    const cols = [["buy", "Buy outright", r.cost, y1.saving - y1.upkeep], ["loan", "Bank loan", r.down, y1.saving - y1.upkeep - y1.paid], ["third", "Third-party (OPEX)", 0, y1.saving - y1.supplier]];
    const line = (label, fn) => `<tr><th>${label}</th>${cols.map(c => `<td data-h="${c[1]}">${fn(c)}</td>`).join("")}</tr>`;
    out.innerHTML = `<p class="tag">Estimate for a ${num(r.kw)} kW plant, cost ${money(r.cost)} before tax</p>
<table class="compare"><thead><tr><td></td>${cols.map(c => `<th>${c[1]}</th>`).join("")}</tr></thead><tbody>
${line("Money you put in first", c => money(c[2]))}
${line("Yearly payments, year one", c => c[0] === "buy" ? `Upkeep ${money(y1.upkeep)}` : c[0] === "loan" ? `Instalments ${money(y1.paid)}, upkeep ${money(y1.upkeep)}` : `Supplier ${money(y1.supplier)}`)}
${line("Net in year one", c => money(c[3]))}
${line("Running total, year 5", c => money(at(5)[c[0]]))}
${line("Running total, year 10", c => money(at(10)[c[0]]))}
${line(`Running total, year ${o.years}`, c => money(at(o.years)[c[0]]))}
${line("Running total turns positive", c => { const p = payback(r.rows, -c[2], c[0]); return p === 0 ? "From the first year" : yrs(p); })}
</tbody></table>
<p>Loan instalment about <b>${money(r.emi)}</b> a month for ${num(o.term)} years. Total interest about <b>${money(r.interest)}</b>.</p>
${chart(r.rows, [["buy", "Buy outright", -r.cost], ["loan", "Bank loan", -r.down], ["third", "Third-party", 0]])}`;
  });
}

if (page === "sites") {
  const tabs = $("#tabs"), panel = $("#panel");
  tabs.innerHTML = Object.entries(SITES).map(([k, s]) => `<button type="button" role="tab" id="tab-${k}" data-k="${k}" aria-controls="panel">${s.name}</button>`).join("");
  const show = k => {
    const s = SITES[k];
    $$("button", tabs).forEach(b => { const on = b.dataset.k === k; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    panel.setAttribute("aria-labelledby", `tab-${k}`);
    const list = a => `<ul>${a.map(t => `<li>${t}</li>`).join("")}</ul>`;
    panel.innerHTML = `<div class="split"><figure><img src="../_solar/img/${s.img}.jpg" alt="${s.alt}" style="object-position:${s.pos}" width="1200" height="800"><figcaption>${s.cap}</figcaption></figure><div><h2>${s.name}</h2><p class="lead">${s.lead}</p><figure class="day"><figcaption>Typical shape of a day's load. Illustration, not measured data. Darker bars are sunlight hours.</figcaption><div role="img" aria-label="Hourly load shape for ${s.name.toLowerCase()}">${s.hours.map((h, i) => `<i style="height:${h}%"${i >= 7 && i < 17 ? ' class="sun"' : ""}></i>`).join("")}</div><p><span>12 am</span><span>6 am</span><span>12 pm</span><span>6 pm</span><span>12 am</span></p></figure></div></div>
<div class="three"><div><h3>On the roof</h3>${list(s.roof)}</div><div><h3>In the electrical room</h3>${list(s.elec)}</div><div><h3>While we work</h3><p>${s.work}</p><p class="row"><a class="btn" href="calculator.html?load=${s.load}">Estimate savings</a><a class="btn line" href="survey.html?type=${k}">Request survey</a></p></div></div>`;
  };
  const start = new URLSearchParams(location.search).get("type");
  show(Object.hasOwn(SITES, start) ? start : "factory");
  const pick = k => { history.replaceState(null, "", `?type=${k}`); show(k); };
  tabs.onclick = e => { const b = e.target.closest("button"); if (b) pick(b.dataset.k); };
  tabs.onkeydown = e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!step) return;
    const all = $$("button", tabs), i = all.indexOf(document.activeElement), next = all[(i + step + all.length) % all.length];
    e.preventDefault(); next.focus(); pick(next.dataset.k);
  };
}

if (page === "stages") {
  const total = 14;
  $("#plan").innerHTML = STAGES.map((s, i) => `<li><div class="head"><span class="no">${i + 1}</span><h2>${s.n}</h2><p class="when">Week ${s.weeks[0] + 1}${s.weeks[1] > 1 ? ` to ${s.weeks[0] + s.weeks[1]}` : ""}${i === STAGES.length - 1 ? " onwards" : ""}</p></div><div class="track" aria-hidden="true"><i style="margin-left:${s.weeks[0] / total * 100}%;width:${s.weeks[1] / total * 100}%"></i></div><dl><div><dt>From you</dt><dd>${s.you}</dd></div><div><dt>From us</dt><dd>${s.us}</dd></div><div><dt>You receive</dt><dd>${s.out}</dd></div></dl></li>`).join("");
}

if (page === "survey") {
  const form = $("#req"), q = new URLSearchParams(location.search);
  const type = $("[name=type]", form), date = $("[name=date]", form), time = $("[name=time]", form);
  type.innerHTML = `<option value="">Choose one</option>${Object.values(SITES).map(s => `<option>${s.one}</option>`).join("")}<option>Other commercial building</option>`;
  if (Object.hasOwn(SITES, q.get("type"))) type.value = SITES[q.get("type")].one;
  ["bill", "tariff", "area"].forEach(k => { const v = parseFloat(q.get(k)); if (v >= LIMITS[k].min && v <= LIMITS[k].max) $(`[name=${k}]`, form).value = v; });
  date.min = Kit.isoDay(1); date.max = Kit.isoDay(60);
  const slots = () => {
    const taken = Kit.list("survey request").filter(r => r.status !== "Cancelled" && r.data["Preferred date"] === date.value).map(r => r.data.Time);
    const sunday = date.value && new Date(`${date.value}T12:00`).getDay() === 0;
    date.setCustomValidity(sunday ? "We do not visit on Sundays. Pick another day." : "");
    const free = sunday ? [] : SLOTS.filter(s => !taken.includes(s)), was = time.value;
    time.innerHTML = `<option value="">${free.length ? "Choose a time" : sunday ? "No visits on Sundays" : "Fully booked, pick another day"}</option>${free.map(s => `<option>${s}</option>`).join("")}`;
    if (free.includes(was)) time.value = was;
  };
  date.oninput = date.onchange = slots;
  slots();
  const RULES = {
    name: v => v.trim().length >= 2 || "Enter your name.",
    org: v => v.trim().length >= 2 || "Enter the organisation or site name.",
    phone: v => (/^[+\d\s-]+$/.test(v) && v.replace(/\D/g, "").length >= 10) || "Enter a phone number with at least 10 digits.",
    email: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Check the email address.",
    type: v => !!v || "Choose the site type.",
    place: v => v.trim().length >= 3 || "Enter the area and city.",
    bill: v => +v >= 5000 || "Enter the monthly bill, at least ₹5,000.",
    tariff: v => !v || (+v >= 2 && +v <= 30) || "Tariff should be between ₹2 and ₹30 a unit.",
    demand: v => !v || +v > 0 || "Enter a number above zero.",
    area: v => !v || +v >= 100 || "Enter at least 100 sq ft, or leave blank.",
    date: v => (!!v && v >= date.min && v <= date.max && !date.validationMessage) || date.validationMessage || "Pick a date in the next 60 days.",
    time: v => !!v || "Choose a time."
  };
  const check = el => {
    const res = RULES[el.name]?.(el.value) ?? true, note = $(`#${el.id}-e`);
    el.setAttribute("aria-invalid", res !== true);
    if (note) { note.textContent = res === true ? "" : res; note.hidden = res === true; }
    return res === true;
  };
  [...form.elements].forEach(el => {
    if (!RULES[el.name]) return;
    el.id = `f-${el.name}`;
    el.setAttribute("aria-describedby", `${el.id}-e`);
    el.insertAdjacentHTML("afterend", `<span class="err" id="${el.id}-e" hidden></span>`);
    el.addEventListener("change", () => check(el));
  });
  /* Capture phase on the parent, so invalid input never reaches Kit.form's handler. */
  form.parentElement.addEventListener("submit", e => {
    slots();
    const bad = [...form.elements].filter(el => RULES[el.name] && !check(el));
    if (bad.length) { e.preventDefault(); e.stopPropagation(); bad[0].focus(); }
  }, true);
  Kit.form(form, { kind: "survey request", title: "Survey request saved", text: "We will call to confirm the visit. Please keep 12 months of electricity bills ready.", again: "Request for another site", onSaved: () => setTimeout(slots) });
  form.addEventListener("reset", () => setTimeout(() => { slots(); $$("[aria-invalid]", form).forEach(el => el.removeAttribute("aria-invalid")); }));
}

if (page === "owner") Kit.owner($("#owner"), { title: "Survey requests" });
})();
