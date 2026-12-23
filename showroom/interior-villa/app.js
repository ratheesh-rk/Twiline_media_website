/* Ekanta: sample villa interior studio. Name, people, fees, rates and projects are made up. */
(() => {
const IMG = "../_interior/img/";
const $ = id => document.getElementById(id);
const esc = Kit.esc;
const PHONE = "00000 00000";

/* image name -> [alt text, is it a computer render] */
const PICS = {
  villa00: ["Living room with a marble television wall, fireplace and tall windows", 1],
  villa01: ["Double-height living room with a grand piano, long fireplace and library above", 0],
  villa02: ["Bedroom with glass walls looking over a lake and hills", 1],
  villa03: ["Open living and dining floor with a glass staircase", 0],
  villa04: ["Living room with stone panel, timber slats and arched light lines", 1],
  villa05: ["Drawing room with a tiered chandelier, curved sofa and lit shelves", 1],
  villa06: ["Panelled salon with a lantern chandelier and tufted sofas", 1],
  villa07: ["Long family room with low sofas and lit ceiling coves", 1],
  villa08: ["Salon with a chandelier, pale armchairs and a grand piano", 0],
  villa09: ["Family room seen through a wide arch, with a curved grey sofa", 0],
  villa10: ["Living room with a dark panelled wall and crystal chandelier", 1],
  villa11: ["Bathroom with a freestanding tub and stacked stone wall", 0],
  villa12: ["Bedroom with a tall padded headboard wall", 0],
  villa13: ["White living room with two yellow armchairs", 0],
  dining: ["Six-seat dining table beside a carved pooja unit", 0],
  bath: ["Bathroom with a long timber vanity, tub and glass shower", 0],
  wardrobe: ["Sliding wardrobe with a lit dresser and round mirror", 1],
  kitchen03: ["Timber kitchen with a long window over the counter", 0],
  kitchen05: ["Breakfast counter with a green stool beside a glass cabinet", 1],
  kitchen06: ["Kitchen with a grey marble island facing a garden", 1],
  kitchen07: ["Dark kitchen with a wave-shaped light over the counter", 1],
  kitchen10: ["Kitchen in walnut and black with a two-seat island", 1]
};
const SCOPES = ["Whole villa", "Living and dining", "Kitchen", "Bedrooms and baths"];
const REGIONS = ["Bangalore", "Kerala", "Tamil Nadu"];
const PROJECTS = [
  { id: "double-height", name: "The double-height house", scope: "Whole villa", region: "Bangalore", place: "Whitefield", area: 6200, months: 9, img: "villa01", more: ["kitchen03", "bath"],
    line: "A library gallery looks down on one tall living room.", brief: "Keep the height, and still make two places to sit: by the fire and by the piano.", materials: ["Honed grey stone", "Blackened steel", "Oak shelving", "Wool and leather"] },
  { id: "chandelier-room", name: "The chandelier room", scope: "Living and dining", region: "Tamil Nadu", place: "ECR, Chennai", area: 1800, months: 5, img: "villa05", more: ["villa10"],
    line: "Curved seating under one large light.", brief: "A formal room for guests that does not feel closed to the dining side.", materials: ["Veined marble", "Bronze mirror", "Walnut shelving", "Bouclé upholstery"] },
  { id: "panelled-salon", name: "The panelled salon", scope: "Living and dining", region: "Tamil Nadu", place: "Race Course, Coimbatore", area: 2100, months: 6, img: "villa06", more: ["villa08"],
    line: "Classical wall panels in soft grey.", brief: "A traditional room with mouldings, kept to two colours so it stays calm.", materials: ["Painted wall mouldings", "Antique brass lights", "Velvet", "Marble floor"] },
  { id: "arch-room", name: "The arched family room", scope: "Living and dining", region: "Kerala", place: "Thrissur", area: 1600, months: 5, img: "villa09", more: ["dining", "villa03"],
    line: "An arch marks where the family sits.", brief: "Separate the television room without a door, and keep the pooja unit by the table.", materials: ["Plaster arch", "Italian marble", "Carved screen", "Washable weaves"] },
  { id: "stone-slat", name: "Stone and slat house", scope: "Whole villa", region: "Kerala", place: "Kakkanad, Kochi", area: 4400, months: 8, img: "villa04", more: ["villa07", "villa13"],
    line: "Timber slats, one stone slab, low furniture.", brief: "A new shell for a family of five, with storage that stays out of sight.", materials: ["Timber slats", "Sintered stone", "Linen curtains", "Concealed lighting"] },
  { id: "walnut-kitchen", name: "Walnut and black kitchen", scope: "Kitchen", region: "Bangalore", place: "Sarjapur Road", area: 420, months: 3, img: "kitchen10", more: ["kitchen07", "kitchen05"],
    line: "A dark kitchen with a lit display wall.", brief: "A show kitchen that opens to the dining room, with a closed utility behind.", materials: ["BWP plywood carcass", "Walnut veneer", "Matte black shutters", "Dark quartz"] },
  { id: "lake-bedroom", name: "The lake bedroom", scope: "Bedrooms and baths", region: "Kerala", place: "Kumarakom", area: 950, months: 4, img: "villa02", more: ["wardrobe", "villa11"],
    line: "Nothing taller than the view.", brief: "A bedroom suite where the furniture stays low and the wardrobe sits behind.", materials: ["Oak floor", "Lime plaster", "Sliding wardrobe fronts", "Stone bath wall"] },
  { id: "glass-living", name: "The garden-wall living room", scope: "Whole villa", region: "Bangalore", place: "Devanahalli", area: 5200, months: 8, img: "villa00", more: ["villa12", "kitchen06"],
    line: "Marble on one side, trees on the other.", brief: "Put the fire and screen on one wall so the windows stay clear.", materials: ["Book-matched marble", "Textured wall finish", "Sheer drapery", "Hand-tufted rug"] }
];
const CITIES = ["Bangalore", "Chennai", "Coimbatore", "Kochi", "Thrissur", "Kottayam"];
const SLOTS = ["10:00", "12:30", "15:30"];
/* sample rates, rupees per sq ft of the area designed */
const RATE = { "Whole villa": [1800, 3500], "Living and dining": [2200, 4200], "Kitchen": null, "Bedrooms and baths": [1900, 3600] };
const SHARE = { "Whole villa": 1, "Living and dining": .3, "Bedrooms and baths": .4 };
const BUDGETS = ["Under ₹25 lakh", "₹25 to 50 lakh", "₹50 lakh to 1 crore", "Above ₹1 crore", "Not sure yet"];

Kit.init({ id: "ekanta", name: "Ekanta", whatsapp: "910000000000" });
Kit.seed([
  { kind: "visit", data: { City: "Kochi", Locality: "Kakkanad", Date: Kit.isoDay(2), Time: "10:00", Name: "Sample: Meera", Phone: PHONE }, status: "Confirmed" },
  { kind: "visit", data: { City: "Bangalore", Locality: "Whitefield", Date: Kit.isoDay(3), Time: "15:30", Name: "Sample: Arjun", Phone: PHONE } },
  { kind: "enquiry", data: { Home: "New villa", City: "Thrissur", "Area (sq ft)": "3800", Scope: "Whole villa", "Budget range": "₹50 lakh to 1 crore", Start: "3 to 6 months", Name: "Sample: Joseph", Phone: PHONE } }
]);

/* header and footer */
const page = document.body.dataset.page;
const NAV = [["projects.html", "Projects", ["projects", "project"]], ["process.html", "Process", ["process"]], ["enquiry.html", "Budget", ["enquiry"]], ["visit.html", "Site visit", ["visit"]]];
const link = ([href, label, pages]) => `<a href="${href}"${pages.includes(page) ? ' aria-current="page"' : ""}>${label}</a>`;
$("head").innerHTML = `<a class="brand" href="index.html">Ekanta<small>Villa interiors</small></a>
<button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${link(["index.html", "Home", ["index"]])}${NAV.map(link).join("")}</nav>`;
const head = $("head"), menu = head.querySelector(".menu");
const setMenu = open => { head.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
menu.onclick = () => setMenu(!head.classList.contains("open"));
addEventListener("keydown", e => { if (e.key === "Escape" && head.classList.contains("open")) { setMenu(false); menu.focus(); } });
const solid = () => head.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", solid, { passive: true }); solid();
$("foot").innerHTML = `<div><p class="foot-brand">Ekanta</p><p>Villa interior studio<br>Sadashivanagar, Bangalore</p></div>
<div><p>Monday to Saturday<br>10:00 to 18:30</p><p><a href="tel:+910000000000">${PHONE}</a><br><a href="${esc(Kit.waUrl("Hello Ekanta, I have a villa to design."))}" target="_blank" rel="noopener">WhatsApp</a></p></div>
<div><p>${NAV.map(link).join("<br>")}<br><a href="owner.html">Owner view</a></p></div>
<p class="legal">Demo website. The studio name, contacts, fees, rates and projects are samples. Images are stock photos and renders.</p>`;

const kind = k => PICS[k][1] ? "Stock render" : "Stock photo";
const img = (k, lazy = true) => `<img src="${IMG}${k}.jpg" alt="${esc(PICS[k][0])}"${lazy ? ' loading="lazy"' : ""}>`;
const plate = p => `<a class="plate" href="project.html?p=${p.id}">${img(p.img)}<span class="cap"><span class="name">${esc(p.name)}</span><span class="meta">${esc(p.scope)} · ${esc(p.place)} · ${p.area.toLocaleString("en-IN")} sq ft</span></span><span class="tag">Sample project · ${kind(p.img)}</span></a>`;
const byId = id => PROJECTS.find(p => p.id === id);
const params = new URLSearchParams(location.search);

if (page === "index") $("featured").innerHTML = ["double-height", "stone-slat", "walnut-kitchen"].map(id => plate(byId(id))).join("");

if (page === "projects") {
  const groups = [["scope", "f-scope", SCOPES, "All rooms"], ["region", "f-region", REGIONS, "All regions"]];
  const state = {};
  const read = () => { const q = new URLSearchParams(location.search); groups.forEach(([k, , list]) => state[k] = list.includes(q.get(k)) ? q.get(k) : ""); };
  const draw = () => {
    groups.forEach(([k, id, list, all]) => $(id).innerHTML = ["", ...list].map(v => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${state[k] === v}">${v || all}</button>`).join(""));
    const shown = PROJECTS.filter(p => (!state.scope || p.scope === state.scope) && (!state.region || p.region === state.region));
    $("list").innerHTML = shown.map(plate).join("");
    $("empty").hidden = shown.length > 0;
    $("count").textContent = `${shown.length} sample project${shown.length === 1 ? "" : "s"}`;
  };
  const push = () => {
    const q = new URLSearchParams(Object.entries(state).filter(([, v]) => v)).toString();
    history.replaceState(null, "", q ? `?${q}` : location.pathname);
    draw();
  };
  document.querySelector(".filters").addEventListener("click", e => {
    const b = e.target.closest("[data-k]"); if (!b) return;
    const { k, v } = b.dataset; state[k] = v; push();
    document.querySelector(`[data-k="${k}"][data-v="${v}"]`).focus();
  });
  $("clear").onclick = () => { state.scope = state.region = ""; push(); };
  addEventListener("popstate", () => { read(); draw(); });
  read(); draw();
}

if (page === "project") {
  const p = byId(params.get("p"));
  if (!p) $("project").innerHTML = `<div class="wrap title"><h1>Project not found</h1><p><a class="btn" href="projects.html">All projects</a></p></div>`;
  else {
    document.title = `${p.name} (sample) | Ekanta`;
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    $("project").innerHTML = `<section class="hero short">${img(p.img, false)}<div class="hero-copy"><h1>${esc(p.name)}</h1><p>${esc(p.line)}</p></div><span class="tag">Sample project · ${kind(p.img)}</span></section>
<div class="wrap"><p class="crumb"><a class="txt" href="projects.html">Back to all projects</a></p>
<dl class="facts">${[["Scope", p.scope], ["Place", p.place], ["Area", `${p.area.toLocaleString("en-IN")} sq ft`], ["Duration", `${p.months} months`]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
<div class="story"><h2>The brief</h2><div><p>${esc(p.brief)}</p><p class="note">A sample project written for this demo. The images are stock and do not show work by this studio.</p></div></div></div>
<div class="gallery">${p.more.map(k => `<figure>${img(k)}<figcaption>${esc(PICS[k][0])}. ${kind(k)}.</figcaption></figure>`).join("")}</div>
<div class="wrap story"><h2>Materials</h2><ul>${p.materials.map(m => `<li>${esc(m)}</li>`).join("")}</ul></div>
<div class="wrap actions pad"><a class="btn" href="enquiry.html?ref=${p.id}">Enquire about a home like this</a><a class="btn line" href="visit.html?ref=${p.id}">Book a site visit</a></div>
<a class="plate next" href="project.html?p=${next.id}">${img(next.img)}<span class="cap"><span class="meta">Next sample project</span><span class="name">${esc(next.name)}</span></span><span class="tag">${kind(next.img)}</span></a>`;
  }
}

if (page === "process") {
  /* [name, what you get, weeks for small/medium/large, weeks it overlaps the stage before] */
  const STAGES = [
    ["Site study", "Measurements, photos, a list of how you live.", [1, 2, 2], 0],
    ["Concept", "Layout, mood and a first budget.", [3, 4, 5], 0],
    ["Drawings", "Every wall, light and socket. Line-by-line price.", [4, 5, 7], 0],
    ["Material sign-off", "Samples of stone, timber and fabric, approved by you.", [2, 2, 3], 1],
    ["Site work", "Ceilings, electrical points, floors and paint base.", [7, 10, 13], 0],
    ["Joinery", "Made in the workshop while the site is prepared.", [8, 10, 12], 4],
    ["Fit and handover", "Fixing, loose furniture, styling and a snag list.", [3, 4, 6], 0]
  ];
  const now = new Date();
  const monthName = d => d.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  $("start").innerHTML = Array.from({ length: 12 }, (_, i) => { const d = new Date(now.getFullYear(), now.getMonth() + 1 + i, 1); const v = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; return `<option value="${v}">${monthName(d)}</option>`; }).join("");
  const form = $("plan");
  const want = params.get("size"); if (["s", "m", "l"].includes(want)) form.querySelector(`[value="${want}"]`).checked = true;
  if ([...$("start").options].some(o => o.value === params.get("start"))) $("start").value = params.get("start");
  const draw = () => {
    const size = form.elements.size.value, n = "sml".indexOf(size);
    let end = 0;
    const rows = STAGES.map(([name, text, w, lap]) => { const from = Math.max(0, end - lap), weeks = w[n]; end = Math.max(end, from + weeks); return { name, text, from, weeks }; });
    const [y, m] = $("start").value.split("-").map(Number);
    const done = new Date(y, m - 1, 1 + end * 7);
    $("total").innerHTML = `About <b>${end} weeks</b>. Handover around <b>${monthName(done)}</b>.`;
    $("stages").innerHTML = rows.map(r => `<li><div><h2>${r.name}</h2><p>${r.text}</p></div><p class="weeks">Week ${r.from + 1} to ${r.from + r.weeks}</p><div class="track" aria-hidden="true"><i style="left:${r.from / end * 100}%;width:${r.weeks / end * 100}%"></i></div></li>`).join("");
  };
  form.addEventListener("change", () => { history.replaceState(null, "", `?size=${form.elements.size.value}&start=${$("start").value}`); draw(); });
  form.addEventListener("submit", e => e.preventDefault());
  draw();
}

/* "like this project" note carried from a project page */
const ref = byId(params.get("ref"));
const refExtra = () => ref ? { "Similar to": `${ref.name} (sample)` } : {};
if (ref && $("ref-note")) { $("ref-note").hidden = false; $("ref-note").textContent = `About a home like ${ref.name} (sample).`; }
const cityOptions = CITIES.map(c => `<option>${c}</option>`).join("");
const radios = (name, list, checked) => list.map(v => `<label><input type="radio" name="${name}" value="${esc(v)}" required${v === checked ? " checked" : ""}><span>${esc(v)}</span></label>`).join("");

if (page === "enquiry") {
  const form = $("enquiry");
  form.elements.City.insertAdjacentHTML("beforeend", cityOptions);
  $("scopes").innerHTML = radios("Scope", SCOPES, ref ? ref.scope : "Whole villa");
  $("budgets").innerHTML = radios("Budget range", BUDGETS);
  const lakh = n => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} crore` : `₹${Math.round(n / 1e5)} lakh`;
  const guide = () => {
    const scope = form.elements.Scope.value, area = Number($("area").value);
    if (scope === "Kitchen") $("guide").textContent = "Sample guide for a villa kitchen: ₹8 lakh to ₹22 lakh.";
    else if ($("area").validity.valid && area) {
      const [lo, hi] = RATE[scope].map(r => r * area * SHARE[scope]);
      $("guide").textContent = `Sample guide for ${scope.toLowerCase()} in a ${area.toLocaleString("en-IN")} sq ft villa: ${lakh(lo)} to ${lakh(hi)}. Not a quote.`;
    } else $("guide").textContent = "Enter the area to see a sample cost guide.";
  };
  form.addEventListener("input", guide); form.addEventListener("change", guide);
  Kit.form(form, { kind: "enquiry", extra: refExtra, title: "Enquiry received", text: "We will call to talk through what the range can cover.", again: "Send another" });
  form.addEventListener("reset", () => setTimeout(guide));
  guide();
}

if (page === "visit") {
  const form = $("visit"), city = $("city");
  city.innerHTML = cityOptions;
  if (ref) city.value = ref.region === "Kerala" ? "Kochi" : ref.region === "Tamil Nadu" ? "Chennai" : "Bangalore";
  const days = [];
  for (let i = 1; days.length < 12; i++) if (new Date(Kit.isoDay(i) + "T00:00").getDay() !== 0) days.push(Kit.isoDay(i));
  const free = (c, d, t) => d >= Kit.isoDay(1) && !Kit.list("visit").some(r => r.status !== "Cancelled" && r.data.City === c && r.data.Date === d && r.data.Time === t);
  const value = n => (form.querySelector(`[name="${n}"]:checked`) || {}).value || "";
  const draw = () => {
    const c = city.value, was = value("Date"), wasTime = value("Time");
    const open = d => SLOTS.some(t => free(c, d, t));
    const date = was && open(was) ? was : days.find(open) || "";
    $("days").innerHTML = days.map(d => { const x = new Date(d + "T00:00"); return `<label><input type="radio" name="Date" value="${d}" required${d === date ? " checked" : ""}${open(d) ? "" : " disabled"}><span><small>${x.toLocaleDateString("en-IN", { weekday: "short" })}</small>${x.getDate()} ${x.toLocaleDateString("en-IN", { month: "short" })}</span></label>`; }).join("");
    $("times").innerHTML = SLOTS.map(t => { const ok = date && free(c, date, t); return `<label><input type="radio" name="Time" value="${t}" required${ok ? "" : " disabled"}${ok && t === wasTime ? " checked" : ""}><span>${t}${ok ? "" : " taken"}</span></label>`; }).join("");
  };
  form.addEventListener("change", e => {
    const { name, value: v } = e.target;
    if (name !== "City" && name !== "Date") return;
    $("warn").textContent = ""; draw();
    if (name === "Date") form.querySelector(`[name="Date"][value="${v}"]`).focus();
  });
  /* runs before the kit saves: stops a slot taken meanwhile in another tab */
  form.addEventListener("submit", e => {
    if (free(city.value, value("Date"), value("Time"))) { $("warn").textContent = ""; return; }
    e.preventDefault(); e.stopImmediatePropagation(); draw();
    $("warn").textContent = "That time was just taken. Please pick another.";
  });
  Kit.form(form, { kind: "visit", extra: refExtra, title: "Visit requested", text: "We will call to confirm the time and address.", again: "Book another" });
  form.addEventListener("reset", () => setTimeout(draw));
  addEventListener("storage", draw);
  draw();
}

if (page === "owner") Kit.owner($("owner"), { title: "Enquiries and site visits", summary: list => `<div><b>${list.filter(r => r.kind === "visit" && r.status !== "Cancelled" && r.data.Date >= Kit.isoDay(0)).length}</b><span>Upcoming visits</span></div>` });
})();
