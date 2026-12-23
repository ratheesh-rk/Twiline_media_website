/* Ponmani Silks: a demo saree shop. Catalogue comes from ../_silk/data.js; prices, offers and delivery rules are samples. */
(() => {
const { esc, inr } = Kit;
const STATUSES = ["New", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled"];
Kit.init({ id: "ponmani-silks", name: "Ponmani Silks", whatsapp: "910000000000", statuses: STATUSES });
Kit.seed([
  { kind: "order", status: "New", data: { Name: "Sample: Meena", Phone: "00000 00000", Items: "Sindoor red soft silk x 1", Total: "₹11,200", Delivery: "Home delivery", PIN: "641012", Payment: "UPI link after confirmation" } },
  { kind: "order", status: "Shipped", data: { Name: "Sample: Lakshmi", Phone: "00000 00000", Items: "Garden print organza x 2", Total: "₹12,800", Delivery: "Home delivery", PIN: "682016", Payment: "Cash on delivery" } },
  { kind: "order", status: "Confirmed", data: { Name: "Sample: Anitha", Phone: "00000 00000", Items: "Navy organza with fine border x 1", Total: "₹5,600", Delivery: "Collect at the shop", Payment: "Pay at the shop" } }
]);

/* Three catalogue entries reuse another entry's photograph, so they are left out of this shop. */
const SKIP = ["plum-gold-model", "vermilion-temple", "ink-banarasi"];
const NOTES = {
  "ivory-bridal": "Ivory body with a gold zari border, worn with a red blouse. A muhurtham saree with plenty of contrast.",
  "bottle-green": "Deep green with a woven border. Light enough to wear through a full day of functions.",
  "rust-tussar": "Rust body with a wide beige pallu. Tussar has a dry, textured feel.",
  "teal-print": "Printed silk cotton in ivory and teal, for gifting and daytime visits.",
  "navy-organza": "Sheer navy with a fine border, for evening receptions."
};
const NEW = ["rust-tussar", "bottle-green", "navy-organza", "teal-print", "ivory-bridal", "garden-organza"];
/* Crop position for each photograph, so faces stay in frame. */
const POS = { s00: "50% 30%", s01: "60% 50%", s02: "50% 20%", s03: "50% 20%", s05: "50% 50%", s06: "50% 40%", s07: "50% 25%", s08: "50% 20%", s09: "40% 50%", s10: "50% 60%", s11: "46% 30%", s12: "50% 30%", s13: "50% 15%", saree01: "50% 20%", saree06: "50% 30%", saree07: "55% 15%", saree12: "50% 35%", saree14: "50% 25%" };
const ITEMS = SAREES.filter(s => !SKIP.includes(s.id)).map((s, i) => ({ ...s, note: NOTES[s.id] || s.note, isNew: NEW.includes(s.id), order: i }));
const byId = id => ITEMS.find(s => s.id === id);
const FABRICS = [...new Set(ITEMS.map(s => s.fabric))];
const COLOURS = [...new Set(ITEMS.map(s => s.colour))];
const SWATCH = { Pink: "#c2286a", Red: "#b3121f", Gold: "#c9a043", Purple: "#6b2a6e", Green: "#2f7a4f", Blue: "#23408e", Orange: "#c4611c" };
const PRICES = [["u5", "Under ₹5,000", 0, 4999], ["5-10", "₹5,000 to ₹9,999", 5000, 9999], ["10-15", "₹10,000 to ₹14,999", 10000, 14999], ["15up", "₹15,000 and above", 15000, Infinity]];
const SORTS = [["new", "New arrivals first"], ["low", "Price: low to high"], ["high", "Price: high to low"], ["name", "Name: A to Z"]];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const img = name => `../_silk/img/${name}.jpg`;
const pos = name => `style="object-position:${POS[name] || "50% 30%"}"`;
const params = () => new URLSearchParams(location.search);

/* ---------- wishlist and bag ---------- */
let mem = {};
const load = (k, d) => { if (k in mem) return mem[k]; try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); delete mem[k]; } catch { mem[k] = v; } };
const wish = () => { const v = load("ponmani_wish", []); return Array.isArray(v) ? v.filter(byId) : []; };
const bag = () => { const v = load("ponmani_bag", []); return Array.isArray(v) ? v.filter(l => l && byId(l.id) && l.qty >= 1 && l.qty <= 3) : []; };
const count = () => bag().reduce((n, l) => n + l.qty, 0);
const subtotal = () => bag().reduce((n, l) => n + byId(l.id).price * l.qty, 0);
function setQty(id, qty) {
  const list = bag().filter(l => l.id !== id);
  const at = bag().findIndex(l => l.id === id);
  if (qty > 0) list.splice(at < 0 ? list.length : at, 0, { id, qty: Math.min(3, qty) });
  store("ponmani_bag", list); badges();
}
function addToBag(id) {
  const have = bag().find(l => l.id === id)?.qty || 0;
  if (have >= 3) return toast("You can order up to 3 of one saree online. Call us for more.");
  setQty(id, have + 1); toast(`${byId(id).name} added to your bag.`, true);
}
let timer;
function toast(text, toBag) {
  const t = $("#toast");
  t.innerHTML = `<span>${esc(text)}</span>${toBag && document.body.dataset.page !== "bag" ? ` <a href="bag.html">View bag</a>` : ""}`;
  t.classList.add("on");
  clearTimeout(timer); timer = setTimeout(() => { t.classList.remove("on"); t.innerHTML = ""; }, 4000);
}
function badges() {
  const w = wish().length, b = count();
  $$("[data-wcount]").forEach(e => e.textContent = w);
  $$("[data-bcount]").forEach(e => e.textContent = b);
}

/* ---------- delivery sample rules ---------- */
function delivery(pin, total) {
  if (!/^[1-9]\d{5}$/.test(pin)) return { ok: false, text: "Enter a 6 digit PIN code." };
  if (pin.startsWith("744") || pin === "682555") return { ok: false, text: `We do not deliver to ${pin} under the current sample rules. Call us to arrange it.` };
  const two = +pin.slice(0, 2);
  let zone, days, cod = true, south = true;
  if (pin.startsWith("641")) { zone = "Coimbatore"; days = "1 to 2"; }
  else if (two >= 60 && two <= 66) { zone = "Tamil Nadu and Puducherry"; days = "2 to 4"; }
  else if (two >= 67 && two <= 69) { zone = "Kerala"; days = "3 to 5"; }
  else if (two >= 56 && two <= 59) { zone = "Karnataka"; days = "3 to 5"; }
  else { zone = "rest of India"; days = "5 to 8"; cod = false; south = false; }
  const fee = south ? (total >= 5000 ? 0 : 100) : 150;
  const codOk = cod && total <= 15000;
  return { ok: true, fee, cod: codOk, text: `Delivers to ${pin} (${zone}) in ${days} working days. ${fee ? `Delivery ${inr(fee)}.` : "Free delivery."} ${codOk ? "Cash on delivery available." : "Prepaid only."}` };
}

/* ---------- shared pieces ---------- */
const icon = p => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const HEART = icon('<path d="M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11z"/>');
const BAG = icon('<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>');
const shopLink = (k, v) => `shop.html?${k}=${encodeURIComponent(v)}`;
const heartBtn = s => { const on = wish().includes(s.id); return `<button type="button" class="heart" data-wish="${esc(s.id)}" aria-pressed="${on}" aria-label="Save ${esc(s.name)} to wishlist">${HEART}</button>`; };
const card = s => `<article class="card">
<div class="pic"><a href="saree.html?id=${esc(s.id)}" tabindex="-1" aria-hidden="true"><img src="${img(s.photos[0])}" alt="" loading="lazy" ${pos(s.photos[0])}></a>${s.isNew ? `<span class="tag">New</span>` : ""}${heartBtn(s)}</div>
<p class="fab">${esc(s.fabric)}</p><h3><a href="saree.html?id=${esc(s.id)}">${esc(s.name)}</a></h3><p class="price">${inr(s.price)}</p>
<button type="button" class="add" data-add="${esc(s.id)}">Add to bag</button></article>`;
const crumbs = (...c) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${c.map(([t, h]) => h ? `<a href="${esc(h)}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`).join("")}</nav>`;
const empty = (title, text, href, label) => `<div class="empty"><h2>${esc(title)}</h2><p>${esc(text)}</p><a class="btn" href="${href}">${esc(label)}</a></div>`;

function chrome() {
  const page = document.body.dataset.page, q = params().get("q") || "";
  $("#head").innerHTML = `
<div class="offer"><div class="wrap"><p>Sample offer: free delivery in South India on orders of ₹5,000 and above</p><a href="track.html">Track order</a></div></div>
<div class="bar wrap">
  <button type="button" class="menu" aria-expanded="false" aria-controls="cats">${icon('<path d="M4 7h16M4 12h16M4 17h16"/>')}<span class="sr">Menu</span></button>
  <a class="logo" href="index.html"><b>Ponmani</b><span>Silks, Coimbatore</span></a>
  <form class="search" action="shop.html" role="search"><label class="sr" for="q">Search sarees</label><input id="q" name="q" type="search" placeholder="Search by name, fabric or colour" value="${esc(q)}"><button>Search</button></form>
  <a class="act" href="wishlist.html">${HEART}<span class="lbl">Wishlist</span><i data-wcount>0</i></a>
  <a class="act" href="bag.html">${BAG}<span class="lbl">Bag</span><i data-bcount>0</i></a>
</div>
<nav class="cats" id="cats" aria-label="Shop"><div class="wrap">
  <a href="shop.html">All sarees</a>${FABRICS.map(f => `<a href="${esc(shopLink("fabric", f))}">${esc(f)}</a>`).join("")}<a href="${shopLink("occasion", "Muhurtham")}">Wedding</a><a href="index.html#visit">Visit the shop</a><a class="only-m" href="track.html">Track order</a>
</div></nav>`;
  $(".menu").onclick = e => { const open = $("#cats").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", open); };
  $$("#cats a").forEach(a => a.addEventListener("click", () => { $("#cats").classList.remove("open"); $(".menu").setAttribute("aria-expanded", "false"); }));
  if (page !== "owner") $("#foot").innerHTML = `<div class="wrap cols">
<div><h2>Ponmani Silks</h2><p>Gandhipuram, Coimbatore<br>10 am to 9 pm, all days<br><a href="tel:+910000000000">00000 00000</a></p><p><a href="${esc(Kit.waUrl("Hello Ponmani Silks, I have a question about a saree."))}" target="_blank" rel="noopener">Chat on WhatsApp</a></p></div>
<div><h2>Shop</h2><ul>${FABRICS.map(f => `<li><a href="${esc(shopLink("fabric", f))}">${esc(f)}</a></li>`).join("")}</ul></div>
<div><h2>Your order</h2><ul><li><a href="bag.html">Bag and checkout</a></li><li><a href="wishlist.html">Wishlist</a></li><li><a href="track.html">Track an order</a></li><li><a href="owner.html">Shop owner view</a></li></ul></div>
<div><h2>Delivery</h2><p>Coimbatore 1 to 2 days, Tamil Nadu 2 to 4, Kerala and Karnataka 3 to 5. Enter your PIN on any saree to check.</p></div>
</div><p class="wrap small">Demo website. The shop, sarees, prices, offer, phone number and delivery rules are samples, and the photographs are stock photos.</p>`;
  document.body.insertAdjacentHTML("beforeend", `<div id="toast" class="toast" role="status"></div>`);
}

/* ---------- pages ---------- */
const pages = {};

pages.home = main => {
  const slides = [
    ["s11", "Silk cotton for the festival weeks", "Butta motifs and broad borders, from ₹4,800.", shopLink("fabric", "Silk cotton"), "Shop silk cotton", "46% 25%"],
    ["s01", "Reds and golds for the muhurtham", "Kanchipuram, soft silk and tissue for the wedding morning.", shopLink("occasion", "Muhurtham"), "Shop wedding sarees", "62% 40%"],
    ["w-family", "Sarees for the whole family", "Gifts for mothers, aunts and sisters at different budgets.", shopLink("occasion", "Family and gifting"), "Shop for family", "50% 25%"]
  ];
  const cats = [["Kanchipuram silk", "s03"], ["Soft silk", "saree06"], ["Banarasi silk", "s10"], ["Tissue silk", "s12"], ["Organza", "s08"], ["Silk cotton", "s13"], ["Tussar silk", "saree07"]];
  const newest = [...ITEMS].sort((a, b) => b.isNew - a.isNew || a.order - b.order);
  main.innerHTML = `
<section class="banner" aria-roledescription="carousel" aria-label="Featured">
${slides.map(([p, h, t, href, label, at], i) => `<div class="slide"${i ? " hidden" : ""}><img src="${img(p)}" alt="" style="object-position:${at}"><div class="wrap"><div class="say"><${i ? "h2" : "h1"}>${esc(h)}</${i ? "h2" : "h1"}><p>${esc(t)}</p><a class="btn light" href="${esc(href)}">${esc(label)}</a></div></div></div>`).join("")}
<div class="dots">${slides.map((s, i) => `<button type="button" data-slide="${i}" aria-label="Show slide ${i + 1}: ${esc(s[1])}" aria-pressed="${!i}"><span></span></button>`).join("")}</div>
</section>
<div class="wrap">
<section><h2 class="title">Shop by fabric</h2><ul class="circles">${cats.map(([f, p]) => `<li><a href="${esc(shopLink("fabric", f))}"><img src="${img(p)}" alt="" loading="lazy" ${pos(p)}><span>${esc(f)}</span></a></li>`).join("")}</ul></section>
<section><div class="head"><h2 class="title">New arrivals</h2><a href="shop.html">View all ${ITEMS.length}</a></div><div class="grid five">${newest.slice(0, 10).map(card).join("")}</div></section>
<section class="budget"><h2 class="title">Shop by budget</h2><div>${PRICES.map(([k, label]) => `<a href="${shopLink("price", k)}"><b>${esc(label)}</b><span>${ITEMS.filter(s => inBand(s, k)).length} sarees</span></a>`).join("")}</div></section>
<section class="pair">
<a href="${shopLink("occasion", "Reception")}"><img src="${img("s02")}" alt="Woman in a purple and gold silk saree" loading="lazy" style="object-position:50% 18%"><span><b>Reception</b>Brocade, tissue and organza</span></a>
<a href="${shopLink("occasion", "Engagement")}"><img src="${img("s00")}" alt="Woman in a rose gold silk saree by the sea" loading="lazy" style="object-position:50% 28%"><span><b>Engagement</b>Softer golds, greens and blues</span></a>
</section>
<section><div class="head"><h2 class="title">Wedding collection</h2><a href="${shopLink("occasion", "Muhurtham")}">View all</a></div><div class="grid five">${ITEMS.filter(s => s.occasions.includes("Muhurtham")).slice(0, 5).map(card).join("")}</div></section>
<section class="visit" id="visit"><img src="${img("w-puja")}" alt="A family in silk at a ceremony at home" loading="lazy"><div><h2 class="title">Visit the shop</h2><p>Ponmani Silks, Gandhipuram, Coimbatore. Open 10 am to 9 pm, all days.</p><p>Order online and collect at the counter, or ask us to keep your wishlist sarees ready before you come. Fall and edging can be arranged when you buy.</p><p class="row"><a class="btn" href="tel:+910000000000">Call 00000 00000</a><a class="btn ghost" href="${esc(Kit.waUrl("Hello Ponmani Silks, I plan to visit the shop."))}" target="_blank" rel="noopener">WhatsApp us</a></p></div></section>
</div>`;
  const show = n => { $$(".slide", main).forEach((s, i) => s.hidden = i !== n); $$("[data-slide]", main).forEach((b, i) => b.setAttribute("aria-pressed", i === n)); };
  $$("[data-slide]", main).forEach(b => b.onclick = () => show(+b.dataset.slide));
  if (location.hash === "#visit") $("#visit").scrollIntoView();
};

const inBand = (s, key) => { const p = PRICES.find(p => p[0] === key); return !!p && s.price >= p[2] && s.price <= p[3]; };

pages.shop = main => {
  const groups = [
    ["fabric", "Fabric", FABRICS.map(v => [v, v]), (s, v) => s.fabric === v],
    ["occasion", "Occasion", OCCASIONS.map(v => [v, v]), (s, v) => s.occasions.includes(v)],
    ["colour", "Colour", COLOURS.map(v => [v, v]), (s, v) => s.colour === v],
    ["price", "Price", PRICES.map(p => [p[0], p[1]]), inBand]
  ];
  const state = {}; let q = "", sort = "new";
  const read = () => {
    const p = params();
    groups.forEach(([k, , opts]) => state[k] = p.getAll(k).filter(v => opts.some(o => o[0] === v)));
    q = (p.get("q") || "").trim().slice(0, 60);
    sort = SORTS.some(s => s[0] === p.get("sort")) ? p.get("sort") : "new";
  };
  read();
  main.innerHTML = `<div class="wrap">${crumbs(["All sarees"])}
<div class="shophead"><h1 id="heading">Silk sarees</h1><p id="count" role="status"></p></div>
<div class="tools"><button type="button" class="btn ghost" id="ftoggle" aria-expanded="false" aria-controls="filters">Filters</button><label class="sort">Sort by <select id="sort">${SORTS.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join("")}</select></label></div>
<div class="chips" id="chips"></div>
<div class="shop"><aside id="filters" aria-label="Filters">${groups.map(([k, label, opts]) => `<fieldset><legend>${label}</legend>${opts.map(([v, t]) => `<label><input type="checkbox" name="${k}" value="${esc(v)}">${k === "colour" ? `<i class="sw" style="background:${SWATCH[v] || "#999"}"></i>` : ""}<span>${esc(t)}</span><small>${ITEMS.filter(s => groups.find(g => g[0] === k)[3](s, v)).length}</small></label>`).join("")}</fieldset>`).join("")}</aside>
<div><div class="grid four" id="results"></div></div></div></div>`;
  const draw = () => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let list = ITEMS.filter(s => groups.every(([k, , , test]) => !state[k].length || state[k].some(v => test(s, v))));
    list = list.filter(s => { const hay = [s.name, s.fabric, s.colour, ...s.occasions].join(" ").toLowerCase(); return words.every(w => hay.includes(w)); });
    list.sort({ new: (a, b) => b.isNew - a.isNew || a.order - b.order, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name) }[sort]);
    $$("#filters input").forEach(i => i.checked = state[i.name].includes(i.value));
    $("#sort").value = sort;
    $("#count").textContent = `${list.length} of ${ITEMS.length} sarees`;
    const chips = [...(q ? [["q", q, `Search: ${q}`]] : []), ...groups.flatMap(([k, , opts]) => state[k].map(v => [k, v, opts.find(o => o[0] === v)[1]]))];
    $("#chips").innerHTML = chips.length ? chips.map(([k, v, t]) => `<button type="button" data-k="${k}" data-v="${esc(v)}" aria-label="Remove ${esc(t)}">${esc(t)} <span aria-hidden="true">×</span></button>`).join("") + `<button type="button" class="clear" data-clear>Clear all</button>` : "";
    $("#ftoggle").textContent = chips.length ? `Filters (${chips.length})` : "Filters";
    $("#results").innerHTML = list.length ? list.map(card).join("") : `<div class="empty"><h2>No sarees match</h2><p>Try removing a filter or searching for a colour or fabric.</p><button type="button" class="btn" data-clear>Clear all</button></div>`;
  };
  const sync = () => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    groups.forEach(([k]) => state[k].forEach(v => p.append(k, v)));
    if (sort !== "new") p.set("sort", sort);
    history.replaceState(null, "", p.toString() ? `?${p}` : location.pathname);
    draw();
  };
  $("#filters").addEventListener("change", e => { const i = e.target; state[i.name] = i.checked ? [...state[i.name], i.value] : state[i.name].filter(v => v !== i.value); sync(); });
  $("#sort").onchange = e => { sort = e.target.value; sync(); };
  $("#ftoggle").onclick = e => { e.currentTarget.setAttribute("aria-expanded", $("#filters").classList.toggle("open")); };
  main.addEventListener("click", e => {
    const chip = e.target.closest("[data-k]");
    if (chip) { const { k, v } = chip.dataset; if (k === "q") { q = ""; $("#q").value = ""; } else state[k] = state[k].filter(x => x !== v); sync(); }
    if (e.target.closest("[data-clear]")) { q = ""; $("#q").value = ""; groups.forEach(([k]) => state[k] = []); sync(); }
  });
  $("#head .search").addEventListener("submit", e => { e.preventDefault(); q = $("#q").value.trim().slice(0, 60); sync(); });
  addEventListener("popstate", () => { read(); draw(); });
  draw();
};

pages.item = main => {
  const s = byId(params().get("id"));
  if (!s) { main.innerHTML = `<div class="wrap">${empty("Saree not found", "This saree is not in the catalogue.", "shop.html", "See all sarees")}</div>`; return; }
  document.title = `${s.name}, Ponmani Silks`;
  const views = s.photos.map((p, i) => [p, false, i ? "Second view" : "Full view"]).concat([[s.photos[0], true, "Close-up"]]);
  const same = ITEMS.filter(x => x.id !== s.id).sort((a, b) => (b.fabric === s.fabric) - (a.fabric === s.fabric) || Math.abs(a.price - s.price) - Math.abs(b.price - s.price)).slice(0, 5);
  main.innerHTML = `<div class="wrap">${crumbs(["All sarees", "shop.html"], [s.fabric, shopLink("fabric", s.fabric)], [s.name])}
<div class="item">
<div class="gallery"><div class="thumbs">${views.map(([p, zoom, label], i) => `<button type="button" data-view="${i}" aria-label="${label}" aria-pressed="${!i}"><img src="${img(p)}" alt="" class="${zoom ? "zoom" : ""}" ${pos(p)}></button>`).join("")}</div>
<figure><img id="big" src="${img(s.photos[0])}" alt="${esc(s.name)}" ${pos(s.photos[0])}></figure></div>
<div class="buy"><h1>${esc(s.name)}</h1><p class="price">${inr(s.price)} <small>inclusive of taxes (sample price)</small></p><p>${esc(s.note)}</p>
<div class="cta"><button type="button" class="btn" data-add="${esc(s.id)}">Add to bag</button><button type="button" class="btn ghost" id="buynow">Buy now</button>${heartBtn(s)}</div>
<form class="pin" novalidate><label for="pin">Check delivery to your PIN code</label><div><input id="pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="6 digit PIN"><button class="btn ghost">Check</button></div><p id="pinout" role="status"></p></form>
<table><caption class="sr">Details</caption><tbody>${[["Fabric", s.fabric], ["Colour", s.colour], ["Occasion", s.occasions.join(", ")], ["Blouse", s.blouse], ["Code", `PS-${1201 + s.order}`], ["Care", "Dry clean. Store folded in cotton cloth."]].map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
<p class="small">Colours can look a little different on your screen. <a href="${esc(Kit.waUrl(`Hello Ponmani Silks, please send more photos of "${s.name}".`))}" target="_blank" rel="noopener">Ask for daylight photos on WhatsApp</a></p>
</div></div>
<section><h2 class="title">You may also like</h2><div class="grid five">${same.map(card).join("")}</div></section></div>`;
  const big = $("#big");
  $$("[data-view]", main).forEach(b => b.onclick = () => {
    const [p, zoom] = views[+b.dataset.view];
    big.src = img(p); big.style.objectPosition = POS[p] || "50% 30%"; big.classList.toggle("zoom", zoom);
    $$("[data-view]", main).forEach(x => x.setAttribute("aria-pressed", x === b));
  });
  $("#buynow").onclick = () => { if (!bag().some(l => l.id === s.id)) setQty(s.id, 1); location.href = "bag.html#checkout"; };
  $(".pin").onsubmit = e => {
    e.preventDefault();
    const r = delivery($("#pin").value.trim(), s.price), out = $("#pinout");
    out.textContent = r.text; out.className = r.ok ? "ok" : "bad"; $("#pin").setAttribute("aria-invalid", !r.ok);
  };
};

pages.wishlist = main => {
  const draw = () => {
    const list = wish().map(byId);
    main.innerHTML = `<div class="wrap">${crumbs(["Wishlist"])}<div class="shophead"><h1>Wishlist</h1><p>${list.length} saved on this device</p></div>${list.length ? `<div class="grid five">${list.map(card).join("")}</div><p><a class="btn ghost" target="_blank" rel="noopener" href="${esc(Kit.waUrl(`Hello Ponmani Silks, please keep these ready:\n${list.map(s => `${s.name} (${inr(s.price)})`).join("\n")}`))}">Send this list on WhatsApp</a></p>` : empty("Nothing saved yet", "Tap the heart on a saree to keep it here.", "shop.html", "Browse sarees")}</div>`;
  };
  document.addEventListener("wishchange", draw);
  draw();
};

pages.bag = main => {
  if (!bag().length) { main.innerHTML = `<div class="wrap">${crumbs(["Bag"])}${empty("Your bag is empty", "Add a saree and it will show up here.", "shop.html", "Browse sarees")}</div>`; return; }
  const field = (name, label, attrs, cls = "") => `<p class="field ${cls}"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" ${attrs}><span class="err" id="e-${name}"></span></p>`;
  main.innerHTML = `<div class="wrap">${crumbs(["Bag"])}<div class="shophead"><h1>Your bag</h1></div>
<div class="checkout">
<div><ul class="lines" id="lines"></ul>
<form id="checkout" novalidate><h2>Order request</h2><p class="small">No payment is taken on this page. The shop confirms stock and colour by phone first.</p>
<fieldset class="how"><legend>How do you want it?</legend><label><input type="radio" name="how" value="Home delivery" checked> Home delivery</label><label><input type="radio" name="how" value="Collect at the shop"> Collect at the shop</label></fieldset>
<div class="fields">${field("name", "Name", 'autocomplete="name" maxlength="60"')}${field("phone", "Mobile number", 'type="tel" inputmode="numeric" autocomplete="tel" maxlength="16"')}
${field("address", "House and street", 'autocomplete="street-address" maxlength="160"', "wide home")}${field("city", "Town or city", 'autocomplete="address-level2" maxlength="60"', "home")}${field("pin", "PIN code", 'inputmode="numeric" autocomplete="postal-code" maxlength="6"', "home")}
<p class="field wide"><label for="f-pay">Payment</label><select id="f-pay" name="pay"></select></p>
<p class="field wide"><label for="f-note">Note for the shop (optional)</label><textarea id="f-note" name="note" rows="3" maxlength="300"></textarea></p></div>
<button class="btn big">Place order request</button></form></div>
<aside class="summary" aria-label="Order summary"><h2>Summary</h2><dl id="sum"></dl><p id="sumnote" role="status"></p></aside>
</div></div>`;
  const form = $("#checkout");
  const val = n => form.elements[n].value.trim();
  const home = () => val("how") === "Home delivery";
  const totals = () => {
    const sub = subtotal(), d = home() ? delivery(val("pin"), sub) : null;
    const fee = d?.ok ? d.fee : 0;
    const opts = home() ? ["UPI link after confirmation", ...(d?.ok && d.cod ? ["Cash on delivery"] : [])] : ["Pay at the shop", "UPI link after confirmation"];
    const pay = form.elements.pay, was = pay.value;
    pay.innerHTML = opts.map(o => `<option${o === was ? " selected" : ""}>${o}</option>`).join("");
    $("#sum").innerHTML = `<div><dt>Sarees (${count()})</dt><dd>${inr(sub)}</dd></div><div><dt>Delivery</dt><dd>${!home() ? "Collect" : d?.ok ? (fee ? inr(fee) : "Free") : "Enter PIN"}</dd></div><div class="total"><dt>Total</dt><dd>${inr(sub + fee)}</dd></div>`;
    $("#sumnote").textContent = home() ? (/^\d{6}$/.test(val("pin")) ? d.text : "Enter your PIN code to see delivery time and cash on delivery.") : "Collect from Gandhipuram, Coimbatore. We message you when it is ready.";
    return { total: sub + fee, d };
  };
  const lines = () => {
    $("#lines").innerHTML = bag().map(l => { const s = byId(l.id); return `<li><a href="saree.html?id=${esc(s.id)}"><img src="${img(s.photos[0])}" alt="${esc(s.name)}" ${pos(s.photos[0])}></a><div><h3><a href="saree.html?id=${esc(s.id)}">${esc(s.name)}</a></h3><p>${esc(s.fabric)}, ${inr(s.price)}</p>
<div class="qty"><button type="button" data-q="-1" data-id="${esc(s.id)}" aria-label="One less of ${esc(s.name)}"${l.qty <= 1 ? " disabled" : ""}>−</button><output aria-label="Quantity">${l.qty}</output><button type="button" data-q="1" data-id="${esc(s.id)}" aria-label="One more of ${esc(s.name)}"${l.qty >= 3 ? " disabled" : ""}>+</button><button type="button" class="link" data-q="0" data-id="${esc(s.id)}">Remove</button></div></div><b>${inr(s.price * l.qty)}</b></li>`; }).join("");
  };
  $("#lines").addEventListener("click", e => {
    const b = e.target.closest("[data-q]"); if (!b) return;
    const step = +b.dataset.q, l = bag().find(l => l.id === b.dataset.id);
    setQty(b.dataset.id, step && l ? l.qty + step : 0);
    if (!bag().length) return pages.bag(main);
    lines(); totals();
    $(`[data-id="${CSS.escape(b.dataset.id)}"][data-q="${step}"]:not(:disabled)`)?.focus();
  });
  const fail = (name, text) => { const el = form.elements[name]; $(`#e-${name}`).textContent = text; el.setAttribute("aria-invalid", !!text); if (text) el.setAttribute("aria-describedby", `e-${name}`); else el.removeAttribute("aria-describedby"); return !text; };
  form.addEventListener("input", e => { if (e.target.getAttribute("aria-invalid") === "true") fail(e.target.name, ""); totals(); });
  form.addEventListener("change", () => { $$(".home", form).forEach(p => p.hidden = !home()); totals(); });
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!bag().length) return pages.bag(main);
    const { total, d } = totals();
    const phone = val("phone").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    const checks = [fail("name", val("name").length >= 2 ? "" : "Enter your name."), fail("phone", phone.length === 10 ? "" : "Enter a 10 digit mobile number.")];
    if (home()) checks.push(fail("address", val("address").length >= 8 ? "" : "Enter your house and street."), fail("city", val("city").length >= 2 ? "" : "Enter your town or city."), fail("pin", d.ok ? "" : d.text));
    if (checks.includes(false)) { $('[aria-invalid="true"]', form).focus(); return; }
    const data = { Name: val("name"), Phone: phone, Items: bag().map(l => `${byId(l.id).name} x ${l.qty}`).join("; "), Total: inr(total), Delivery: val("how"), ...(home() ? { Address: val("address"), City: val("city"), PIN: val("pin") } : {}), Payment: val("pay"), Note: val("note") };
    const record = Kit.save("order", data);
    store("ponmani_bag", []); badges();
    $("#lines").hidden = true; $(".summary").hidden = true; $(".checkout").classList.add("done");
    const box = Kit.confirm(form, record, { title: "Order request sent", text: "Keep the reference number. We will call to confirm before anything is paid or packed.", again: "Keep shopping" });
    box.querySelector("button").onclick = () => location.href = "shop.html";
    box.querySelector(".kit-actions").insertAdjacentHTML("beforeend", `<a class="kit-btn kit-line" href="track.html?ref=${encodeURIComponent(record.ref)}">Track this order</a>`);
  });
  lines(); totals();
  if (location.hash === "#checkout") form.scrollIntoView();
};

