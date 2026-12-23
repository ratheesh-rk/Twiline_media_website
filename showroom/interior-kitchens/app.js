/* Adupu Kitchens demo. Shared rates come from ../_interior (logic.js); everything here is sample data. */
(() => {
const BRAND = { name: "Adupu Kitchens", address: "Jayanagar, Bangalore", phone: "00000 00000", tel: "+910000000000", whatsapp: "910000000000", hours: "Monday to Saturday, 10 am to 7 pm" };
const esc = Kit.esc, money = Kit.inr;
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const page = document.body.dataset.page;
Kit.init({ id: "interior-kitchens", name: BRAND.name, whatsapp: BRAND.whatsapp, statuses: ["New", "Called", "Visit fixed", "Quoted", "Closed", "Cancelled"] });

/* ---------- options ---------- */
const LAYOUTS = [
  { id: "straight", label: "Straight", f: 0.75, note: "One wall", d: "M6 10h36v8H6z" },
  { id: "l", label: "L-shaped", f: 1, note: "Two walls", d: "M6 8h36v8H14v24H6z" },
  { id: "u", label: "U-shaped", f: 1.3, note: "Three walls", d: "M6 8h36v32h-8V16H14v24H6z" },
  { id: "parallel", label: "Parallel", f: 1.2, note: "Facing runs", d: "M6 8h36v8H6zM6 32h36v8H6z" },
  { id: "island", label: "Island", f: 1.45, note: "With centre unit", d: "M6 8h36v8H14v24H6zM22 24h18v10H22z" }
];
const SIZES = [{ id: "0", label: "Small", note: "about 8 x 8 ft" }, { id: "1", label: "Medium", note: "about 8 x 10 ft" }, { id: "2", label: "Large", note: "about 10 x 12 ft" }];
const BOARDS = [
  { id: "mr", label: "MR plywood", rate: "MR grade plywood", about: "Moisture resistant plywood. Fine for cabinets away from water.", water: "Takes damp air, not standing water", best: "Wall and tall units", care: "Wipe spills quickly" },
  { id: "bwp", label: "BWP plywood", rate: "BWP (boiling water proof) plywood", about: "Boiling water proof plywood, bonded to stand up to water.", water: "Highest of the three", best: "Under the sink and base units", care: "Keep cut edges sealed" },
  { id: "hdhmr", label: "HDHMR", rate: "HDHMR board", about: "A dense engineered board with a smooth, even face.", water: "Good, if the edges are sealed", best: "Shutters and routed designs", care: "Avoid soaking the edges" }
];
const FINISHES = [
  { id: "lam", label: "Laminate", rate: "Laminate", about: "A tough sheet pressed on the board. Many colours and textures.", look: "Matte, gloss or wood print", marks: "Resists scratches well", care: "Soap water and a soft cloth" },
  { id: "acr", label: "Acrylic", rate: "Acrylic", about: "A glossy layer with deep, even colour.", look: "High gloss", marks: "Shows fingerprints and fine scratches", care: "Microfibre cloth only" },
  { id: "pu", label: "PU paint", rate: "PU paint", about: "Sprayed paint, with no visible edge joins.", look: "Any shade, matte to satin", marks: "Can chip on hard knocks", care: "Mild cleaner, no scrubbing" },
  { id: "ven", label: "Veneer", rate: "Veneer", about: "A thin layer of real wood, polished.", look: "Natural grain", marks: "Scratches can be re-polished", care: "Keep dry, polish now and then" }
];
const COUNTERS = [
  { id: "gr", label: "Granite", rate: "Granite", about: "Natural stone. Takes hot vessels well.", stain: "Seal once a year", heat: "High" },
  { id: "qz", label: "Quartz", rate: "Quartz", about: "Engineered stone with an even pattern.", stain: "Resists stains without sealing", heat: "Use a trivet" },
  { id: "keep", label: "Keep my counter", rate: "Keep existing", about: "Your present counter stays.", stain: "As it is now", heat: "As it is now" }
];
const by = (list, id) => list.find(x => x.id === id) || list[0];
const icon = d => `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${d}"/></svg>`;

/* ---------- price: the shared kitchen rates, scaled by layout for run-based parts ---------- */
const DEFAULTS = { layout: "l", size: "1", board: "bwp", finish: "lam", counter: "gr", tall: "0", fit: "1" };
const clean = o => {
  const c = { ...DEFAULTS };
  const ok = { layout: LAYOUTS, size: SIZES, board: BOARDS, finish: FINISHES, counter: COUNTERS };
  Object.keys(ok).forEach(k => { if (ok[k].some(x => x.id === o[k])) c[k] = o[k]; });
  ["tall", "fit"].forEach(k => { if (o[k] === "0" || o[k] === "1") c[k] = o[k]; });
  return c;
};
function price(c) {
  const f = by(LAYOUTS, c.layout).f, size = +c.size;
  const room = { type: "kitchen", size, carcass: by(BOARDS, c.board).rate, finish: by(FINISHES, c.finish).rate, counter: by(COUNTERS, c.counter).rate };
  const ids = ["base", "wall", c.tall === "1" && "tall", "top", c.fit === "1" && "fit"].filter(Boolean);
  const lines = ids.map(id => {
    const item = ROOMS.kitchen.items.find(i => i.id === id);
    const line = roomCost({ ...room, items: [id] }).lines[0];
    if (!["base", "wall", "top"].includes(id)) return line;
    return { label: line.label, detail: `${Math.round(item.q[size] * f)} ${item.unit || "sq ft"}`, amount: Math.round(line.amount * f) };
  });
  const work = lines.reduce((a, l) => a + l.amount, 0), fee = Math.round(work * RATES.designFee), total = work + fee;
  const round = n => Math.round(n / 1000) * 1000;
  return { lines, work, fee, total, low: round(total * RATES.low), high: round(total * RATES.high) };
}
const range = p => `${money(p.low)} to ${money(p.high)}`;
const summary = c => `${by(LAYOUTS, c.layout).label}, ${by(SIZES, c.size).label.toLowerCase()}, ${by(BOARDS, c.board).label}, ${by(FINISHES, c.finish).label}, ${by(COUNTERS, c.counter).label}`;
const query = o => new URLSearchParams(o).toString();

/* ---------- designs ---------- */
const D = (id, title, area, layout, size, finish, board, counter, img, text, pos) => ({ id, title, area, layout, size, finish, board, counter, img, text, pos: pos || "50% 55%", tall: /tall|oven|fridge/i.test(text) ? "1" : "0", fit: "1" });
const DESIGNS = [
  D("lime-grey", "Lime and grey corner kitchen", "Electronic City", "l", "0", "acr", "bwp", "gr", "kitchen12", "Lime base shutters under grey wall units, with a hanging rail for ladles along the tiled wall."),
  D("walnut-island", "Walnut wall with a four-seat island", "Whitefield", "island", "2", "ven", "bwp", "qz", "kitchen08", "A full wall of walnut veneer holds the fridge and tall storage. The island seats four for breakfast."),
  D("white-u", "White U-shape under a window", "Jayanagar", "u", "1", "pu", "bwp", "gr", "kitchen13", "The sink sits under the window, the cooking range on one side and the fridge on the other."),
  D("graphite-l", "Graphite L with a clear window wall", "HSR Layout", "l", "0", "lam", "bwp", "qz", "kitchen11", "Matte dark base units and no wall cabinets on the window side, so the room stays bright.", "50% 60%"),
  D("gloss-grey", "Gloss grey kitchen with a long island", "Sarjapur Road", "island", "2", "acr", "hdhmr", "qz", "kitchen04", "Grey gloss shutters, a tall oven unit at the left and light strips under the wall cabinets."),
  D("oak-parallel", "Wood-toned parallel kitchen", "Hebbal", "parallel", "2", "ven", "bwp", "qz", "kitchen03", "Two facing runs with deep drawers. Prep and sink on one side, cooking on the other.", "50% 70%"),
  D("white-wall", "One-wall kitchen in white", "Banashankari", "straight", "1", "lam", "bwp", "gr", "kitchen-white", "Handle-free wall units over a stone counter, with a tall unit for the oven and microwave."),
  D("blue-grey", "Blue-grey L with marble-look counter", "Koramangala", "l", "1", "acr", "bwp", "qz", "kitchen09", "Gloss shutters up to the ceiling, a fridge niche and a counter that drops down at the end."),
  D("charcoal-u", "Charcoal and white U-shaped kitchen", "Yelahanka", "u", "1", "pu", "hdhmr", "qz", "kitchen-grey", "Painted charcoal base units, open shelves by the window and a white tiled wall."),
  D("white-counter", "White kitchen with breakfast counter", "Bellandur", "l", "0", "lam", "mr", "qz", "kitchen02", "A compact kitchen with a fridge bay and a small counter for two stools."),
  D("dark-wall", "Dark wall kitchen with display shelves", "Indiranagar", "straight", "2", "ven", "bwp", "qz", "kitchen10", "Black and wood on one wall, with lit glass shelves and a tall oven unit beside the hob."),
  D("shaker-parallel", "Pale shaker parallel kitchen", "Kanakapura Road", "parallel", "2", "pu", "bwp", "qz", "kitchen01", "Framed painted shutters, a sink run by the window and a tall glass-front cabinet.")
];
const card = d => `<a class="card" href="design.html?id=${d.id}"><img src="../_interior/img/${d.img}.jpg" alt="${esc(d.title)}" loading="lazy" style="object-position:${d.pos}"><span class="chips"><i>${by(LAYOUTS, d.layout).label}</i><i>${by(FINISHES, d.finish).label}</i></span><b>${d.title}</b><span class="sub">${by(SIZES, d.size).label}, ${by(SIZES, d.size).note}</span><span class="from">${money(price(d).low)} onwards</span></a>`;

/* ---------- shared frame ---------- */
const workDays = n => { const out = []; for (let i = 1; out.length < n; i++) if (new Date(Kit.isoDay(i) + "T00:00").getDay() !== 0) out.push(Kit.isoDay(i)); return out; };
const sampleDays = workDays(3);
Kit.seed([
  { kind: "consultation", status: "Visit fixed", data: { How: "At my home", Designer: "Ananya Rao", Date: sampleDays[1], Time: "11:30", Name: "Sample: Meera K", Phone: "00000 00000", Locality: "Jayanagar" } },
  { kind: "estimate", status: "New", data: { Name: "Sample: Arjun P", Phone: "00000 00000", Locality: "Whitefield", Kitchen: "Island, large, BWP plywood, Veneer, Quartz", Estimate: "₹4,80,000 to ₹5,68,000" } },
  { kind: "consultation", status: "New", data: { How: "Video call", Designer: "Rohit Menon", Date: sampleDays[2], Time: "16:00", Name: "Sample: Divya S", Phone: "00000 00000", Locality: "HSR Layout" } },
  { kind: "estimate", status: "Quoted", data: { Name: "Sample: Thomas V", Phone: "00000 00000", Locality: "Hebbal", Kitchen: "Straight, small, BWP plywood, Laminate, Granite", Estimate: "₹1,40,000 to ₹1,66,000" } }
]);

const NAV = [["designs", "Kitchen designs"], ["estimate", "Price estimate"], ["materials", "Materials"], ["book", "Consultation"]];
const current = page === "design" ? "designs" : page;
const links = NAV.map(([p, t]) => `<a href="${p}.html"${p === current ? ' aria-current="page"' : ""}>${t}</a>`).join("");
const wa = Kit.waUrl(`Hello ${BRAND.name}, I want to ask about a modular kitchen.`);
const mark = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 29V13L16 3l13 10v16zM11 29v-9h10v9"/></svg>`;
$("top").innerHTML = `<a class="skip" href="#main">Skip to content</a><div class="bar wrap"><a class="brand" href="index.html">${mark}<span>Adupu<small>Modular kitchens</small></span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main"><a href="index.html"${page === "home" ? ' aria-current="page"' : ""}>Home</a>${links}<a class="btn" href="book.html">Book free consultation</a></nav></div>`;
const menu = document.querySelector(".menu");
menu.onclick = () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", open); $("top").classList.toggle("open", open); menu.textContent = open ? "Close" : "Menu"; };
addEventListener("keydown", e => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); } });
$("foot").innerHTML = `<div class="wrap foot-grid"><div><a class="brand" href="index.html">${mark}<span>Adupu<small>Modular kitchens</small></span></a></div>
<p><b>Studio</b>${BRAND.address}<br>${BRAND.hours}</p><p><b>Talk to us</b><a href="tel:${BRAND.tel}">${BRAND.phone}</a><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a></p><p><b>Pages</b><a href="index.html">Home</a>${links}</p></div>
<p class="wrap fine">Demo site. The business, people, designs, rates and prices are samples. Photos are stock photos and do not show this business or its work. <a href="owner.html">Owner view</a></p>`;
document.querySelectorAll("[data-3d]").forEach(a => { a.href = `${DESIGNER_URL}?p=kitchen&quote=1`; a.target = "_blank"; a.rel = "noopener"; });

