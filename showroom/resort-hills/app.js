/* Shared header and footer, dates and prices, and the code for each page (chosen by <body data-page>). */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = Kit.esc, inr = Kit.inr, today = Kit.isoDay(), lastDay = Kit.isoDay(365);
const page = document.body.dataset.page;
const q = new URLSearchParams(location.search);

Kit.init({ id: "resort-hills", name: STAY.name, statuses: ["Enquiry", "Confirmed", "Stayed", "Cancelled"] });

/* ---------- dates and prices. A stay holds the nights from check-in up to, not including, check-out. ---------- */
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const valid = s => /^\d{4}-\d\d-\d\d$/.test(s || "") && iso(parse(s)) === s;
const add = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const nights = (a, b) => { const out = []; if (!valid(a) || !valid(b)) return out; for (let d = a; d < b && out.length <= 30; d = add(d, 1)) out.push(d); return out; };
const dateProblem = (a, b) => {
  if (!valid(a) || !valid(b)) return "Choose a check-in and a check-out date.";
  if (a < today) return "Check-in cannot be in the past.";
  if (b <= a) return "Check-out must be after check-in.";
  if (a > lastDay) return "We take bookings up to one year ahead.";
  if (nights(a, b).length > 30) return "For more than 30 nights, please message us.";
  return "";
};
const bookingsOf = (name, skip) => Kit.list("booking").filter(r => r.status !== "Cancelled" && r.ref !== skip && r.data.Cottage === name);
const free = (name, a, b, skip) => !bookingsOf(name, skip).some(r => r.data["Check in"] < b && r.data["Check out"] > a);
const quote = (c, a, b, guests, extras = []) => {
  const list = nights(a, b), n = list.length, lines = [];
  if (!n) return { nights: 0, lines, total: 0 };
  const s = k => k > 1 ? "s" : "";
  lines.push([`${c.name}, ${inr(c.rate)} × ${n} night${s(n)}`, c.rate * n]);
  const weekend = list.filter(d => [5, 6].includes(parse(d).getDay())).length;
  if (weekend) lines.push([`Friday and Saturday nights: ${weekend} (+${STAY.weekendRate * 100}%)`, Math.round(c.rate * STAY.weekendRate) * weekend]);
  const season = list.filter(d => STAY.seasonMonths.includes(+d.slice(5, 7))).length;
  if (season) lines.push([`Season nights: ${season} (+${STAY.seasonRate * 100}%)`, Math.round(c.rate * STAY.seasonRate) * season]);
  const more = Math.max(0, guests - STAY.included);
  if (more) lines.push([`Extra guest: ${more} × ${n} night${s(n)}`, STAY.extraGuest * more * n]);
  STAY.extras.filter(e => extras.includes(e.id)).forEach(e => {
    const qty = e.unit === "once" ? 1 : e.unit === "person" ? guests : guests * n;
    lines.push([e.name + (qty > 1 ? ` × ${qty}` : ""), e.price * qty]);
  });
  return { nights: n, lines, total: lines.reduce((t, l) => t + l[1], 0) };
};
const breakdown = p => `<dl class="lines">${p.lines.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inr(v)}</dd></div>`).join("")}<div class="sum"><dt>Total before tax</dt><dd>${inr(p.total)}</dd></div></dl>`;

/* ---------- sample bookings ---------- */
const sample = (id, a, len, guests, name, status) => {
  const c = STAY.cottages.find(x => x.id === id), from = Kit.isoDay(a), to = Kit.isoDay(a + len);
  return { kind: "booking", status, data: { Cottage: c.name, "Check in": from, "Check out": to, Nights: len, Guests: guests, Name: name, Phone: "00000 00000", Estimate: inr(quote(c, from, to, guests).total) } };
};
Kit.seed([
  sample("treehouse", 4, 2, 2, "Sample: guest A", "Confirmed"),
  sample("treehouse", 15, 3, 2, "Sample: guest B", "Enquiry"),
  sample("forest", 2, 3, 3, "Sample: guest C", "Confirmed"),
  sample("garden", 6, 4, 4, "Sample: guest D", "Confirmed"),
  sample("valley", 1, 2, 2, "Sample: guest E", "Enquiry"),
  sample("valley", 20, 5, 2, "Sample: guest F", "Confirmed")
]);

/* ---------- header and footer ---------- */
const NAV = [["cottages.html", "Cottages"], ["things.html", "Things to do"], ["reach.html", "Reach and weather"]];
const current = h => (h === `${page}.html` || (h === "cottages.html" && page === "cottage")) ? ' aria-current="page"' : "";
const links = NAV.map(([h, t]) => `<a href="${h}"${current(h)}>${t}</a>`).join("");
const logo = `<a class="logo" href="index.html"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 25 12 9l6 9 4-5 8 12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Kolunthu Hills</a>`;
$("[data-head]").outerHTML = `<a class="skip" href="#main">Skip to content</a><header class="top${page === "index" ? " over" : ""}"><div class="wrap">${logo}
  <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">${links}<a class="btn" href="book.html"${current("book.html")}>Request a stay</a></nav></div></header>`;
