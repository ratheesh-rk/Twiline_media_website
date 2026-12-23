/* Ponkalasam Jewellers: sample heritage gold showroom. */
(() => {
const J = window.Jewel, K = window.Kit, esc = K.esc, inr = J.inr;
const BRAND = "Ponkalasam Jewellers";
const BRANCHES = [
  { id: "thrissur", city: "Thrissur", area: "Round South, Thrissur district", pins: "68", hours: "10 am to 8 pm, all days", note: "Bridal lounge and old gold counter" },
  { id: "coimbatore", city: "Coimbatore", area: "Cross Cut Road, Coimbatore district", pins: "64", hours: "10 am to 8:30 pm, all days", note: "Diamond testing desk and parking" },
  { id: "bangalore", city: "Bangalore", area: "Jayanagar 4th Block, Bangalore Urban district", pins: "560", hours: "10:30 am to 8 pm, closed Tuesday", note: "Diamond testing desk and private viewing room" }
];
J.init({ id: "jewellery-heritage", name: BRAND, seed: [
  { kind: "diamond test", data: { Name: "Sample: Rahul K.", Phone: "00000 00000", Showroom: "Bangalore", Date: K.isoDay(3), Time: "12:00 noon", "Pieces to test": "2", "Piece type": "Ring" } },
  { kind: "visit", status: "Confirmed", data: { Name: "Sample: Meera N.", Phone: "00000 00000", Showroom: "Thrissur", Date: K.isoDay(1), Time: "2:30 pm", Occasion: "Wedding" } }
] });

const page = document.body.dataset.page, main = document.getElementById("main");
const q = new URLSearchParams(location.search);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- icons ---------- */
const svg = (d, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${d}</svg>`;
const I = {
  all: '<path d="M5 5h9v9H5zM18 5h9v9h-9zM5 18h9v9H5zM18 18h9v9h-9z"/>',
  necklaces: '<path d="M5 5c0 11 5 17 11 17S27 16 27 5"/><path d="M16 22l-3 4 3 3 3-3z"/>',
  earrings: '<circle cx="16" cy="6" r="2.5"/><path d="M16 9v4M8 23c0-6 3.5-10 8-10s8 4 8 10z"/><path d="M11 26v2M16 26v3M21 26v2"/>',
  rings: '<circle cx="16" cy="20" r="8.5"/><path d="M12 7l4-4 4 4-4 5z"/>',
  bangles: '<ellipse cx="16" cy="12" rx="11" ry="6"/><path d="M5 12v7c0 3.3 4.9 6 11 6s11-2.700 11-6v-7"/>',
  coins: '<circle cx="16" cy="16" r="11.5"/><circle cx="16" cy="16" r="7"/><path d="M16 12v8"/>',
  diamond: '<path d="M9 6h14l5 7-12 14L4 13zM4 13h24M12 13l4 14 4-14-4-7z"/>',
  wedding: '<circle cx="12" cy="19" r="8"/><circle cx="21" cy="19" r="8"/><path d="M13 6l3 3 3-3"/>',
  test: '<circle cx="14" cy="14" r="9"/><path d="M21 21l7 7M10 13l4-4 4 4-4 6z"/>',
  store: '<path d="M5 13v14h22V13M3 13l3-8h20l3 8zM13 27v-8h6v8"/>',
  heart: '<path d="M16 27S4 20 4 12a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15z"/>',
  bag: '<path d="M7 11h18l-1.500 17h-15zM11.500 11V9a4.500 4.500 0 0 1 9 0v2"/>',
  search: '<circle cx="14" cy="14" r="9"/><path d="M21 21l7 7"/>'
};
const lamp = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3c4 5 4 8 0 11-4-3-4-6 0-11zM8 20h24c0 8-5 12-12 12S8 28 8 20zM14 37h12M20 32v5"/></svg>';

/* ---------- chrome ---------- */
const NAV = [
  ["All jewellery", "shop.html", "all"], ["Necklaces", "shop.html?cat=necklaces", "necklaces"], ["Earrings", "shop.html?cat=earrings", "earrings"],
  ["Rings", "shop.html?cat=rings", "rings"], ["Bangles", "shop.html?cat=bangles", "bangles"], ["Gold coins", "shop.html?cat=coins", "coins"],
  ["Diamonds", "shop.html?type=diamond", "diamond"], ["Wedding", "shop.html?occasion=Wedding", "wedding"],
  ["Diamond test", "diamonds.html", "test"], ["Showrooms", "showrooms.html", "store"]
];
const here = location.pathname.split("/").pop() || "index.html";
const navOn = href => { const [f, s] = href.split("?"); return here === f && (s || "") === location.search.slice(1); };
document.body.insertAdjacentHTML("afterbegin", `
<a class="skip" href="#main">Skip to content</a>
<div class="strip"><div class="wrap"><p>Sample gold rate today: 22K ${inr(J.RATE["22K"])} a gram. All rates, prices and offers on this demo are samples.</p><a href="bag.html#track">Track order</a></div></div>
<header class="head">
  <div class="wrap head-row">
    <a class="brand" href="index.html">${lamp}<span><b>Ponkalasam</b><small>Jewellers</small></span></a>
    <form class="search" action="shop.html" role="search"><label class="sr" for="hq">Search jewellery</label><input id="hq" name="q" type="search" placeholder="Search haram, jimikki, ring" value="${esc(q.get("q") || "")}"><button aria-label="Search">${svg(I.search)}</button></form>
    <div class="tools">
      <a class="tool" href="showrooms.html#visit">${svg(I.store)}<span>Book a visit</span></a>
      <a class="tool" href="shop.html?saved=1">${svg(I.heart)}<span>Wishlist</span><em data-wn></em></a>
      <a class="tool" href="bag.html">${svg(I.bag)}<span>Bag</span><em data-bn></em></a>
    </div>
  </div>
  <nav class="cats" aria-label="Categories"><ul class="wrap">${NAV.map(([t, h, i]) => `<li><a href="${h}"${navOn(h) ? ' aria-current="page"' : ""}>${svg(I[i])}<span>${t}</span></a></li>`).join("")}</ul></nav>
</header>`);
main.insertAdjacentHTML("afterend", `
<footer class="foot">
  <div class="wrap foot-grid">
    <div><a class="brand" href="index.html">${lamp}<span><b>Ponkalasam</b><small>Jewellers</small></span></a><p>A sample showroom website. The business, addresses and prices are made up for this demo.</p></div>
    <div><h2>Shop</h2><a href="shop.html?cat=necklaces">Necklaces</a><a href="shop.html?cat=earrings">Earrings</a><a href="shop.html?cat=rings">Rings</a><a href="shop.html?cat=bangles">Bangles</a><a href="shop.html?cat=coins">Gold coins</a></div>
    <div><h2>Services</h2><a href="diamonds.html">Free diamond test</a><a href="showrooms.html">Find a showroom</a><a href="showrooms.html#visit">Book a visit</a><a href="bag.html#track">Track an order</a><a href="owner.html">Owner view (demo)</a></div>
    <div><h2>Contact</h2><p>Round South, Thrissur district<br>Phone 00000 00000<br>10 am to 8 pm, all days</p><a class="btn btn-gold" href="${esc(K.waUrl("Hello " + BRAND + ", I have a question."))}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
  </div>
  <p class="wrap legal">BIS hallmark details go here. Sample prices include a sample 3% GST.</p>
</footer>
<div class="toast" role="status" aria-live="polite"></div>`);

const counts = () => {
  const b = J.bag.count(), w = J.wish.list().length;
  $$("[data-bn]").forEach(e => { e.textContent = b; e.hidden = !b; });
  $$("[data-wn]").forEach(e => { e.textContent = w; e.hidden = !w; });
  $$("[data-wish]").forEach(e => { const on = J.wish.has(e.dataset.wish); e.setAttribute("aria-pressed", on); });
};
addEventListener("jewel:change", counts);
addEventListener("storage", () => dispatchEvent(new CustomEvent("jewel:change")));
let toastT;
const toast = html => { const t = $(".toast"); t.innerHTML = html; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 4000); };
document.addEventListener("click", e => {
  const w = e.target.closest("[data-wish]");
  if (w) { const on = J.wish.toggle(w.dataset.wish); toast(on ? 'Saved. <a href="shop.html?saved=1">View wishlist</a>' : "Removed from wishlist."); }
});

/* ---------- shared pieces ---------- */
const meta = p => `${p.purity === "24K coin" ? "24K" : p.purity} gold, ${p.grams} g${p.tags.includes("diamond") ? ", diamonds" : ""}`;
const card = p => `<article class="card">
  <button type="button" class="heart" data-wish="${p.id}" aria-pressed="${J.wish.has(p.id)}" aria-label="Wishlist ${esc(p.name)}">${svg(I.heart)}</button>
  <a href="product.html?id=${p.id}"><span class="ph"><img src="${J.IMG(p.img)}" alt="${esc(p.cat === "coins" ? p.name + " (illustration photo)" : p.name)}" loading="lazy"></span><h3>${esc(p.name)}</h3><p class="price">${inr(p.price)}</p><p class="meta">${meta(p)}</p></a></article>`;
const heading = (t, sub, level = 2) => `<div class="sec-head"><h${level}>${t}</h${level}><i aria-hidden="true"></i>${sub ? `<p>${sub}</p>` : ""}</div>`;
const BUDGETS = [["b1", "Under ₹50,000", 0, 50000], ["b2", "₹50,000 to ₹1 lakh", 50000, 100000], ["b3", "₹1 lakh to ₹2.5 lakh", 100000, 250000], ["b4", "Above ₹2.5 lakh", 250000, Infinity]];
const phoneField = `<label>Mobile number<input name="Phone" data-label="Phone" required inputmode="numeric" autocomplete="tel-national" pattern="[0-9]{10}" maxlength="10" title="10 digit mobile number"></label>`;
const nameField = `<label>Your name<input name="Name" required maxlength="60" autocomplete="name" pattern=".*\\S.*"></label>`;
const options = (list, sel) => list.map(v => `<option${v === sel ? " selected" : ""}>${esc(v)}</option>`).join("");
const slotFields = () => `<label>Date<input type="date" name="Date" required min="${K.isoDay(1)}" max="${K.isoDay(60)}"></label><label>Time<select name="Time" required><option value="">Choose a time</option>${options(J.SLOTS)}</select></label>`;
const branchSelect = sel => `<label>Showroom<select name="Showroom" required><option value="">Choose a showroom</option>${options(BRANCHES.map(b => b.city), sel)}</select></label>`;
/* Stops a booking on a day the branch is shut (Bangalore, Tuesday). */
const closedDayCheck = form => {
  const check = () => { const d = form.elements.Date, b = form.elements.Showroom; d.setCustomValidity(b.value === "Bangalore" && d.value && new Date(d.value + "T12:00").getDay() === 2 ? "The Bangalore showroom is closed on Tuesdays." : ""); };
  form.addEventListener("change", check);
};

const views = {};

/* ---------- home ---------- */
views.home = () => {
  const tile = (href, img, title, sub, pos = "50% 50%") => `<a class="tile" href="${href}"><img src="${J.IMG(img)}" alt="" style="object-position:${pos}" loading="lazy"><span><b>${title}</b><small>${sub}</small></span></a>`;
  main.innerHTML = `
  <section class="hero">
    <div class="hero-copy"><p class="kicker">Thrissur, Coimbatore, Bangalore</p><h1>Wedding gold, weighed and priced in front of you</h1><p>See the gold weight, making charge, stone value and tax for every piece before you visit.</p><p class="row"><a class="btn" href="shop.html?occasion=Wedding">Shop wedding jewellery</a><a class="btn btn-line" href="showrooms.html#visit">Book a showroom visit</a></p></div>
    <img src="${J.IMG("earring14")}" alt="Bride in a red silk saree wearing gold jewellery">
  </section>
  <section class="wrap sec">${heading("Shop by category", "Gold and diamond pieces for weddings, festivals and every day.")}
    <div class="tiles four">${tile("shop.html?cat=necklaces", "necklace01", "Necklaces", "Haram, choker, chain")}${tile("shop.html?cat=earrings", "earring02", "Earrings", "Jimikki, hoops, drops")}${tile("shop.html?cat=rings", "ring10", "Rings", "Solitaire and bands")}${tile("shop.html?cat=bangles", "bangle00", "Bangles", "Vala, kada, bracelet")}</div>
  </section>
  <section class="band"><div class="wrap sec">${heading("Collections by style")}
    <div class="tiles mosaic">${tile("shop.html?style=Temple", "necklace00", "Temple", "Kemp stones and Lakshmi motifs")}${tile("shop.html?style=Kerala", "necklace02", "Kerala", "Elakkathali, mango, vala")}${tile("shop.html?style=Antique", "necklace11", "Antique", "Dull gold finish")}${tile("shop.html?style=Contemporary", "necklace12", "Contemporary", "Stones and clean lines")}${tile("shop.html?style=Daily", "necklace14", "Daily wear", "Light pieces")}</div>
  </div></section>
  <section class="wrap sec">${heading("Shop by budget", "Sample prices, including making charge and GST.")}
    <ul class="budgets">${BUDGETS.map(([id, label, lo, hi]) => { const n = J.fine.filter(p => p.price >= lo && p.price < hi).length; return `<li><a href="shop.html?budget=${id}"><b>${label}</b><span>${n} pieces</span></a></li>`; }).join("")}</ul>
  </section>
  <section class="wrap sec">${heading("Often chosen for weddings")}
    <div class="grid">${J.fine.filter(p => p.tags.includes("bridal")).slice(0, 4).map(card).join("")}</div>
    <p class="center"><a class="btn btn-line" href="shop.html?occasion=Wedding">See all wedding pieces</a></p>
  </section>
  <section class="coins"><div class="wrap coins-in">
    <img src="${J.IMG("necklace08")}" alt="Small round gold piece on a black background, standing in for a gold coin photo" loading="lazy">
    <div><h2>Gold coins</h2><p>24K coins for gifting and saving. Priced by weight with a 3% making charge and GST.</p>
    <ul>${J.fine.filter(p => p.cat === "coins").map(p => `<li><a href="product.html?id=${p.id}"><span>${p.grams} gram coin</span><b>${inr(p.price)}</b></a></li>`).join("")}</ul></div>
  </div></section>
  <section class="wrap sec"><div class="split">
    <img src="${J.IMG("bride03")}" alt="Bride in a maroon outfit with a choker, earrings and maang tikka" style="object-position:50% 18%" loading="lazy">
    <div><h2>Planning a wedding set?</h2><i aria-hidden="true"></i><p>Bring the saree colour and your budget. We lay out haram, choker, bangles and jimikki together so you can see the full set and its total weight.</p><a class="btn" href="showrooms.html?occasion=Wedding#visit">Book a bridal appointment</a></div>
  </div></section>
  <section class="test-band"><div class="wrap split flip">
    <img src="${J.IMG("ring08")}" alt="Close view of a diamond ring" loading="lazy">
    <div><h2>Test your diamonds, free</h2><i aria-hidden="true"></i><p>Bring a diamond piece bought from any shop. We check it on a tester while you watch.</p><a class="btn btn-gold" href="diamonds.html">Book a free check</a></div>
  </div></section>
  <section class="wrap sec">${heading("Our showrooms", "Three sample branches.")}
    <ul class="branch-row">${BRANCHES.map(b => `<li><h3>${b.city}</h3><p>${b.area}<br>${b.hours}</p><a class="link" href="showrooms.html?city=${b.id}#visit">Book a visit</a></li>`).join("")}</ul>
  </section>`;
};

/* ---------- shop ---------- */
views.shop = () => {
  const F = {
    cat: ["Category", [["necklaces", "Necklaces"], ["earrings", "Earrings"], ["rings", "Rings"], ["bangles", "Bangles"], ["coins", "Gold coins"]]],
    style: ["Style", [...new Set(J.fine.map(p => p.style))].map(v => [v, v === "Coin" ? "Coins" : v])],
    occasion: ["Occasion", [...new Set(J.fine.map(p => p.occasion))].map(v => [v, v])],
    budget: ["Budget", BUDGETS.map(b => [b[0], b[1]])],
    type: ["Material", [["diamond", "With diamonds"], ["gold", "Without diamonds"]]]
  };
  const SORTS = [["popular", "Featured"], ["low", "Price: low to high"], ["high", "Price: high to low"], ["light", "Weight: light first"], ["new", "New first"]];
  const state = () => {
    const p = new URLSearchParams(location.search), s = {};
    Object.keys(F).forEach(k => { s[k] = F[k][1].some(o => o[0] === p.get(k)) ? p.get(k) : ""; });
    s.sort = SORTS.some(o => o[0] === p.get("sort")) ? p.get("sort") : "popular";
    s.q = (p.get("q") || "").trim().slice(0, 60); s.saved = p.get("saved") === "1";
    return s;
  };
  main.innerHTML = `<div class="wrap sec">
    <p class="crumb"><a href="index.html">Home</a> / Shop</p>
    <div class="sec-head"><h1 id="title"></h1><i aria-hidden="true"></i></div>
    <form id="filters" class="filters">
      <button type="button" class="btn btn-line ftoggle" aria-expanded="false" aria-controls="fbody">Filters and sort</button>
      <div id="fbody" class="fbody">
        <label>Search<input type="search" name="q" maxlength="60"></label>
        ${Object.entries(F).map(([k, [label, opts]]) => `<label>${label}<select name="${k}"><option value="">All</option>${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`).join("")}
        <label>Sort by<select name="sort">${SORTS.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>
      </div>
    </form>
    <div class="count-row"><p id="count" role="status"></p><button type="button" class="link" id="clear">Clear filters</button></div>
    <div id="results"></div>
  </div>`;
  const form = $("#filters");
  const draw = () => {
    const s = state();
    Object.keys(F).concat("sort", "q").forEach(k => { if (document.activeElement !== form.elements[k]) form.elements[k].value = s[k]; });
    let list = J.fine.filter(p => {
      const b = BUDGETS.find(x => x[0] === s.budget);
      const text = `${p.name} ${p.cat} ${p.style} ${p.occasion} ${p.purity} ${p.tags.join(" ")}`.toLowerCase();
      return (!s.saved || J.wish.has(p.id)) && (!s.cat || p.cat === s.cat) && (!s.style || p.style === s.style) && (!s.occasion || p.occasion === s.occasion)
        && (!b || (p.price >= b[2] && p.price < b[3])) && (!s.type || p.tags.includes("diamond") === (s.type === "diamond"))
        && s.q.toLowerCase().split(/\s+/).every(w => text.includes(w));
    });
    const rank = p => p.tags.includes("best") ? 0 : p.tags.includes("new") ? 1 : 2;
    list.sort({ popular: (a, b) => rank(a) - rank(b), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, light: (a, b) => a.grams - b.grams, new: (a, b) => b.tags.includes("new") - a.tags.includes("new") }[s.sort]);
    const name = s.saved ? "Your wishlist" : s.cat ? F.cat[1].find(o => o[0] === s.cat)[1] : s.style ? `${s.style} collection` : s.type === "diamond" ? "Diamond jewellery" : s.occasion ? `${s.occasion} jewellery` : "All jewellery";
    $("#title").textContent = name;
    $("#count").textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}${s.q ? ` for "${s.q}"` : ""}`;
    $("#clear").hidden = !(s.q || s.saved || Object.keys(F).some(k => s[k]));
    $("#results").innerHTML = list.length ? `<div class="grid">${list.map(card).join("")}</div>`
      : `<div class="empty"><h2>${s.saved && !J.wish.list().length ? "Your wishlist is empty" : "No pieces match"}</h2><p>${s.saved && !J.wish.list().length ? "Tap the heart on any piece to save it here." : "Try a wider budget or remove a filter."}</p><a class="btn" href="shop.html">See all jewellery</a></div>`;
  };
  const update = () => {
    const p = new URLSearchParams();
    if (state().saved) p.set("saved", "1");
    Object.keys(F).concat("sort", "q").forEach(k => { const v = form.elements[k].value; if (v && !(k === "sort" && v === "popular")) p.set(k, v); });
    history.replaceState(null, "", "shop.html" + (p.size ? "?" + p : ""));
    $$(".cats a").forEach(a => navOn(a.getAttribute("href")) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    draw();
  };
  form.addEventListener("input", update);
  form.addEventListener("submit", e => { e.preventDefault(); update(); });
  $("#clear").onclick = () => { history.replaceState(null, "", "shop.html"); document.activeElement.blur(); draw(); };
  $(".ftoggle").onclick = e => { const open = form.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", open); };
  addEventListener("jewel:change", () => { if (state().saved) draw(); });
  draw();
};

/* ---------- product ---------- */
views.product = () => {
  const p = J.fine.find(x => x.id === q.get("id"));
  if (!p) { main.innerHTML = `<div class="wrap sec empty"><h1>Piece not found</h1><p>The link may be old or mistyped.</p><a class="btn" href="shop.html">Back to all jewellery</a></div>`; return; }
  document.title = `${p.name} | Ponkalasam`;
  const b = J.breakup(p), sizes = J.sizes(p.cat), coin = p.cat === "coins";
  const rows = [[`Gold value (${p.grams} g at ${inr(J.RATE[p.purity])})`, b.gold], [`Making charge (${p.making}%)`, b.making], ["Stone value", b.stone], ["GST (3%)", b.gst]];
  const near = J.fine.filter(x => x.id !== p.id && x.cat === p.cat);
  const related = [...near.filter(x => x.style === p.style), ...near.filter(x => x.style !== p.style), ...J.fine.filter(x => x.cat !== p.cat && x.style === p.style)].slice(0, 4);
  main.innerHTML = `<div class="wrap sec">
    <p class="crumb"><a href="index.html">Home</a> / <a href="shop.html?cat=${p.cat}">${coin ? "Gold coins" : p.cat[0].toUpperCase() + p.cat.slice(1)}</a> / ${esc(p.name)}</p>
    <div class="pdp">
      <figure class="stage"><button type="button" id="zoom" aria-pressed="false" aria-label="Zoom photo"><img src="${J.IMG(p.img)}" alt="${esc(p.name)}"></button><figcaption>${coin ? "Illustration photo, not the actual coin. " : ""}Tap the photo to zoom.</figcaption></figure>
      <div class="info">
        <h1>${esc(p.name)}</h1>
        <p class="meta">${meta(p)} · ${p.style} · Code ${p.id.toUpperCase()}</p>
        <p class="big">${inr(p.price)} <small>sample price, GST included</small></p>
        ${sizes.length ? `<fieldset class="sizes"><legend>${p.cat === "rings" ? "Ring size" : "Bangle size"}</legend>${sizes.map(s => `<label><input type="radio" name="size" value="${s}"><span>${s}</span></label>`).join("")}<p class="err" id="sizeErr" role="alert" hidden>Choose a size first.</p><p class="hint">Not sure? We measure it free at the showroom.</p></fieldset>` : ""}
        <div class="row"><button type="button" class="btn" id="add">Add to bag</button><button type="button" class="btn btn-line wishbtn" data-wish="${p.id}" aria-pressed="${J.wish.has(p.id)}">${svg(I.heart)} Wishlist</button></div>
        <form id="pinf" class="pinf" novalidate><label for="pin">Check delivery to your PIN code</label><div><input id="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code"><button class="btn btn-line">Check</button></div><p id="pinOut" role="status"></p></form>
        <p class="row"><a class="link" href="showrooms.html?piece=${p.id}#visit">See it at a showroom</a><a class="link" href="${esc(K.waUrl(`Hello ${BRAND}, is ${p.name} (${p.id.toUpperCase()}) available?`))}" target="_blank" rel="noopener">Ask on WhatsApp</a></p>
        <details open><summary>Price breakup</summary><table>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${inr(v)}</td></tr>`).join("")}<tr class="tot"><th scope="row">Total</th><td>${inr(b.total)}</td></tr></table></details>
        <details><summary>Details</summary><p>Purity: ${p.purity === "24K coin" ? "24K" : p.purity}. Gross weight: ${p.grams} g. Style: ${p.style}. Suited for: ${p.occasion.toLowerCase()}. Final weight and price are confirmed at billing.</p><p>BIS hallmark details go here.</p></details>
      </div>
    </div>
    <section class="sec">${heading("You may also like")}<div class="grid">${related.map(card).join("")}</div></section>
  </div>`;
  $("#zoom").onclick = e => { const btn = e.currentTarget, on = btn.getAttribute("aria-pressed") !== "true"; btn.setAttribute("aria-pressed", on); };
  $("#zoom").onpointermove = e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.firstElementChild.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
  $("#add").onclick = () => {
    const picked = $("input[name=size]:checked");
    if (sizes.length && !picked) { $("#sizeErr").hidden = false; $("input[name=size]").focus(); return; }
    J.bag.add(p.id, picked ? picked.value : "");
    toast('Added to bag. <a href="bag.html">View bag</a>');
  };
  $$("input[name=size]").forEach(r => r.onchange = () => { $("#sizeErr").hidden = true; });
  $("#pinf").onsubmit = e => { e.preventDefault(); const r = J.pin($("#pin").value.trim()), o = $("#pinOut"); o.textContent = r.text; o.className = r.ok ? "ok" : "err"; };
};

/* ---------- bag, checkout, tracking ---------- */
views.bag = () => {
  main.innerHTML = `<div class="wrap sec">
    <div class="sec-head"><h1>Your bag</h1><i aria-hidden="true"></i></div>
    <div id="empty" class="empty" hidden><p>Your bag is empty.</p><a class="btn" href="shop.html">Browse jewellery</a></div>
    <div id="full" class="bag"><div id="lines"></div>
      <div><form id="checkout" class="panel form">
        <h2>Checkout</h2><p class="hint">This demo takes no payment. The showroom calls you to confirm.</p>
        ${nameField}${phoneField}
        <fieldset class="choice"><legend>How will you get it?</legend><label><input type="radio" name="how" value="Delivery" checked> Home delivery</label><label><input type="radio" name="how" value="Collect"> Collect at showroom</label></fieldset>
        <div id="dl" class="form"><label>Address<textarea name="Address" rows="3" maxlength="200" required></textarea></label></div>
        <label id="cl" hidden>Showroom<select name="Showroom">${options(BRANCHES.map(b => b.city))}</select></label>
        <label>PIN code<input name="PIN" inputmode="numeric" maxlength="6" required pattern="[1-9][0-9]{5}" title="6 digit PIN code" autocomplete="postal-code"></label>
        <p id="pinMsg" class="err" role="alert"></p>
        <button class="btn">Place sample order</button>
      </form></div>
    </div>
    <section id="track" class="panel track"><h2>Track an order</h2>
      <form id="trackf" class="form inline"><label>Order reference<input name="ref" required placeholder="O1001" maxlength="12"></label><label>Mobile number<input name="phone" required inputmode="numeric" maxlength="11"></label><button class="btn btn-line">Track</button></form>
      <div id="trackOut" role="status"></div></section>
  </div>`;
  const form = $("#checkout"); let ordered = false;
  const draw = () => {
    const lines = J.bag.lines(), t = J.bag.totals();
    $("#empty").hidden = ordered || !!lines.length;
    $("#full").hidden = !ordered && !lines.length;
    $("#full").classList.toggle("done", ordered);
    $("#lines").hidden = ordered;
    $("#lines").innerHTML = lines.map((l, i) => `<div class="line"><a href="product.html?id=${l.p.id}"><img src="${J.IMG(l.p.img)}" alt="${esc(l.p.name)}"></a>
      <div><h3><a href="product.html?id=${l.p.id}">${esc(l.p.name)}</a></h3><p class="meta">${meta(l.p)}${l.size ? `, size ${esc(l.size)}` : ""}</p><p class="price">${inr(l.p.price * l.qty)}</p>
      <div class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="One less ${esc(l.p.name)}"${l.qty < 2 ? " disabled" : ""}>-</button><span>${l.qty}</span><button type="button" data-i="${i}" data-d="1" aria-label="One more ${esc(l.p.name)}"${l.qty > 8 ? " disabled" : ""}>+</button><button type="button" class="link" data-i="${i}" data-d="0">Remove</button></div></div></div>`).join("")
      + `<p class="total"><span>Total (sample, GST included)</span><b>${inr(t.total)}</b></p>`;
  };
  $("#lines").addEventListener("click", e => {
    const b = e.target.closest("[data-i]"); if (!b) return;
    const l = J.bag.lines()[+b.dataset.i], d = +b.dataset.d;
    J.bag.set(l.id, l.size, d ? l.qty + d : 0);
    const again = $(`[data-i="${b.dataset.i}"][data-d="${d}"]:not(:disabled)`); again?.focus();
  });
  const delivering = () => form.elements.how.value === "Delivery";
  form.addEventListener("change", () => { $("#dl").hidden = !delivering(); form.elements.Address.required = delivering(); $("#cl").hidden = delivering(); $("#pinMsg").textContent = ""; });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = form.elements, pin = f.PIN.value.trim(), check = J.pin(pin);
    if (delivering() && !check.ok) { $("#pinMsg").textContent = check.text; f.PIN.focus(); return; }
    ordered = true;
    const record = J.placeOrder({ Name: f.Name.value.trim(), Phone: f.Phone.value, "Delivery or collect": f.how.value, ...(delivering() ? { Address: f.Address.value.trim() } : { Showroom: f.Showroom.value }), PIN: pin });
    if (!record) { ordered = false; draw(); return; }
    const box = K.confirm(form, record, { title: "Order placed", text: "Note the reference to track this order. No payment was taken.", again: "Continue shopping" });
    box.querySelector("button").onclick = () => { location.href = "shop.html"; };
  });
  $("#trackf").onsubmit = e => {
    e.preventDefault();
    const f = e.target.elements, r = J.track(f.ref.value, f.phone.value);
    $("#trackOut").innerHTML = r ? `<p class="ok">Order ${esc(r.ref)}: <b>${esc(r.status)}</b></p><p>${esc(r.data.Items)}<br>Total ${esc(r.data["Sample total"])}</p>` : `<p class="err">No order found for that reference and number.</p>`;
  };
  addEventListener("jewel:change", draw);
  draw();
  if (location.hash === "#track") $("#track").scrollIntoView();
};

/* ---------- diamond test ---------- */
views.diamonds = () => {
  main.innerHTML = `<section class="hero small">
    <div class="hero-copy"><h1>Test your diamonds, free</h1><p>Bring any diamond jewellery, bought here or elsewhere. We check it on a tester while you watch. No purchase needed.</p><p class="row"><a class="btn" href="#book">Book a free check</a></p></div>
    <img src="${J.IMG("ring01")}" alt="Pear shaped diamond ring with a halo"></section>
  <div class="wrap sec">${heading("What happens at the counter")}
    <ol class="steps"><li><b>Clean</b><p>We clean the piece so dirt does not affect the reading.</p></li><li><b>Test</b><p>Each large stone is touched with a diamond tester in front of you.</p></li><li><b>Look</b><p>You see the stones and setting under magnification and hear what we find.</p></li></ol>
    <p class="note">A counter check is not a laboratory certificate. It does not grade cut, colour or clarity, and we do not value pieces from other shops.</p>
    <section id="book" class="panel narrow"><h2>Book your slot</h2><p class="hint">About 20 minutes. Carry the bill if you have it.</p>
      <form id="testf" class="form two">${nameField}${phoneField}${branchSelect()}
        <label>Piece type<select name="Piece type">${options(["Ring", "Earrings", "Necklace or pendant", "Bangle or bracelet", "Mixed"])}</select></label>
        <label>Number of pieces<select name="Pieces to test">${options(["1", "2", "3", "4", "5"])}</select></label>
        ${slotFields()}
        <button class="btn wide">Book free check</button></form></section></div>`;
  const f = $("#testf"); closedDayCheck(f);
  K.form(f, { kind: "diamond test", title: "Check booked (sample)", text: "We will confirm the slot by phone or WhatsApp." });
};

/* ---------- showrooms and visit ---------- */
views.showrooms = () => {
  const piece = J.fine.find(x => x.id === q.get("piece"));
  const branch = BRANCHES.find(b => b.id === q.get("city"));
  const occasions = ["Wedding", "Festival", "Gift", "Daily wear", "Old gold exchange"];
  main.innerHTML = `<div class="wrap sec">
    <div class="sec-head"><h1>Find a showroom</h1><i aria-hidden="true"></i><p>Enter your city or PIN code.</p></div>
    <form id="find" class="finder" role="search"><label class="sr" for="fq">City or PIN code</label><input id="fq" type="search" placeholder="City or PIN, for example 680001"><button class="btn">Find</button></form>
    <p id="findMsg" role="status" class="center"></p>
    <ul class="branches">${BRANCHES.map(b => `<li data-id="${b.id}"><h2>${b.city}</h2><p>${b.area}</p><p>${b.hours}<br>Phone 00000 00000</p><p class="meta">${b.note}</p><p class="row"><button type="button" class="btn btn-line" data-pick="${b.city}">Book a visit</button><a class="link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(b.area)}" target="_blank" rel="noopener">Open area in Maps</a></p></li>`).join("")}</ul>
    <section id="visit" class="panel narrow"><h2>Book a showroom visit</h2><p class="hint">We keep the pieces ready before you arrive.</p>
      <form id="visitf" class="form two">${nameField}${phoneField}${branchSelect(branch?.city)}
        <label>Occasion<select name="Occasion">${options(occasions, q.get("occasion"))}</select></label>
        ${slotFields()}
        <label class="wide">Anything you want to see<textarea name="Note" rows="3" maxlength="300">${piece ? esc(`${piece.name} (${piece.id.toUpperCase()})`) : ""}</textarea></label>
        <button class="btn wide">Request visit</button></form></section></div>`;
  const form = $("#visitf"); closedDayCheck(form);
  K.form(form, { kind: "visit", title: "Visit requested (sample)" });
  $("#find").onsubmit = e => {
    e.preventDefault();
    const v = $("#fq").value.trim().toLowerCase(), isPin = /^\d+$/.test(v);
    const hits = BRANCHES.filter(b => !v || (isPin ? v.startsWith(b.pins) : `${b.city} ${b.area} ${b.id === "bangalore" ? "bengaluru" : ""}`.toLowerCase().includes(v)));
    $$(".branches li").forEach(li => { li.hidden = hits.length > 0 && !hits.some(b => b.id === li.dataset.id); });
    $("#findMsg").textContent = !v ? "" : hits.length ? `${hits.length} showroom${hits.length > 1 ? "s" : ""} found.` : "No sample showroom matches that. All three are listed below.";
  };
  $("#fq").addEventListener("input", e => { if (!e.target.value) $("#find").requestSubmit(); });
  $$("[data-pick]").forEach(b => b.onclick = () => {
    $(".kit-done button")?.click();
    form.elements.Showroom.value = b.dataset.pick; form.dispatchEvent(new Event("change"));
    $("#visit").scrollIntoView(); form.elements.Name.focus({ preventScroll: true });
  });
  if (location.hash === "#visit") $("#visit").scrollIntoView();
};

/* ---------- owner ---------- */
views.owner = () => {
  main.innerHTML = `<div id="own"></div>`;
  K.owner($("#own"), { title: "Showroom owner view", summary: list => [["Orders", "order"], ["Visits", "visit"], ["Diamond tests", "diamond test"]].map(([t, k]) => `<div><b>${list.filter(r => r.kind === k).length}</b><span>${t}</span></div>`).join("") });
};

views[page]();
counts();
})();