/* ---------- estimator controls (home and estimate page) ---------- */
function choices(name, legend, list, value) {
  return `<fieldset class="choice choice-${name}"><legend>${legend}</legend><div>${list.map(x => `<label><input type="radio" name="${name}" value="${x.id}"${x.id === value ? " checked" : ""}><span>${x.d ? icon(x.d) : ""}<b>${x.label}</b>${x.note ? `<small>${x.note}</small>` : ""}</span></label>`).join("")}</div></fieldset>`;
}
const select = (name, label, list, value) => `<label class="field">${label}<select name="${name}">${list.map(x => `<option value="${x.id}"${x.id === value ? " selected" : ""}>${x.label}</option>`).join("")}</select></label>`;
const formState = f => clean(Object.fromEntries([...new FormData(f)]));

if (page === "home") {
  const f = $("quick");
  f.innerHTML = `<h2>Kitchen price estimate</h2>${choices("layout", "Layout", LAYOUTS, "l")}${choices("size", "Size", SIZES, "1")}<div class="two-f">${select("board", "Cabinet material", BOARDS, "bwp")}${select("finish", "Shutter finish", FINISHES, "lam")}</div>
<p class="result" aria-live="polite"><span>Estimated price</span><b id="quick-range"></b></p><a class="btn wide" id="quick-go" href="estimate.html">See the breakup</a>`;
  const draw = () => { const c = formState(f); c.fit = "1"; $("quick-range").textContent = range(price(c)); $("quick-go").href = `estimate.html?${query(c)}`; };
  f.addEventListener("change", draw); f.addEventListener("submit", e => e.preventDefault()); draw();
  $("layouts").innerHTML = LAYOUTS.map(l => `<a href="designs.html?layout=${l.id}">${icon(l.d)}<b>${l.label}</b><span>${l.note}</span></a>`).join("");
  $("featured").innerHTML = [DESIGNS[1], DESIGNS[2], DESIGNS[0]].map(card).join("");
}