const menu = $(".menu");
const setMenu = open => { menu.setAttribute("aria-expanded", open); $("header.top").classList.toggle("open", open); menu.textContent = open ? "Close" : "Menu"; };
menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") !== "true");
addEventListener("keydown", e => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { setMenu(false); menu.focus(); } });
$("[data-foot]").outerHTML = `<footer><div class="wrap cols">
  <div>${logo}<p>Four cottages in the tea country outside Munnar.</p></div>
  <div><h2>Contact</h2><p><a href="tel:+910000000000">00000 00000</a><br><a href="${esc(Kit.waUrl(`Hello ${STAY.name}, I want to ask about a stay.`))}" target="_blank" rel="noopener">Message on WhatsApp</a><br>Chithirapuram, Munnar (sample address)</p></div>
  <div><h2>Hours</h2><p>Phone: 8 am to 9 pm, every day<br>Check-in from 1 pm<br>Check-out by 11 am</p></div>
  <div><h2>Pages</h2><p><a href="index.html">Home</a><br>${links}<br><a href="book.html">Request a stay</a><br><a href="owner.html">Owner view</a></p></div>
  </div><div class="wrap"><p class="small">Demo website. The business, prices, bookings and phone number are samples. Photos are representative stock photos, not this property.</p></div></footer>`;

/* ---------- shared pieces ---------- */
const img = (p, extra = 'loading="lazy"') => `<img src="../_resort/img/${p[0]}.jpg" alt="${esc(p[1])}" style="object-position:${p[2] || "50% 50%"}" ${extra}>`;
/* Check-in limits the check-out field. */
const linkDates = f => {
  const a = f.elements.in, b = f.elements.out;
  a.min = today; a.max = lastDay; b.min = add(today, 1);
  const sync = () => { if (!valid(a.value)) return; b.min = add(a.value, 1); if (b.value && b.value <= a.value) b.value = add(a.value, 1); };
  a.addEventListener("change", sync); sync();
};
const guestsFrom = (v, max = 6) => Math.min(max, Math.max(1, parseInt(v, 10) || 2));
const stayQuery = (a, b, g) => a && b ? `&in=${a}&out=${b}&guests=${g}` : "";