pages.track = main => {
  const ref = (params().get("ref") || "").slice(0, 12);
  main.innerHTML = `<div class="wrap narrow">${crumbs(["Track order"])}<div class="shophead"><h1>Track an order</h1></div>
<p>Enter the reference from your confirmation and the mobile number used. To try a sample, use O1002 with 00000 00000.</p>
<form id="track" novalidate><p class="field"><label for="ref">Order reference</label><input id="ref" value="${esc(ref)}" maxlength="12" autocapitalize="characters"></p><p class="field"><label for="ph">Mobile number</label><input id="ph" type="tel" inputmode="numeric" maxlength="16"></p><button class="btn">Show status</button></form>
<div id="out" role="status"></div></div>`;
  $("#track").onsubmit = e => {
    e.preventDefault();
    const r = $("#ref").value.trim().toUpperCase(), ph = $("#ph").value.replace(/\D/g, "").slice(-10), out = $("#out");
    if (!r || ph.length !== 10) { out.innerHTML = `<p class="bad">Enter the reference and the 10 digit mobile number.</p>`; return; }
    history.replaceState(null, "", `?ref=${encodeURIComponent(r)}`);
    const o = Kit.list("order").find(o => o.ref === r && String(o.data.Phone).replace(/\D/g, "").slice(-10) === ph);
    if (!o) { out.innerHTML = `<div class="empty"><h2>No order found</h2><p>Check the reference and number. This demo only finds orders placed in this browser.</p></div>`; return; }
    const collect = o.data.Delivery === "Collect at the shop";
    const steps = [["New", "Request received"], ["Confirmed", "Confirmed by the shop"], ["Packed", "Packed"], ...(collect ? [] : [["Shipped", "Shipped"]]), ["Delivered", collect ? "Collected" : "Delivered"]];
    let at = steps.findIndex(s => s[0] === o.status);
    if (at < 0) at = steps.findIndex(s => s[0] === "Packed");
    out.innerHTML = `<div class="status"><h2>Order ${esc(o.ref)}</h2><p>${esc(o.data.Items)}<br>${esc(o.data.Total)}, ${esc(o.data.Delivery)}</p>${o.status === "Cancelled" ? `<p class="bad">This order was cancelled. Call 00000 00000 if that is unexpected.</p>` : `<ol>${steps.map(([, t], i) => `<li class="${i <= at ? "on" : ""}"${i === at ? ' aria-current="step"' : ""}>${t}</li>`).join("")}</ol>`}</div>`;
  };
};

pages.owner = main => {
  Kit.owner(main, { title: "Ponmani Silks orders" });
  $("#foot").innerHTML = `<p class="wrap small">Demo owner view. <a href="index.html">Back to the shop</a></p>`;
};

/* ---------- start ---------- */
chrome();
pages[document.body.dataset.page]($("#main"));
badges();
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]"), heart = e.target.closest("[data-wish]");
  if (add) addToBag(add.dataset.add);
  if (heart) {
    const id = heart.dataset.wish, list = wish(), on = !list.includes(id);
    store("ponmani_wish", on ? [...list, id] : list.filter(x => x !== id));
    $$(`[data-wish="${CSS.escape(id)}"]`).forEach(b => b.setAttribute("aria-pressed", on));
    badges(); toast(on ? "Saved to your wishlist." : "Removed from your wishlist.");
    document.dispatchEvent(new Event("wishchange"));
  }
});
addEventListener("storage", badges);
})();