if (page === "estimate") {
  const f = $("calc"), start = clean(Object.fromEntries(params));
  f.innerHTML = `${choices("layout", "1. Layout", LAYOUTS, start.layout)}${choices("size", "2. Size", SIZES, start.size)}${choices("board", "3. Cabinet material", BOARDS, start.board)}${choices("finish", "4. Shutter finish", FINISHES, start.finish)}${choices("counter", "5. Counter top", COUNTERS, start.counter)}
<fieldset class="extras"><legend>6. Extras</legend><label><input type="checkbox" data-x="tall"${start.tall === "1" ? " checked" : ""}> Tall unit for oven and pantry</label><label><input type="checkbox" data-x="fit"${start.fit === "1" ? " checked" : ""}> Drawer and corner fittings</label></fieldset>`;
  const state = () => { const o = Object.fromEntries([...new FormData(f)]); f.querySelectorAll("[data-x]").forEach(x => o[x.dataset.x] = x.checked ? "1" : "0"); return clean(o); };
  const draw = () => {
    const c = state(), p = price(c);
    $("range").textContent = range(p);
    $("mini").textContent = range(p);
    $("picked").textContent = summary(c);
    $("lines").innerHTML = p.lines.map(l => `<tr><td>${esc(l.label)}<small>${esc(l.detail)}</small></td><td>${money(l.amount)}</td></tr>`).join("") + `<tr class="sum"><td>Design and site supervision, ${Math.round(RATES.designFee * 100)}%</td><td>${money(p.fee)}</td></tr>`;
    history.replaceState(null, "", `?${query(c)}`);
  };
  f.addEventListener("change", draw); f.addEventListener("submit", e => e.preventDefault()); draw();
  Kit.form($("send"), { kind: "estimate", title: "Estimate request saved", text: "A designer will call to fix a site measurement.", again: "Send another", extra: () => { const c = state(); return { Kitchen: summary(c), "Tall unit": c.tall === "1" ? "Yes" : "No", Fittings: c.fit === "1" ? "Yes" : "No", Estimate: range(price(c)) }; } });
}