const pages = {
  index() {
    const f = $("#find");
    linkDates(f);
    f.addEventListener("submit", e => {
      const bad = dateProblem(f.elements.in.value, f.elements.out.value);
      $("#finderr").textContent = bad;
      if (bad) { e.preventDefault(); (valid(f.elements.in.value) && f.elements.in.value >= today ? f.elements.out : f.elements.in).focus(); }
    });
    $("#teasers").innerHTML = STAY.cottages.map(c => `<a class="tile" href="cottage.html?id=${c.id}">${img(c.photos[0])}<span><b>${c.name}</b><span>Sleeps ${c.sleeps} · from ${inr(c.rate)}</span></span></a>`).join("");
    const m = STAY.months[new Date().getMonth()];
    $("#now").innerHTML = `<p class="big">${m[1]}° to ${m[2]}°C</p><p>${m[0]} is usually like this. ${m[4]}</p>`;
  },

  cottages() {
    const f = $("#find"), sort = $("#sort");
    const read = () => {
      const p = new URLSearchParams(location.search);
      f.elements.in.value = valid(p.get("in")) ? p.get("in") : "";
      f.elements.out.value = valid(p.get("out")) ? p.get("out") : "";
      f.elements.guests.value = guestsFrom(p.get("guests"));
      f.elements.flat.checked = p.get("flat") === "1";
      sort.value = ["low", "high"].includes(p.get("sort")) ? p.get("sort") : "";
      draw(p.has("in") || p.has("out"));
    };
    const card = (c, p, a, b, g) => {
      const query = stayQuery(p && a, b, g);
      return `<article class="band"><a class="shot" href="cottage.html?id=${c.id}${query}" tabindex="-1" aria-hidden="true">${img(c.photos[0])}</a>
      <div><h2><a href="cottage.html?id=${c.id}${query}">${c.name}</a></h2><p>${c.short}</p>
      <ul class="facts"><li>Sleeps ${c.sleeps}</li><li>${c.size}</li><li>${c.steps}</li></ul>
      ${p ? `<p class="price"><b>${inr(p.total)}</b> for ${p.nights} night${p.nights > 1 ? "s" : ""}, ${g} guest${g > 1 ? "s" : ""}</p><details><summary>Price breakdown</summary>${breakdown(p)}</details>` : `<p class="price"><b>${inr(c.rate)}</b> a night for two, before tax</p>`}
      <p class="row"><a class="btn" href="book.html?cottage=${c.id}${query}">Request ${c.name}</a><a class="btn line" href="cottage.html?id=${c.id}${query}">Photos and details</a></p></div></article>`;
    };
    function draw(searched) {
      const a = f.elements.in.value, b = f.elements.out.value, g = +f.elements.guests.value, flat = f.elements.flat.checked;
      const bad = searched ? dateProblem(a, b) : "", dated = searched && !bad;
      $("#finderr").textContent = bad;
      let list = STAY.cottages.filter(c => c.sleeps >= g && (!flat || c.steps === "No steps") && (!dated || free(c.name, a, b)));
      if (sort.value) list = [...list].sort((x, y) => (x.rate - y.rate) * (sort.value === "low" ? 1 : -1));
      const out = STAY.cottages.filter(c => !list.includes(c));
      $("#count").textContent = `${list.length} of ${STAY.cottages.length} cottages ${dated ? `free from ${Kit.day(a)} to ${Kit.day(b)}` : "shown"}`;
      $("#list").innerHTML = list.length ? list.map(c => card(c, dated ? quote(c, a, b, g) : null, a, b, g)).join("") :
        `<div class="empty"><h2>No cottage matches</h2><p>${g > 4 ? "One cottage sleeps four at most. For a bigger group, message us about taking two." : "Try other dates, fewer guests or allow steps."}</p><p class="row"><button type="button" class="btn" data-clear>Clear search</button><a class="btn line" href="${esc(Kit.waUrl(`Hello ${STAY.name}, we are ${g} guests and could not find a cottage.`))}" target="_blank" rel="noopener">Ask on WhatsApp</a></p></div>`;
      $("#others").innerHTML = list.length && out.length ? `<h2>Not matching this search</h2><ul>${out.map(c => `<li><a href="cottage.html?id=${c.id}">${c.name}</a><span>${c.sleeps < g ? `Sleeps ${c.sleeps} only` : flat && c.steps !== "No steps" ? "Has steps" : "Booked on some of these nights"}</span></li>`).join("")}</ul>` : "";
    }
    const save = () => {
      const p = new URLSearchParams(), e = f.elements;
      if (e.in.value) p.set("in", e.in.value);
      if (e.out.value) p.set("out", e.out.value);
      if (+e.guests.value !== 2 || p.has("in")) p.set("guests", e.guests.value);
      if (e.flat.checked) p.set("flat", "1");
      if (sort.value) p.set("sort", sort.value);
      history.replaceState(null, "", p.toString() ? `?${p}` : location.pathname);
    };
    linkDates(f);
    f.addEventListener("submit", e => { e.preventDefault(); save(); draw(true); });
    const live = () => { save(); const p = new URLSearchParams(location.search); draw(p.has("in") || p.has("out")); };
    [f.elements.guests, f.elements.flat, sort].forEach(el => el.addEventListener("change", live));
    $("#list").addEventListener("click", e => { if (e.target.closest("[data-clear]")) { history.replaceState(null, "", location.pathname); read(); f.elements.in.focus(); } });
    addEventListener("storage", read);
    read();
  },

  cottage() {
    const c = STAY.cottages.find(x => x.id === q.get("id"));
    const main = $("#main");
    if (!c) { main.innerHTML = `<section class="wrap empty-page"><h1>Cottage not found</h1><p>This link does not match any of our cottages.</p><p class="row"><a class="btn" href="cottages.html">See all cottages</a></p></section>`; return; }
    document.title = `${c.name}: ${STAY.name}`;
    const a0 = valid(q.get("in")) ? q.get("in") : "", b0 = valid(q.get("out")) ? q.get("out") : "", g0 = guestsFrom(q.get("guests"), c.sleeps);
    main.innerHTML = `<div class="wrap crumb"><a href="cottages.html${a0 && b0 ? `?in=${a0}&out=${b0}&guests=${g0}` : ""}">&larr; All cottages</a></div>
    <section class="detail-hero wrap"><figure>${img(c.photos[0], 'id="big" fetchpriority="high"')}</figure>
      <div class="thumbs">${c.photos.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}" aria-label="Show photo: ${esc(p[1])}">${img([p[0], "", p[2]])}</button>`).join("")}</div></section>
    <section class="wrap split"><div><h1>${c.name}</h1><p class="lead">${c.long}</p>
      <dl class="spec"><div><dt>Sleeps</dt><dd>${c.sleeps}</dd></div><div><dt>Beds</dt><dd>${c.beds}</dd></div><div><dt>Size</dt><dd>${c.size}</dd></div><div><dt>Access</dt><dd>${c.steps}</dd></div></dl>
      <h2>In the cottage</h2><ul class="has">${c.has.map(h => `<li>${h}</li>`).join("")}</ul>
      <h2>Price</h2><p>${inr(c.rate)} a night for two, breakfast included, before tax. Friday and Saturday nights cost ${STAY.weekendRate * 100}% more. April, May and December cost ${STAY.seasonRate * 100}% more. Each extra guest is ${inr(STAY.extraGuest)} a night.</p>
      <h2>Already booked</h2><ul class="booked" id="booked"></ul></div>
      <aside class="card"><h2>Check your dates</h2><form id="check" novalidate><label>Check in<input type="date" name="in"></label><label>Check out<input type="date" name="out"></label>
      <label>Guests<select name="guests">${Array.from({ length: c.sleeps }, (_, i) => `<option>${i + 1}</option>`).join("")}</select></label></form><div id="result" aria-live="polite"></div></aside></section>`;
    $(".thumbs").addEventListener("click", e => {
      const b = e.target.closest("[data-i]"); if (!b) return;
      const p = c.photos[+b.dataset.i], big = $("#big");
      big.src = `../_resort/img/${p[0]}.jpg`; big.alt = p[1]; big.style.objectPosition = p[2];
      $$(".thumbs button").forEach(x => x.setAttribute("aria-pressed", x === b));
    });
    const f = $("#check");
    f.elements.in.value = a0; f.elements.out.value = b0; f.elements.guests.value = g0;
    linkDates(f);
    const draw = () => {
      const a = f.elements.in.value, b = f.elements.out.value, g = +f.elements.guests.value;
      const taken = bookingsOf(c.name).filter(r => r.data["Check out"] > today).sort((x, y) => x.data["Check in"].localeCompare(y.data["Check in"]));
      $("#booked").innerHTML = taken.length ? taken.map(r => `<li>${esc(Kit.day(r.data["Check in"]))} to ${esc(Kit.day(r.data["Check out"]))}</li>`).join("") : "<li>No nights are booked ahead.</li>";
      let html;
      if (!a || !b) html = `<p class="small">Choose both dates to see the total.</p><a class="btn wide" href="book.html?cottage=${c.id}">Request this cottage</a>`;
      else if (dateProblem(a, b)) html = `<p class="error">${dateProblem(a, b)}</p>`;
      else if (!free(c.name, a, b)) html = `<p class="error">Booked on some of these nights.</p><a class="btn line wide" href="cottages.html?in=${a}&out=${b}&guests=${g}">See cottages free then</a>`;
      else html = `<p class="ok">Free on these dates.</p>${breakdown(quote(c, a, b, g))}<a class="btn wide" href="book.html?cottage=${c.id}${stayQuery(a, b, g)}">Request these dates</a>`;
      $("#result").innerHTML = html;
    };
    f.addEventListener("submit", e => e.preventDefault());
    f.addEventListener("change", draw);
    addEventListener("storage", draw);
    draw();
  },

  book() {
    const f = $("#book");
    $("#cots").innerHTML = STAY.cottages.map(c => `<label class="choice"><input type="radio" name="cottage" value="${c.id}">${img([c.photos[0][0], "", c.photos[0][2]])}<span><b>${c.name}</b><small>Sleeps ${c.sleeps} · ${inr(c.rate)} a night</small></span></label>`).join("");
    $("#extras").innerHTML = STAY.extras.map(x => `<label class="check"><input type="checkbox" name="extra" value="${x.id}"><span><b>${x.name}</b><small>${x.note}</small></span><em>${inr(x.price)}</em></label>`).join("");
    const e = f.elements;
    (f.querySelector(`[name=cottage][value="${STAY.cottages.some(c => c.id === q.get("cottage")) ? q.get("cottage") : STAY.cottages[0].id}"]`)).checked = true;
    if (valid(q.get("in"))) e.in.value = q.get("in");
    if (valid(q.get("out"))) e.out.value = q.get("out");
    e.guests.value = guestsFrom(q.get("guests"), 4);
    linkDates(f);
    const cottage = () => STAY.cottages.find(c => c.id === f.querySelector("[name=cottage]:checked").value);
    const extras = () => $$("[name=extra]:checked", f).map(x => x.value);
    /* returns [message, field] */
    const stayProblem = () => {
      const c = cottage(), a = e.in.value, b = e.out.value, bad = dateProblem(a, b);
      if (bad) return [bad, !valid(a) || a < today || a > lastDay ? e.in : e.out];
      if (+e.guests.value > c.sleeps) return [`${c.name} sleeps ${c.sleeps}. Choose another cottage or fewer guests.`, e.guests];
      if (!free(c.name, a, b)) return [`${c.name} is booked on some of these nights. Choose other dates or another cottage.`, e.in];
      return ["", null];
    };
    const draw = () => {
      const c = cottage(), bad = stayProblem()[0], p = quote(c, e.in.value, e.out.value, +e.guests.value, extras());
      $("#sum").innerHTML = !e.in.value || !e.out.value ? `<p>${c.name}</p><p class="small">Choose both dates to see the price.</p>` :
        bad ? `<p class="error">${bad}</p>` : `<p>${Kit.day(e.in.value)} to ${Kit.day(e.out.value)}</p>${breakdown(p)}`;
      $("#err").textContent = "";
    };
    f.addEventListener("change", draw);
    addEventListener("storage", draw);
    f.addEventListener("submit", ev => {
      ev.preventDefault();
      let [bad, field] = stayProblem();
      if (!bad && !e.name.value.trim()) [bad, field] = ["Enter your name.", e.name];
      if (!bad && !/^\+?[\d\s-]+$/.test(e.phone.value.trim()) || !bad && e.phone.value.replace(/\D/g, "").length < 10) [bad, field] = ["Enter a phone number with at least 10 digits.", e.phone];
      $("#err").textContent = bad;
      $$("input,select", f).forEach(el => el.removeAttribute("aria-invalid"));
      if (bad) { field.setAttribute("aria-invalid", "true"); field.focus(); return; }
      const c = cottage(), p = quote(c, e.in.value, e.out.value, +e.guests.value, extras());
      const record = Kit.save("booking", {
        Cottage: c.name, "Check in": e.in.value, "Check out": e.out.value, Nights: p.nights, Guests: e.guests.value,
        Extras: STAY.extras.filter(x => extras().includes(x.id)).map(x => x.name).join(", "),
        Name: e.name.value.trim(), Phone: e.phone.value.trim(), "Arriving by": e.travel.value, Note: e.note.value.trim(), Estimate: inr(p.total)
      });
      const box = Kit.confirm(f, record, { title: "Request saved", text: "These nights are held for you. We confirm by phone or WhatsApp. No payment has been taken.", again: "Make another request" });
      box.querySelector("button").onclick = () => { location.href = "book.html"; };
      box.scrollIntoView({ block: "center" });
    });
    draw();
  },

  things() {
    const f = $("#filters");
    const KEYS = ["type", "time", "effort"];
    const label = { walk: "Walk", tea: "Tea", food: "Food", drive: "Drive", nature: "Nature", easy: "Easy", medium: "Some climbing", hard: "Steep" };
    const read = () => {
      const p = new URLSearchParams(location.search);
      KEYS.forEach(k => { const el = f.elements[k], v = p.get(k) || ""; el.value = [...f.querySelectorAll(`[name=${k}]`)].some(x => x.value === v) || [...(el.options || [])].some(o => o.value === v) ? v : ""; });
      f.elements.rain.checked = p.get("rain") === "1";
      draw();
    };
    const draw = () => {
      const want = Object.fromEntries(KEYS.map(k => [k, f.elements[k].value])), rain = f.elements.rain.checked;
      const list = STAY.things.filter(t => KEYS.every(k => !want[k] || t[k] === want[k]) && (!rain || t.rain));
      $("#count").textContent = `${list.length} of ${STAY.things.length} things to do`;
      $("#list").innerHTML = list.length ? list.map(t => `<article class="thing">${img([t.img, "", t.pos])}<div><p class="tag">${label[t.type]} · ${label[t.effort]}${t.rain ? " · Works in rain" : ""}</p><h2>${t.name}</h2><p>${t.text}</p><p class="small">${t.hours} · ${t.where}</p>
        <a class="more" href="${esc(Kit.waUrl(`Hello ${STAY.name}, please tell me about: ${t.name}.`))}" target="_blank" rel="noopener">Ask about this on WhatsApp</a></div></article>`).join("") :
        `<div class="empty"><h2>Nothing matches these filters</h2><p>Try fewer filters.</p><button type="button" class="btn" data-clear>Clear filters</button></div>`;
    };
    f.addEventListener("change", () => {
      const p = new URLSearchParams();
      KEYS.forEach(k => { if (f.elements[k].value) p.set(k, f.elements[k].value); });
      if (f.elements.rain.checked) p.set("rain", "1");
      history.replaceState(null, "", p.toString() ? `?${p}` : location.pathname);
      draw();
    });
    f.addEventListener("submit", e => e.preventDefault());
    $("#list").addEventListener("click", e => { if (e.target.closest("[data-clear]")) { history.replaceState(null, "", location.pathname); read(); f.querySelector("input").focus(); } });
    read();
  },

  reach() {
    const box = $("#months"), now = new Date().getMonth() + 1;
    const pick = () => { const m = parseInt(new URLSearchParams(location.search).get("month"), 10); return m >= 1 && m <= 12 ? m : now; };
    box.innerHTML = STAY.months.map((m, i) => `<button type="button" data-m="${i + 1}"><span>${m[0].slice(0, 3)}</span><i style="--lo:${m[1]};--hi:${m[2]}" aria-hidden="true"></i><b>${m[2]}°</b><small>${m[1]}°</small></button>`).join("");
    const draw = () => {
      const n = pick(), [name, lo, hi, rain, note] = STAY.months[n - 1];
      $$("button", box).forEach(b => b.setAttribute("aria-pressed", +b.dataset.m === n));
      $("#month").innerHTML = `<h3>${name}</h3><dl class="spec"><div><dt>Days, about</dt><dd>${hi}°C</dd></div><div><dt>Nights, about</dt><dd>${lo}°C</dd></div><div><dt>Rain</dt><dd>${rain}</dd></div></dl><p>${note} ${rain === "Heavy" ? "Carry a raincoat and shoes with grip." : lo <= 12 ? "Carry layers for early mornings." : "Carry a light jacket for evenings."}</p>
      <p class="row">${rain === "Heavy" ? '<a class="btn line" href="things.html?rain=1">Things that work in rain</a>' : '<a class="btn line" href="things.html">Things to do</a>'}<a class="btn" href="cottages.html">See cottages</a></p>`;
    };
    box.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) { history.replaceState(null, "", `?month=${b.dataset.m}`); draw(); } });
    draw();
  },

  owner() {
    const host = $("#owner");
    /* Stop a cancelled booking being restored on top of another one. Runs before the kit's own handler. */
    document.addEventListener("change", e => {
      const s = e.target.closest("#owner [data-ref]"); if (!s) return;
      const r = Kit.list("booking").find(x => x.ref === s.dataset.ref);
      $("#warn").textContent = "";
      if (r && r.status === "Cancelled" && s.value !== "Cancelled" && !free(r.data.Cottage, r.data["Check in"], r.data["Check out"], r.ref)) {
        e.stopPropagation(); s.value = r.status;
        $("#warn").textContent = `${r.ref} cannot be restored: another booking now holds those nights.`;
        $("#warn").scrollIntoView({ block: "center" });
      }
    }, true);
    Kit.owner(host, { title: "Stay requests and bookings", summary: list => {
      const held = list.filter(r => r.status !== "Cancelled").reduce((n, r) => n + nights(r.data["Check in"], r.data["Check out"]).filter(d => d >= today).length, 0);
      return `<div><b>${held}</b><span>Cottage nights held ahead</span></div>`;
    } });
  }
};
pages[page]?.();
})();
