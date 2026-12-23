const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const P = PROJECT, esc = Kit.esc, inr = Kit.inr;
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const UNITS = Logic.units(P, STACKS, STATUS);
const unitById = id => UNITS.find(u => u.id === String(id || "").toUpperCase());
const planOf = u => PLANS[u.plan];
const priceOf = u => Logic.price(u, planOf(u), P, RATES);
const crore = n => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} crore` : `₹${(n / 1e5).toFixed(1)} lakh`;
const sqft = n => `${n.toLocaleString("en-IN")} sq ft`;
const bhk = u => `${planOf(u).beds} BHK`;
const sideName = u => u.side === "water" ? "Water side (west)" : "City side (east)";
const badge = s => `<span class="st st-${s}">${STATUS_NAME[s]}</span>`;

/* ---- header and footer ---- */
const NAV = [["index.html#building", "The building", ""], ["residences.html", "Residences", "residences"], ["index.html#location", "Location", ""], ["brochure.html", "Brochure", "brochure"]];
$("#top").innerHTML = `<a class="mark" href="index.html">${P.name}<small>${P.place}</small></a>
  <button type="button" class="menu" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">${NAV.map(([h, t, id]) => `<a href="${h}"${id && id === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="visit.html"${page === "visit" ? ' aria-current="page"' : ""}>Visit the site</a></nav>`;
const menu = open => { document.body.classList.toggle("menu-open", open); $("#menu").setAttribute("aria-expanded", String(open)); };
$("#menu").onclick = () => menu(!document.body.classList.contains("menu-open"));
$("#nav").addEventListener("click", e => e.target.closest("a") && menu(false));
addEventListener("keydown", e => e.key === "Escape" && menu(false));
$("#foot").innerHTML = `<div class="cols">
    <div><p class="mark">${P.name}<small>${P.place}</small></p><p>${P.rera}</p></div>
    <div><h2>Sales gallery</h2><p>${P.address}<br>${P.hours}</p></div>
    <div><h2>Reach us</h2><p><a href="tel:${P.phone}">${P.phoneShown}</a><br><a href="mailto:${P.email}">${P.email}</a><br><a href="${esc(Kit.waUrl(`Hello ${P.name}, I have a question about the apartments.`))}" target="_blank" rel="noopener">WhatsApp</a></p></div>
    <div><h2>Pages</h2><p><a href="residences.html">Residences</a><br><a href="visit.html">Book a visit</a><br><a href="brochure.html">Ask for the brochure</a><br><a href="owner.html">Owner view</a></p></div>
  </div>
  <p class="fine">Demo site. The project, units, prices, dates and people named are samples. Images are representative stock photos and do not show this project.</p>`;