if (page === "designs") {
  const f = $("filters");
  const all = list => [{ id: "", label: "All" }, ...list.map(x => ({ id: x.id, label: x.label }))];
  const pick = (k, list) => list.some(x => x.id === params.get(k)) ? params.get(k) : "";
  f.innerHTML = `${choices("layout", "Layout", all(LAYOUTS), pick("layout", LAYOUTS))}${choices("finish", "Finish", all(FINISHES), pick("finish", FINISHES))}<div class="two-f"><label class="field">Search<input type="search" name="q" placeholder="Area, colour or word"></label>${select("sort", "Sort by", [{ id: "", label: "Studio order" }, { id: "low", label: "Price, low to high" }, { id: "high", label: "Price, high to low" }], params.get("sort") || "")}</div>`;
  f.elements.q.value = params.get("q") || "";
  const draw = () => {
    const s = Object.fromEntries([...new FormData(f)]), q = s.q.trim().toLowerCase();
    let list = DESIGNS.filter(d => (!s.layout || d.layout === s.layout) && (!s.finish || d.finish === s.finish) && (!q || `${d.title} ${d.area} ${d.text}`.toLowerCase().includes(q)));
    if (s.sort) list = list.slice().sort((a, b) => (price(a).low - price(b).low) * (s.sort === "low" ? 1 : -1));
    $("count").textContent = `${list.length} ${list.length === 1 ? "design" : "designs"}`;
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    const keep = Object.entries(s).filter(([, v]) => v);
    history.replaceState(null, "", keep.length ? `?${query(keep)}` : location.pathname);
  };
  f.addEventListener("input", draw); f.addEventListener("change", draw); f.addEventListener("submit", e => e.preventDefault());
  $("clear").onclick = () => { ["layout", "finish"].forEach(n => f.querySelector(`[name="${n}"][value=""]`).checked = true); f.elements.q.value = ""; f.elements.sort.value = ""; draw(); };
  draw();
}

if (page === "design") {
  const d = DESIGNS.find(x => x.id === params.get("id"));
  if (!d) $("main").innerHTML = `<section class="wrap head"><h1>Design not found</h1><p>The link may be old.</p><p><a class="btn" href="designs.html">See all kitchen designs</a></p></section>`;
  else {
    document.title = `${d.title} | Adupu Kitchens`;
    const similar = DESIGNS.filter(x => x.id !== d.id).sort((a, b) => (b.layout === d.layout) - (a.layout === d.layout) || (b.finish === d.finish) - (a.finish === d.finish)).slice(0, 3);
    $("main").innerHTML = `<div class="wrap"><p class="crumb"><a href="designs.html">Kitchen designs</a> / ${d.title}</p>
<div class="detail"><div><img class="shot" src="../_interior/img/${d.img}.jpg" alt="${esc(d.title)}" style="object-position:${d.pos}"><h1>${d.title}</h1><p class="lead">${d.text}</p>
<dl class="specs"><div><dt>Layout</dt><dd>${by(LAYOUTS, d.layout).label}</dd></div><div><dt>Size</dt><dd>${by(SIZES, d.size).note}</dd></div><div><dt>Cabinet material</dt><dd>${by(BOARDS, d.board).label}</dd></div><div><dt>Sample area</dt><dd>${d.area}</dd></div></dl></div>
<aside class="panel"><h2>Price for this design</h2><form id="swap">${select("finish", "Try another finish", FINISHES, d.finish)}${select("counter", "Counter top", COUNTERS, d.counter)}</form><p class="result" aria-live="polite"><span>Estimated price</span><b id="d-range"></b></p><table><tbody id="d-lines"></tbody></table><a class="btn wide" id="d-go" href="estimate.html">Change size or material</a><a class="btn line wide" href="book.html?design=${d.id}">Book free consultation</a></aside></div>
<h2>Similar kitchens</h2><div class="cards">${similar.map(card).join("")}</div></div>`;
    const f = $("swap");
    const draw = () => {
      const c = clean({ ...d, ...Object.fromEntries([...new FormData(f)]) }), p = price(c);
      $("d-range").textContent = range(p);
      $("d-lines").innerHTML = p.lines.map(l => `<tr><td>${esc(l.label)}</td><td>${money(l.amount)}</td></tr>`).join("") + `<tr class="sum"><td>Design and supervision</td><td>${money(p.fee)}</td></tr>`;
      $("d-go").href = `estimate.html?${query(c)}`;
    };
    f.addEventListener("change", draw); f.addEventListener("submit", e => e.preventDefault()); draw();
  }
}