/* ---- plan drawing, one unit = one foot ---- */
function mirrored(plan) {
  const W = plan.W, flip = ([n, x, y, w, ...r]) => [n, W - x - w, y, w, ...r];
  return { ...plan,
    rooms: plan.rooms.map(flip), items: plan.items.map(flip),
    doors: plan.doors.map(([x, y, a, s, w = 3]) => a === "h" ? [W - x - w, y, a, s, w] : [W - x, y, a, -s, w]),
    windows: plan.windows.map(([x, y, a, l]) => a === "h" ? [W - x - l, y, a, l] : [W - x, y, a, l]) };
}
const item = ([k, x, y, w, h]) => {
  const rect = (a, b, c, d, rx = .2) => `<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="${rx}"/>`;
  if (k === "bed") return rect(x, y, w, h) + rect(x + .4, y + .4, w / 2 - .6, 1.4, .4) + rect(x + w / 2 + .2, y + .4, w / 2 - .6, 1.4, .4) + `<path d="M${x} ${y + 2.4}h${w}"/>`;
  if (k === "sofa") return rect(x, y, w, h, .6) + `<path d="M${x + .9} ${y + .6}v${h - 1.2}"/>`;
  if (k === "table") return rect(x, y, w, h, .5) + [1, w / 2, w - 1].map(dx => `<circle cx="${x + dx}" cy="${y - .8}" r=".6"/><circle cx="${x + dx}" cy="${y + h + .8}" r=".6"/>`).join("");
  if (k === "wc") return `<ellipse cx="${x + w / 2}" cy="${y + h * .62}" rx="${w / 2}" ry="${h * .38}"/>` + rect(x, y, w, h * .25);
  if (k === "basin") return rect(x, y, w, h) + `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w * .3}" ry="${h * .3}"/>`;
  return rect(x, y, w, h);
};
function drawPlan(u) {
  const plan = u.mirror ? mirrored(planOf(u)) : planOf(u);
  const rooms = plan.rooms, inside = rooms.filter(r => !r[5]);
  const x0 = 0, y0 = Math.min(...rooms.map(r => r[2])), x1 = plan.W, y1 = Math.max(...rooms.map(r => r[2] + r[4]));
  const inY = Math.max(...inside.map(r => r[2] + r[4]));
  const room = ([n, x, y, w, h, open]) => `<rect class="${open ? "open" : "room"}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const label = ([n, x, y, w, h]) => {
    const size = Math.max(.85, Math.min(1.3, w / (n.length * .56)));
    return `<text x="${x + w / 2}" y="${y + h / 2}" font-size="${size}">${n}${h > 5 ? `<tspan class="dim" x="${x + w / 2}" dy="1.35em">${w}′ × ${h}′</tspan>` : ""}</text>`;
  };
  const door = ([x, y, a, s, w = 3]) => {
    const gap = a === "h" ? `M${x} ${y}h${w}` : `M${x} ${y}v${w}`;
    const swing = !s ? "" : a === "h" ? `<path class="leaf" d="M${x} ${y}v${s * w}A${w} ${w} 0 0 ${s > 0 ? 0 : 1} ${x + w} ${y}"/>` : `<path class="leaf" d="M${x} ${y}h${s * w}A${w} ${w} 0 0 ${s > 0 ? 1 : 0} ${x} ${y + w}"/>`;
    return `<path class="gap" d="${gap}"/>${swing}`;
  };
  const win = ([x, y, a, l]) => `<path class="win" d="${a === "h" ? `M${x} ${y}h${l}` : `M${x} ${y}v${l}`}"/><path class="pane" d="${a === "h" ? `M${x} ${y}h${l}` : `M${x} ${y}v${l}`}"/>`;
  /* living and dining share one space in the 3 BHK, so the line between them is removed */
  const join = rooms.some(r => r[0] === "Dining") ? `<path class="gap" d="M${rooms.find(r => r[0] === "Dining")[1] + .2} 16h17.6"/>` : "";
  return `<svg class="plan" viewBox="${x0 - 2} ${y0 - 4} ${x1 - x0 + 4} ${y1 - y0 + 7}" role="img" aria-label="Plan of home ${u.id}: ${bhk(u)}. Room sizes are listed below the drawing.">
    <text class="compass" x="${plan.W / 2}" y="${y0 - 1.8}">Balcony side faces ${u.side === "water" ? "west, towards the water" : "east, towards the city"}</text>
    ${rooms.map(room).join("")}<g class="items">${plan.items.map(item).join("")}</g>
    <rect class="shell" x="0" y="0" width="${plan.W}" height="${inY}"/>
    ${join}${plan.windows.map(win).join("")}${plan.doors.map(door).join("")}${rooms.map(label).join("")}
    <path class="scale" d="M0 ${y1 + 1.6}h10M0 ${y1 + 1.1}v1M10 ${y1 + 1.1}v1"/><text class="compass" x="14" y="${y1 + 2}">10 feet</text></svg>`;
}

/* ---- home ---- */
if (page === "home") {
  $("#types").innerHTML = ["two", "three"].map(k => {
    const list = UNITS.filter(u => u.plan === k), free = list.filter(u => u.status === "a");
    const from = Math.min(...free.map(u => priceOf(u).agreement));
    return `<li><h3>${PLANS[k].beds} bedrooms</h3><dl><div><dt>Carpet area</dt><dd>${sqft(Logic.area(PLANS[k]))}</dd></div><div><dt>Balcony and utility</dt><dd>${sqft(Logic.area(PLANS[k], true))}</dd></div><div><dt>Price from</dt><dd>${free.length ? crore(from) : "Sold out"}</dd></div><div><dt>Available now</dt><dd>${free.length} of ${list.length}</dd></div></dl><a class="go" href="residences.html?type=${PLANS[k].beds}&status=available">See ${PLANS[k].beds} bedroom homes</a></li>`;
  }).join("");
}

/* ---- floor selector ---- */
if (page === "residences") {
  const floors = [...new Set(UNITS.map(u => u.floor))];
  const q = new URLSearchParams(location.search);
  const type = ["2", "3"].includes(q.get("type")) ? q.get("type") : "";
  const state = { type, status: q.get("status") === "available" ? "available" : "", floor: floors.includes(+q.get("floor")) ? +q.get("floor") : 0 };
  const match = u => (!state.type || String(planOf(u).beds) === state.type) && (!state.status || u.status === "a");
  if (!state.floor) state.floor = (UNITS.find(u => u.floor === 8 && match(u)) || UNITS.find(match) || UNITS[0]).floor;
  const form = $("#filters");
  form.type.value = state.type; form.status.value = state.status;

  const draw = () => {
    const url = new URLSearchParams({ floor: state.floor });
    if (state.type) url.set("type", state.type);
    if (state.status) url.set("status", state.status);
    history.replaceState(null, "", `?${url}`);
    $("#stack").innerHTML = floors.map(f => {
      const row = UNITS.filter(u => u.floor === f), n = row.filter(u => u.status === "a" && match(u)).length;
      return `<button type="button" data-floor="${f}" aria-pressed="${f === state.floor}" aria-label="Floor ${f}, ${n} available${state.type ? ` with ${state.type} bedrooms` : ""}"><b>${f}</b><span class="cells" aria-hidden="true">${row.map(u => `<i class="st-${u.status}${match(u) ? "" : " dimmed"}"></i>`).join("")}</span><em aria-hidden="true">${n || ""}</em></button>`;
    }).join("");
    const row = UNITS.filter(u => u.floor === state.floor), shown = row.filter(match);
    $("#floorname").textContent = `Floor ${state.floor}`;
    const spot = { A: [2, 2, 118, 92], B: [2, 106, 118, 84], C: [200, 2, 118, 84], D: [200, 98, 118, 92] };
    $("#key").innerHTML = `<svg viewBox="0 0 320 208" role="group" aria-label="Key plan of floor ${state.floor}">
      <rect class="core" x="124" y="44" width="72" height="108"/><text x="160" y="94">Lifts and</text><text x="160" y="108">stairs</text>
      ${row.map(u => { const [x, y, w, h] = spot[u.stack]; return `<a href="unit.html?unit=${u.id}" class="k-${u.status}${match(u) ? "" : " dimmed"}" aria-label="Home ${u.id}, ${bhk(u)}, ${STATUS_NAME[u.status]}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/><text class="id" x="${x + w / 2}" y="${y + h / 2 - 6}">${u.id}</text><text x="${x + w / 2}" y="${y + h / 2 + 13}">${bhk(u)} · ${STATUS_NAME[u.status]}</text></a>`; }).join("")}
      <text class="side" x="62" y="204">West: water</text><text class="side" x="258" y="204">East: city</text></svg>`;
    if (shown.length) {
      $("#rows").innerHTML = `<ul class="rows">${shown.map(u => { const p = priceOf(u); return `<li><a href="unit.html?unit=${u.id}"><b>${u.id}</b><span>${bhk(u)}, ${sqft(p.carpet)} carpet<small>${sideName(u)}</small></span><span class="amt">${u.status === "s" ? "" : crore(p.agreement)}</span>${badge(u.status)}</a></li>`; }).join("")}</ul>`;
    } else {
      const other = floors.filter(f => UNITS.some(u => u.floor === f && match(u)));
      $("#rows").innerHTML = `<div class="empty"><p>Nothing on floor ${state.floor} matches these choices.</p>${other.length ? `<p>Floors that do:</p><p class="chips">${other.map(f => `<button type="button" data-floor="${f}">${f}</button>`).join("")}</p>` : ""}<p><button type="button" class="btn line" data-clear>Clear choices</button></p></div>`;
    }
    const total = UNITS.filter(match);
    $("#count").textContent = `${total.length} homes match across the building, ${total.filter(u => u.status === "a").length} available.`;
  };
  form.onchange = () => { state.type = form.type.value; state.status = form.status.value; draw(); };
  form.onsubmit = e => e.preventDefault();
  $("#picker").onclick = e => {
    const b = e.target.closest("[data-floor]");
    if (b) { state.floor = +b.dataset.floor; draw(); $(`#stack [data-floor="${state.floor}"]`)?.focus({ preventScroll: true }); }
    if (e.target.closest("[data-clear]")) { state.type = state.status = ""; form.reset(); form.type.value = ""; form.status.value = ""; draw(); }
  };
  draw();
}