if (page === "materials") {
  const table = (id, list, rows, key) => { $(id).innerHTML = `<thead><tr><th scope="col"><span class="sr">Feature</span></th>${list.map(x => `<th scope="col">${x.label}</th>`).join("")}</tr></thead><tbody>${rows.map(([k, label]) => `<tr><th scope="row">${label}</th>${list.map(x => `<td>${x[k]}</td>`).join("")}</tr>`).join("")}<tr><th scope="row">Sample kitchen price</th>${list.map(x => `<td><b>${money(price({ ...DEFAULTS, [key]: x.id }).total)}</b></td>`).join("")}</tr></tbody>`; };
  table("t-board", BOARDS, [["about", "What it is"], ["water", "Water"], ["best", "Use it for"], ["care", "Care"]], "board");
  table("t-finish", FINISHES, [["about", "What it is"], ["look", "Look"], ["marks", "Marks"], ["care", "Care"]], "finish");
  table("t-counter", COUNTERS.slice(0, 2), [["about", "What it is"], ["heat", "Hot vessels"], ["stain", "Stains"]], "counter");
  const f = $("versus");
  const side = (p, title, dflt) => `<div class="side"><h3>${title}</h3>${select(`${p}board`, "Cabinet material", BOARDS, params.get(`${p}board`) || dflt.board)}${select(`${p}finish`, "Shutter finish", FINISHES, params.get(`${p}finish`) || dflt.finish)}${select(`${p}counter`, "Counter top", COUNTERS, params.get(`${p}counter`) || dflt.counter)}<p class="result"><span>Estimated price</span><b id="${p}range"></b></p></div>`;
  f.innerHTML = side("a", "Option A", DEFAULTS) + side("b", "Option B", { board: "bwp", finish: "acr", counter: "qz" });
  const draw = () => {
    const s = Object.fromEntries([...new FormData(f)]);
    const [a, b] = ["a", "b"].map(p => price(clean({ board: s[`${p}board`], finish: s[`${p}finish`], counter: s[`${p}counter`] })));
    $("arange").textContent = range(a); $("brange").textContent = range(b);
    const diff = b.total - a.total;
    $("diff").textContent = diff ? `Option B costs about ${money(Math.abs(diff))} ${diff > 0 ? "more" : "less"} than Option A.` : "Both options cost the same.";
    history.replaceState(null, "", `?${query(s)}`);
  };
  f.addEventListener("change", draw); f.addEventListener("submit", e => e.preventDefault()); draw();
}

if (page === "book") {
  const SLOTS = ["10:00", "11:30", "14:00", "16:00", "17:30"];
  const form = $("book"), days = workDays(12);
  const from = DESIGNS.find(x => x.id === params.get("design"));
  if (from) { $("from").hidden = false; $("from").innerHTML = `<img src="../_interior/img/${from.img}.jpg" alt=""><span>You are asking about<b>${from.title}</b></span>`; }
  $("who").insertAdjacentHTML("beforeend", `<div>${DESIGNERS.map((d, i) => `<label class="pick"><input type="radio" name="Designer" value="${esc(d.name)}"${i ? "" : " checked"}><span><img src="../_interior/img/${d.img}.jpg" alt="" class="p-${d.id}"><b>${esc(d.name)}</b></span></label>`).join("")}</div>`);
  const val = n => (form.querySelector(`[name="${n}"]:checked`) || {}).value || "";
  const free = (who, date, time) => !Kit.list("consultation").some(r => r.status !== "Cancelled" && r.data.Designer === who && r.data.Date === date && r.data.Time === time);
  const draw = () => {
    const who = val("Designer"), open = d => SLOTS.some(t => free(who, d, t));
    const was = val("Date"), wasTime = val("Time"), date = was && open(was) ? was : days.find(open);
    $("days").innerHTML = days.map(d => { const x = new Date(d + "T00:00"); return `<label><input type="radio" name="Date" value="${d}" required${d === date ? " checked" : ""}${open(d) ? "" : " disabled"}><span><small>${x.toLocaleDateString("en-IN", { weekday: "short" })}</small><b>${x.getDate()} ${x.toLocaleDateString("en-IN", { month: "short" })}</b></span></label>`; }).join("");
    $("times").innerHTML = SLOTS.map(t => { const ok = date && free(who, date, t); return `<label><input type="radio" name="Time" value="${t}" required${ok ? "" : " disabled"}${ok && t === wasTime ? " checked" : ""}><span><b>${t}</b>${ok ? "" : "<small>Taken</small>"}</span></label>`; }).join("");
  };
  form.addEventListener("change", e => { const n = e.target.name; if (n === "Designer" || n === "Date") { const v = e.target.value; draw(); [...form.querySelectorAll(`[name="${n}"]`)].find(x => x.value === v)?.focus(); } });
  form.addEventListener("submit", e => {
    $("warn").textContent = "";
    if (!free(val("Designer"), val("Date"), val("Time"))) { e.preventDefault(); e.stopImmediatePropagation(); $("warn").textContent = "That time was just taken. Please pick another."; draw(); }
  });
  Kit.form(form, { kind: "consultation", title: "Consultation requested", text: "We will call to confirm the time. There is no charge for the first consultation.", again: "Book another", extra: () => from ? { Design: from.title } : {} });
  form.addEventListener("reset", () => setTimeout(draw));
  addEventListener("storage", draw);
  draw();
}
})();