/* ---- one home: plan, price sheet, payment schedule, EMI ---- */
if (page === "unit") {
  const u = unitById(params.get("unit")) || (params.get("unit") ? null : UNITS.find(x => x.id === "8A"));
  const box = $("#unit");
  if (!u) {
    box.innerHTML = `<section class="sec empty"><h1>We could not find home ${esc(params.get("unit"))}</h1><p>Homes are numbered by floor and letter, from ${P.firstFloor}A to ${P.topFloor}D.</p><p><a class="btn" href="residences.html">Choose from the floors</a></p></section>`;
  } else {
    document.title = `Home ${u.id}, ${P.name}`;
    const p = priceOf(u), plan = planOf(u), sold = u.status === "s";
    const like = UNITS.filter(x => x.status === "a" && x.plan === u.plan && x.id !== u.id).sort((a, b) => Math.abs(a.floor - u.floor) - Math.abs(b.floor - u.floor)).slice(0, 3);
    const line = (k, v, note = "") => `<tr><th scope="row">${k}${note ? `<small>${note}</small>` : ""}</th><td>${inr(v)}</td></tr>`;
    const rows = UNITS.filter(x => x.floor === u.floor);
    box.innerHTML = `
    <section class="sec uhead">
      <p class="crumb"><a href="residences.html?floor=${u.floor}">Floor ${u.floor}</a> / Home ${u.id}</p>
      <div class="uttl"><h1>Home ${u.id}</h1>${badge(u.status)}</div>
      <p class="lead">${bhk(u)} on floor ${u.floor}, ${u.corner.toLowerCase()} corner. ${sideName(u)}.</p>
      <nav class="others" aria-label="Homes on this floor">${rows.map(x => `<a href="unit.html?unit=${x.id}"${x.id === u.id ? ' aria-current="page"' : ""}>${x.id}</a>`).join("")}</nav>
    </section>
    <section class="sec planbox" id="plan">
      <figure>${drawPlan(u)}<figcaption>Sample layout, not an approved drawing.</figcaption></figure>
      <div>
        <dl class="facts"><div><dt>Carpet area</dt><dd>${sqft(p.carpet)}</dd></div><div><dt>Balcony and utility</dt><dd>${sqft(Logic.area(plan, true))}</dd></div><div><dt>Bathrooms</dt><dd>${plan.baths}</dd></div><div><dt>Car parks</dt><dd>${plan.parking}</dd></div></dl>
        <details open><summary>Room sizes</summary><table class="sheet"><tbody>${plan.rooms.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[3]}′ × ${r[4]}′</td></tr>`).join("")}</tbody></table></details>
        <p class="acts">${sold ? "" : `<a class="btn" href="visit.html?unit=${u.id}">Book a site visit</a>`}<a class="btn line" href="brochure.html?unit=${u.id}">Ask for the brochure</a></p>
        ${u.status === "h" ? `<p class="note">Another buyer is holding this home. You can still visit, and we will tell you if it is released.</p>` : ""}
      </div>
    </section>
    ${sold ? `<section class="sec sold"><h2>This home is sold</h2><p>${like.length ? `Homes with the same plan that are available:` : "No other home with this plan is available."}</p>${like.length ? `<p class="acts">${like.map(x => `<a class="btn line" href="unit.html?unit=${x.id}">Home ${x.id}, ${crore(priceOf(x).agreement)}</a>`).join("")}</p>` : `<p><a class="btn line" href="residences.html?status=available">See available homes</a></p>`}</section>` : `
    <section class="sec money" id="price">
      <div><h2>Price sheet</h2><p class="muted">Sample figures for this demo, not an offer.</p>
        <table class="sheet"><tbody>
          ${line("Basic price", p.base, `${sqft(p.carpet)} at ${inr(RATES.base)} a sq ft`)}
          ${line("Floor rise", p.floor, `${inr(RATES.floorRise)} a sq ft for each floor above ${P.firstFloor}`)}
          ${p.water ? line("Water side", p.water, `${inr(RATES.water)} a sq ft`) : ""}
          ${line("Covered parking", p.parking, `${plan.parking} car${plan.parking > 1 ? "s" : ""}`)}
          ${line("Club and amenities", p.amenity, "Paid once")}
          <tr class="sum"><th scope="row">Agreement value</th><td>${inr(p.agreement)}</td></tr>
          ${line("GST", p.gst, `${RATES.gst}%, confirm the current rate`)}
          ${line("Stamp duty and registration", p.duty, `Estimate at ${RATES.stamp + RATES.registration}%, paid at registration`)}
          <tr class="total"><th scope="row">All in, about</th><td>${inr(p.total)}</td></tr>
        </tbody></table>
        <p class="muted">Not included: power and water connection deposits, maintenance advance and interiors.</p>
        <p class="acts"><button type="button" class="btn line" id="print">Print this sheet</button></p></div>
      <div><h2>Payment schedule</h2><p class="muted">On the agreement value with GST. Each payment falls due when the work is done.</p>
        <table class="sheet pay"><thead><tr><th scope="col">Stage</th><th scope="col">Share</th><th scope="col">Amount</th></tr></thead><tbody>${Logic.stages(p.payable, STAGES).map(s => `<tr class="${s.done ? "done" : ""}"><th scope="row">${s.name}${s.done ? `<small>${s.name.startsWith("On ") ? "Due at the start" : "Work done, payable on booking"}</small>` : ""}</th><td>${s.pct}%</td><td>${inr(s.value)}</td></tr>`).join("")}</tbody></table></div>
    </section>
    <section class="sec emi" id="emi"><div><h2>Monthly payment</h2><p class="muted">An estimate only. Your bank decides the rate and how much it will lend.</p>
      <form id="calc" class="fields" novalidate><label class="wide">Loan amount (₹)<input name="amount" type="number" min="100000" step="100000" inputmode="numeric" value="${Math.round(p.payable * .8 / 1e5) * 1e5}"></label><label>Interest, % a year<input name="rate" type="number" min="0" max="20" step="0.05" inputmode="decimal" value="8.5"></label><label>Years<input name="years" type="number" min="1" max="30" inputmode="numeric" value="20"></label></form></div>
      <div id="out" aria-live="polite"></div></section>`}`;
    if (!sold) {
      const f = $("#calc");
      const calc = () => {
        const amount = +f.amount.value, r = f.rate.value && f.years.value ? Logic.emi(amount, +f.rate.value, +f.years.value) : null;
        if (!r) { $("#out").innerHTML = `<p class="err">Enter a loan amount, a rate up to 20% and 1 to 30 years.</p>`; return; }
        const share = Math.round(amount / r.total * 100), own = p.total - amount;
        $("#out").innerHTML = `<p class="big">${inr(r.monthly)}<small>a month</small></p><div class="bar" role="img" aria-label="${share}% of what you repay is the loan, ${100 - share}% is interest"><i style="width:${share}%"></i></div>
          <dl class="facts"><div><dt>Interest over the term</dt><dd>${inr(r.interest)}</dd></div><div><dt>Total repaid</dt><dd>${inr(r.total)}</dd></div><div><dt>Your own money, about</dt><dd>${own > 0 ? inr(own) : "None"}</dd></div></dl>
          ${amount > p.payable ? `<p class="err">The loan is more than the price of this home.</p>` : ""}`;
      };
      f.oninput = calc; f.onsubmit = e => e.preventDefault(); calc();
      $("#print").onclick = () => print();
    }
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
}

/* ---- enquiry forms ---- */
const homeOptions = () => `<option>Not decided</option>${UNITS.filter(u => u.status !== "s").map(u => `<option value="${u.id}">${u.id}: ${bhk(u)}, floor ${u.floor}${u.status === "h" ? " (held)" : ""}</option>`).join("")}`;
const wanted = () => { const u = unitById(params.get("unit")); return u && u.status !== "s" ? u : null; };
const phoneOk = v => /^[0-9]{10}$/.test(v.replace(/^\+91|[\s-]/g, ""));
const fail = (f, el, msg) => { $("#err").textContent = msg; el?.focus(); };

if (page === "visit") {
  const f = $("#book");
  f.home.innerHTML = homeOptions();
  if (wanted()) f.home.value = wanted().id;
  f.date.min = Kit.isoDay(1); f.date.max = Kit.isoDay(60);
  const draw = () => {
    const date = f.date.value, busy = Logic.taken(Kit.list("visit"), date);
    const off = date && (date < f.date.min || date > f.date.max || Logic.closed(date));
    $$("#slots input").forEach(i => { i.disabled = !!off || busy.has(i.value); if (i.disabled) i.checked = false; i.nextElementSibling.textContent = !off && busy.has(i.value) ? `${i.value}, booked` : i.value; });
    $("#dayhint").textContent = !date ? "Open Tuesday to Sunday, up to 60 days ahead." : Logic.closed(date) ? "The gallery is closed on Mondays. Pick another day." : off ? "Pick a day from tomorrow to 60 days ahead." : `${Logic.dayName(date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}: ${Logic.SLOTS.filter(s => !busy.has(s)).length} times free.`;
  };
  $("#slots").innerHTML = Logic.SLOTS.map(s => `<label><input type="radio" name="time" value="${s}"><span>${s}</span></label>`).join("");
  f.date.oninput = () => { $("#err").textContent = ""; draw(); };
  f.onsubmit = e => {
    e.preventDefault(); draw();
    const name = f.who.value.trim(), date = f.date.value, time = f.querySelector("[name=time]:checked")?.value;
    if (!name) return fail(f, f.who, "Enter your name.");
    if (!phoneOk(f.phone.value)) return fail(f, f.phone, "Enter a 10 digit phone number.");
    if (!date || date < f.date.min || date > f.date.max || Logic.closed(date)) return fail(f, f.date, "Pick a day when the gallery is open.");
    if (!time) return fail(f, f.querySelector("[name=time]:not(:disabled)"), "Choose a free time.");
    $("#err").textContent = "";
    const rec = Kit.save("visit", { Name: name, Phone: f.phone.value.trim(), Home: f.home.value, Date: date, Time: time, Note: f.note.value.trim() });
    Kit.confirm(f, rec, { title: "Visit requested", text: "The time is held for you. We will call to confirm and send directions.", again: "Book another visit" });
  };
  f.addEventListener("reset", () => setTimeout(draw));
  addEventListener("storage", draw);
  draw();
}

if (page === "brochure") {
  const f = $("#ask"), u = wanted();
  if (u) f.interest.value = bhk(u);
  f.onsubmit = e => {
    e.preventDefault();
    const name = f.who.value.trim(), by = f.querySelector("[name=by]:checked").value, mail = f.email.value.trim();
    if (!name) return fail(f, f.who, "Enter your name.");
    if (!phoneOk(f.phone.value)) return fail(f, f.phone, "Enter a 10 digit phone number.");
    if ((by === "Email" && !mail) || (mail && !f.email.checkValidity())) return fail(f, f.email, "Enter a working email address.");
    $("#err").textContent = "";
    const rec = Kit.save("brochure", { Name: name, Phone: f.phone.value.trim(), Email: mail, "Interested in": f.interest.value, Home: u ? u.id : "", "Send by": by });
    Kit.confirm(f, rec, { title: "Brochure requested", text: `We will send it by ${by === "Email" ? "email" : "WhatsApp"} within one working day.`, again: "Send another request" });
  };
}

if (page === "owner") {
  Kit.owner($("#owner"), { title: "Visits and brochure requests", summary: list => `<div><b>${list.filter(r => r.kind === "visit" && r.status !== "Cancelled" && r.data.Date >= Kit.isoDay()).length}</b><span>Visits coming up</span></div>` });
}
