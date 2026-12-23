/* Pulari Jewels: demo online store. Shared data and storage come from ../_jewel/store.js. */
(() => {
const BRAND = "Pulari Jewels";
const J = window.Jewel, { esc, inr } = Kit, IMG = J.IMG;
const PIECES = J.fine.filter(p => p.cat !== "coins");
const piece = id => PIECES.find(p => p.id === id);
const CATS = [["rings", "Rings", "ring10"], ["earrings", "Earrings", "earring00"], ["necklaces", "Necklaces and chains", "necklace04"], ["bangles", "Bangles and bracelets", "bangle04"]];
const catName = c => (CATS.find(x => x[0] === c) || [c, c])[1];
/* Keeps the subject inside square crops. */
const FOCUS = { necklace00: "24% 50%", necklace11: "28% 50%", necklace13: "42% 50%", necklace02: "50% 62%", bangle00: "60% 50%" };

J.init({
  id: "jewellery-online", name: BRAND,
  seed: [{ kind: "trial", data: { Name: "Sample: Meera K.", Phone: "00000 00000", PIN: "680001", Pieces: "Pear Halo Ring; Dome Jimikki", Date: Kit.isoDay(3), Time: "12:00 noon" } }]
});

/* ---------- try-at-home tray (max 3) ---------- */
const TRY_KEY = "jewellery-online_try";
let tryMem = [];
const tray = {
  ids() { try { const v = JSON.parse(localStorage.getItem(TRY_KEY)); return (Array.isArray(v) ? v : []).filter(piece).slice(0, 3); } catch { return tryMem; } },
  has: id => tray.ids().includes(id),
  put(L) { tryMem = L; try { localStorage.setItem(TRY_KEY, JSON.stringify(L)); } catch {} dispatchEvent(new CustomEvent("jewel:change")); },
  toggle(id) {
    const L = tray.ids();
    if (L.includes(id)) { tray.put(L.filter(x => x !== id)); toast("Removed from try at home."); }
    else if (L.length >= 3) toast("Try at home takes 3 pieces. Remove one first.", "tryhome.html", "See the 3");
    else { tray.put([...L, id]); toast(`Added for try at home (${L.length + 1} of 3).`, "tryhome.html", "Book a slot"); }
  }
};

/* ---------- small helpers ---------- */
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  heart: svg('<path d="M12 20s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 6.9a4.4 4.4 0 0 1 8 2.5C20 15.1 12 20 12 20Z"/>'),
  bag: svg('<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>'),
  home: svg('<path d="m3 11 9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>'),
  list: svg('<path d="M7 4h10v17l-2.5-1.5L12 21l-2.5-1.5L7 21V4Z"/><path d="M9.5 8.5h5M9.5 12h5"/>'),
  pin: svg('<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.2"/>'),
  ruler: svg('<circle cx="12" cy="14" r="6.5"/><path d="m9.5 7.8-1-2.3L10 3h4l1.5 2.5-1 2.3"/>')
};
let toastTimer;
function toast(text, href, label) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.innerHTML = `<span>${esc(text)}</span>${href ? `<a href="${esc(href)}">${esc(label)}</a>` : ""}`;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 4500);
}
const photo = (p, lazy = true) => `<img src="${IMG(p.img)}" alt="${esc(p.name)}" style="object-position:${FOCUS[p.img] || "50% 50%"}"${lazy ? ' loading="lazy"' : ""}>`;
const metal = p => `${p.purity} gold · ${p.grams} g`;
const badge = p => p.tags.includes("best") ? "Bestseller" : p.tags.includes("new") ? "New" : "";
const heartBtn = p => `<button type="button" class="heart" data-wish="${p.id}" aria-pressed="${J.wish.has(p.id)}" aria-label="Wishlist: ${esc(p.name)}">${I.heart}</button>`;
const card = p => `<article class="card">
  <div class="shot">${photo(p)}${badge(p) ? `<span class="badge">${badge(p)}</span>` : ""}${heartBtn(p)}</div>
  <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
  <p class="price">${inr(p.price)}</p>
  <p class="meta">${metal(p)}${p.tags.includes("diamond") ? " · diamond" : ""}</p>
  <button type="button" class="trybtn" data-try="${p.id}" aria-pressed="${tray.has(p.id)}">${tray.has(p.id) ? "Added for home trial" : "Try at home"}</button>
</article>`;
const grid = list => `<div class="grid">${list.map(card).join("")}</div>`;
const empty = (title, text, href, label) => `<div class="empty"><h2>${esc(title)}</h2><p>${esc(text)}</p>${href ? `<a class="btn" href="${href}">${esc(label)}</a>` : ""}</div>`;
const crumbs = trail => `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${trail.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`).join("")}</nav>`;
const field = (label, name, attrs = "", type = "text") => `<label class="field"><span>${label}</span><input type="${type}" name="${name}" data-label="${label}" ${attrs}></label>`;
const contactFields = () => field("Name", "name", 'required autocomplete="name" maxlength="60"') + field("Phone", "phone", 'required inputmode="numeric" autocomplete="tel-national" pattern="[0-9]{10}" title="10 digit mobile number" maxlength="10"', "tel");
const select = (label, name, options) => `<label class="field"><span>${label}</span><select name="${name}" data-label="${label}" required><option value="">Choose</option>${options.map(o => `<option>${esc(o)}</option>`).join("")}</select></label>`;
const dateField = label => field(label, "date", `required min="${Kit.isoDay(1)}" max="${Kit.isoDay(45)}"`, "date");
const storeNote = "Round East, Thrissur district";

/* ---------- header and footer ---------- */
const page = document.body.dataset.page;
const q = new URLSearchParams(location.search);
const main = document.getElementById("main");

document.getElementById("head").innerHTML = `
<p class="demo">Demo store: prices, gold rate, offers, delivery times and policies are samples.</p>
<div class="bar wrap">
  <a class="logo" href="index.html"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 23a11 11 0 0 1 22 0Z" fill="currentColor"/><path d="M16 4v4M4.5 10.5l3 3M27.5 10.5l-3 3M3 28h26" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>pulari</span></a>
  <form class="search" action="shop.html" role="search">
    <label class="sr" for="hq">Search jewellery</label>
    <input id="hq" type="search" name="q" placeholder="Search rings, jimikki, chains" value="${esc(page === "shop" ? q.get("q") || "" : "")}">
    <button aria-label="Search">${I.search}</button>
  </form>
  <nav class="tools" aria-label="Your items">
    <a href="tryhome.html">${I.home}<span>Try at home</span><b data-n="try"></b></a>
    <a href="wishlist.html">${I.heart}<span>Wishlist</span><b data-n="wish"></b></a>
    <a href="bag.html">${I.bag}<span>Bag</span><b data-n="bag"></b></a>
  </nav>
</div>
<nav class="cats" aria-label="Main"><div class="wrap">
  <a href="index.html"${page === "home" ? ' aria-current="page"' : ""}>Home</a>
  <a href="shop.html"${page === "shop" && !q.get("cat") && !q.get("diamond") && !q.get("occasion") ? ' aria-current="page"' : ""}>All jewellery</a>
  ${CATS.map(([c, n]) => `<a href="shop.html?cat=${c}"${q.get("cat") === c && page === "shop" ? ' aria-current="page"' : ""}>${n.split(" ")[0]}</a>`).join("")}
  <a href="shop.html?diamond=1"${q.get("diamond") ? ' aria-current="page"' : ""}>Diamond</a>
  <a href="shop.html?occasion=Daily">Daily wear</a>
  <a href="sizes.html"${page === "sizes" ? ' aria-current="page"' : ""}>Size guide</a>
  <a href="visit.html"${page === "visit" ? ' aria-current="page"' : ""}>Visit store</a>
</div></nav>`;

document.getElementById("foot").innerHTML = `
<div class="wrap cols">
  <div><h2>Pulari Jewels</h2><p>Light gold and diamond pieces for every day.</p><p><a class="btn ghost" href="${esc(Kit.waUrl(`Hello ${BRAND}, I have a question.`))}" target="_blank" rel="noopener">Ask on WhatsApp</a></p></div>
  <div><h2>Showroom</h2><p>${storeNote}<br>10 am to 8 pm, all days<br>Phone 00000 00000</p></div>
  <div><h2>Shop</h2><ul>${CATS.map(([c, n]) => `<li><a href="shop.html?cat=${c}">${n}</a></li>`).join("")}</ul></div>
  <div><h2>Help</h2><ul><li><a href="bag.html#track">Track an order</a></li><li><a href="tryhome.html">Try at home</a></li><li><a href="sizes.html">Size guide</a></li><li><a href="visit.html">Book a store visit</a></li><li><a href="owner.html">Owner view (demo)</a></li></ul></div>
</div>
<p class="wrap fine">A demonstration website. Pulari Jewels is not a real business. BIS hallmark details go here.</p>`;

function sync() {
  const n = { try: tray.ids().length, wish: J.wish.list().filter(p => piece(p.id)).length, bag: J.bag.count() };
  document.querySelectorAll("[data-n]").forEach(b => { b.textContent = n[b.dataset.n] || ""; });
  document.querySelectorAll("[data-wish]").forEach(b => b.setAttribute("aria-pressed", J.wish.has(b.dataset.wish)));
  document.querySelectorAll("[data-try]").forEach(b => { const on = tray.has(b.dataset.try); b.setAttribute("aria-pressed", on); b.textContent = on ? "Added for home trial" : "Try at home"; });
}
addEventListener("jewel:change", sync);
addEventListener("storage", sync);
document.addEventListener("click", e => {
  const w = e.target.closest("[data-wish]"), t = e.target.closest("[data-try]");
  if (w) { const on = J.wish.toggle(w.dataset.wish); toast(on ? "Saved to wishlist." : "Removed from wishlist.", on ? "wishlist.html" : "", "View"); }
  if (t) tray.toggle(t.dataset.try);
});

/* ---------- pages ---------- */
const PAGES = {};

PAGES.home = () => {
  const latest = PIECES.filter(p => p.tags.includes("new")).slice(0, 8);
  const best = PIECES.filter(p => p.tags.includes("best")).slice(0, 8);
  main.innerHTML = `
<section class="wrap hero">
  <div class="hero-copy">
    <h1>Gold and diamonds you can wear to work</h1>
    <p>Every price is shown with its gold, making, stone and tax. Pick up to 3 pieces and try them at home.</p>
    <p class="row"><a class="btn" href="shop.html?occasion=Daily">Shop daily wear</a><a class="btn ghost" href="shop.html?diamond=1">See diamonds</a></p>
  </div>
  <img src="${IMG("model13")}" alt="Woman in a white shirt wearing drop earrings">
</section>
<section class="wrap">
  <h2>Shop by type</h2>
  <div class="tiles">${CATS.map(([c, n, img]) => `<a class="tile" href="shop.html?cat=${c}"><img src="${IMG(img)}" alt="" loading="lazy"><span>${n}</span></a>`).join("")}</div>
</section>
<section class="wrap">
  <div class="tabhead">
    <h2>New in the store and most picked</h2>
    <div class="tabs" role="tablist" aria-label="Collections">
      <button type="button" role="tab" id="tab-latest" aria-controls="tabpanel" data-tab="latest">Latest</button>
      <button type="button" role="tab" id="tab-best" aria-controls="tabpanel" data-tab="best">Bestseller</button>
    </div>
  </div>
  <div id="tabpanel" role="tabpanel"></div>
</section>
<section class="wrap">
  <h2>Shop by budget</h2>
  <div class="budgets">${[["0-50000", "Under \u20B950,000"], ["50000-100000", "\u20B950,000 to 1 lakh"], ["100000-200000", "1 lakh to 2 lakh"], ["200000-", "Above 2 lakh"]].map(([v, t]) => `<a href="shop.html?price=${v}"><b>${t}</b><span>${PIECES.filter(p => inBand(p, v)).length} pieces</span></a>`).join("")}</div>
</section>
<section class="wrap duo">
  <div class="promo">
    <img src="${IMG("ring05")}" alt="Hand wearing two diamond rings" loading="lazy">
    <div><h2>Try 3 pieces at home</h2><p>Choose the pieces, give your PIN and a time. We bring them to you. There is nothing to pay to try.</p><a class="btn" href="tryhome.html">Book a home trial</a></div>
  </div>
  <div class="promo tint">
    <img src="${IMG("ring07")}" alt="Stack of diamond cluster rings" loading="lazy">
    <div><h2>Not sure of your ring size?</h2><p>Measure with a strip of paper and check the chart. It takes two minutes.</p><a class="btn ghost" href="sizes.html">Open the size guide</a></div>
  </div>
</section>
<section class="wrap trust" aria-label="How we sell">
  ${[[I.list, "Price breakup", "Gold, making, stones and GST on every product page."], [I.home, "Home trial", "Up to 3 pieces, in serviceable PIN codes."], [I.pin, "PIN check", "See delivery time before you order, or collect in store."], [I.ruler, "Size help", "Ring and bangle charts, or get measured at the showroom."]].map(([i, h, t]) => `<div>${i}<h3>${h}</h3><p>${t}</p></div>`).join("")}
</section>`;
  const tabs = [...main.querySelectorAll("[data-tab]")], panel = main.querySelector("#tabpanel");
  const show = key => {
    tabs.forEach(t => { const on = t.dataset.tab === key; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute("aria-labelledby", "tab-" + key);
    panel.innerHTML = grid(key === "best" ? best : latest) + `<p class="more"><a class="btn ghost" href="shop.html?sort=${key === "best" ? "best" : "new"}">See all jewellery, ${key === "best" ? "bestsellers" : "newest"} first</a></p>`;
  };
  tabs.forEach((t, i) => {
    t.onclick = () => show(t.dataset.tab);
    t.onkeydown = e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const n = tabs[1 - i]; n.focus(); show(n.dataset.tab); } };
  });
  show("latest");
};

function inBand(p, band) {
  const [lo, hi] = band.split("-").map(Number);
  return p.price >= lo && (!hi || p.price < hi);
}

PAGES.shop = () => {
  const groups = [
    ["cat", "Type", CATS.map(([v, n]) => [v, n])],
    ["price", "Price", [["0-50000", "Under \u20B950,000"], ["50000-100000", "\u20B950,000 to 1 lakh"], ["100000-200000", "1 to 2 lakh"], ["200000-", "Above 2 lakh"]]],
    ["purity", "Gold", [["18K", "18K"], ["22K", "22K"]]],
    ["occasion", "Wear it for", ["Daily", "Gift", "Festive", "Wedding"].map(v => [v, v === "Daily" ? "Daily wear" : v])]
  ];
  const sorts = [["", "Featured"], ["new", "Newest first"], ["best", "Bestsellers first"], ["low", "Price: low to high"], ["high", "Price: high to low"]];
  main.innerHTML = `<div class="wrap">${crumbs([["Jewellery"]])}
  <div class="shophead"><h1></h1><p class="count" role="status"></p></div>
  <div class="controls">
    <button type="button" class="btn ghost filterbtn" aria-expanded="false" aria-controls="filters">Filters</button>
    <label class="sort"><span>Sort</span><select name="sort">${sorts.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>
  </div>
  <form id="filters" class="filters">
    ${groups.map(([key, title, opts]) => `<label class="field"><span>${title}</span><select name="${key}"><option value="">All</option>${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`).join("")}
    <label class="check"><input type="checkbox" name="diamond" value="1"> Diamond only</label>
    <button type="button" class="link" data-clear>Clear all</button>
  </form>
  <div id="results"></div></div>`;
  const form = main.querySelector("#filters"), sortSel = main.querySelector('[name="sort"]'), toggle = main.querySelector(".filterbtn");
  const keys = ["q", "cat", "price", "purity", "occasion", "diamond", "sort"];
  const state = () => { const s = new URLSearchParams(location.search); return Object.fromEntries(keys.map(k => [k, s.get(k) || ""])); };
  const draw = () => {
    const s = state(), term = s.q.trim().toLowerCase();
    groups.forEach(([k]) => { form.elements[k].value = s[k]; });
    form.elements.diamond.checked = !!s.diamond;
    sortSel.value = s.sort;
    const words = term.split(/\s+/).filter(Boolean).map(w => w.length > 3 ? w.replace(/s$/, "") : w);
    let list = PIECES.filter(p => {
      const text = `${p.name} ${catName(p.cat)} ${p.style} ${p.occasion} ${p.purity} ${p.tags.join(" ")}`.toLowerCase();
      return words.every(w => text.includes(w)) && (!s.cat || p.cat === s.cat) && (!s.price || inBand(p, s.price)) && (!s.purity || p.purity === s.purity) && (!s.occasion || p.occasion === s.occasion) && (!s.diamond || p.tags.includes("diamond"));
    });
    const light = p => (p.occasion === "Daily" ? 0 : p.tags.includes("diamond") ? 1 : 2);
    const by = { "": (a, b) => light(a) - light(b), new: (a, b) => b.tags.includes("new") - a.tags.includes("new"), best: (a, b) => b.tags.includes("best") - a.tags.includes("best"), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price };
    list = [...list].sort(by[s.sort] || by[""]);
    main.querySelector("h1").textContent = term ? `Results for "${s.q.trim()}"` : s.cat ? catName(s.cat) : s.diamond ? "Diamond jewellery" : s.occasion === "Daily" ? "Daily wear" : "All jewellery";
    main.querySelector(".count").textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
    const n = ["cat", "price", "purity", "occasion", "diamond"].filter(k => s[k]).length;
    toggle.textContent = n ? `Filters (${n})` : "Filters";
    main.querySelector("#results").innerHTML = list.length ? grid(list) : `<div class="empty"><h2>Nothing matches</h2><p>Try a different word or remove a filter.</p><button type="button" class="btn" data-clear>Clear search and filters</button></div>`;
  };
  const go = patch => {
    const s = { ...state(), ...patch }, out = new URLSearchParams();
    keys.forEach(k => s[k] && out.set(k, s[k]));
    history.replaceState(null, "", location.pathname + (out.size ? "?" + out : ""));
    draw();
  };
  form.onsubmit = e => e.preventDefault();
  form.onchange = e => go({ [e.target.name]: e.target.type === "checkbox" ? (e.target.checked ? "1" : "") : e.target.value });
  sortSel.onchange = () => go({ sort: sortSel.value });
  main.addEventListener("click", e => { if (e.target.closest("[data-clear]")) { document.getElementById("hq").value = ""; go(Object.fromEntries(keys.map(k => [k, ""]))); } });
  toggle.onclick = () => toggle.setAttribute("aria-expanded", form.classList.toggle("open"));
  draw();
};

PAGES.product = () => {
  const p = piece(q.get("id"));
  if (!p) { main.innerHTML = `<div class="wrap">${empty("Piece not found", "This link does not match anything in the store.", "shop.html", "See all jewellery")}</div>`; return; }
  document.title = `${p.name} | ${BRAND}`;
  const b = J.breakup(p), sizes = J.sizes(p.cat), diamond = p.tags.includes("diamond");
  const rows = [[`Gold: ${p.grams} g of ${p.purity} at ${inr(J.RATE[p.purity])} a gram`, b.gold], [`Making charge (${p.making}% of gold)`, b.making]];
  if (b.stone) rows.push([diamond ? "Diamonds and stones" : "Stones and pearls", b.stone]);
  rows.push(["GST 3%", b.gst]);
  const related = PIECES.filter(x => x.id !== p.id && x.cat === p.cat).sort((x, y) => Math.abs(x.price - p.price) - Math.abs(y.price - p.price)).slice(0, 4);
  main.innerHTML = `<div class="wrap">${crumbs([["Jewellery", "shop.html"], [catName(p.cat), `shop.html?cat=${p.cat}`], [p.name]])}
  <div class="pdp">
    <div class="pdp-photo">
      <button type="button" class="zoom" aria-pressed="false" aria-label="Zoom photo">${photo(p, false)}</button>
      <p class="hint">Tap the photo to zoom.</p>
    </div>
    <div class="pdp-info">
      <h1>${esc(p.name)}</h1>
      <p class="meta">${metal(p)} · ${esc(p.occasion === "Daily" ? "Daily wear" : p.occasion)}</p>
      <p class="price big">${inr(p.price)} <a href="#breakup">See price breakup</a></p>
      ${sizes.length ? `<fieldset class="sizes"><legend>${p.cat === "rings" ? "Ring size" : "Bangle size"}</legend>${sizes.map(s => `<label><input type="radio" name="size" value="${s}"><span>${s}</span></label>`).join("")}<a href="sizes.html#${p.cat}">Size guide</a></fieldset><p class="err" role="alert" hidden>Choose a size first.</p>` : ""}
      <div class="buy">
        <button type="button" class="btn" data-add>Add to bag</button>
        <button type="button" class="btn ghost" data-wish="${p.id}" aria-pressed="${J.wish.has(p.id)}">${I.heart} Wishlist</button>
      </div>
      <button type="button" class="trybtn wide" data-try="${p.id}" aria-pressed="${tray.has(p.id)}">${tray.has(p.id) ? "Added for home trial" : "Try at home"}</button>
      <form class="pincheck" novalidate>
        <label for="pin">Delivery PIN code</label>
        <div><input id="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code"><button class="btn ghost">Check</button></div>
        <p role="status"></p>
      </form>
      <section id="breakup" class="breakup">
        <h2>Price breakup</h2>
        <table><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${inr(v)}</td></tr>`).join("")}</tbody><tfoot><tr><th scope="row">Total</th><td>${inr(b.total)}</td></tr></tfoot></table>
        <p class="meta">The price moves with the day's gold rate. Lines are rounded to the rupee.</p>
      </section>
      <details><summary>About this piece</summary><p>${esc(p.style)} style, ${p.purity} gold, about ${p.grams} g.</p><p>BIS hallmark details go here.${diamond ? " Diamond certificate details go here." : ""}</p></details>
      <p><a href="${esc(Kit.waUrl(`Hello ${BRAND}, I am looking at ${p.name}.`))}" target="_blank" rel="noopener">Ask about this piece on WhatsApp</a></p>
    </div>
  </div>
  <section><h2>You may also like</h2>${grid(related)}</section></div>`;
  const zoom = main.querySelector(".zoom"), img = zoom.querySelector("img");
  zoom.onclick = () => { const on = zoom.getAttribute("aria-pressed") !== "true"; zoom.setAttribute("aria-pressed", on); if (!on) img.style.transformOrigin = ""; };
  zoom.onpointermove = e => { if (zoom.getAttribute("aria-pressed") === "true") { const r = zoom.getBoundingClientRect(); img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; } };
  main.querySelector("[data-add]").onclick = () => {
    const picked = main.querySelector('[name="size"]:checked');
    if (sizes.length && !picked) { main.querySelector(".err").hidden = false; main.querySelector('[name="size"]').focus(); return; }
    J.bag.add(p.id, picked ? picked.value : "");
    toast("Added to your bag.", "bag.html", "View bag");
  };
  main.querySelector(".sizes")?.addEventListener("change", () => { main.querySelector(".err").hidden = true; });
  main.querySelector(".pincheck").onsubmit = e => {
    e.preventDefault();
    const r = J.pin(e.target.querySelector("input").value.trim()), out = e.target.querySelector("p");
    out.textContent = r.text; out.className = r.ok ? "ok" : "err";
  };
};

PAGES.bag = () => {
  main.innerHTML = `<div class="wrap">${crumbs([["Bag"]])}<h1>Your bag</h1>
  <div class="bagwrap">
    <div id="lines"></div>
    <form id="checkout" class="panel">
      <h2>Checkout</h2>
      ${contactFields()}
      <fieldset class="choice"><legend>How do you want it?</legend>
        <label><input type="radio" name="how" data-label="Receive by" value="Home delivery" checked> Home delivery</label>
        <label><input type="radio" name="how" data-label="Receive by" value="Collect at showroom"> Collect at showroom</label>
      </fieldset>
      ${field("PIN", "pin", 'required inputmode="numeric" pattern="[1-9][0-9]{5}" maxlength="6" autocomplete="postal-code"')}
      <p class="pinmsg meta" role="status"></p>
      <label class="field" id="addr"><span>Address</span><textarea name="address" data-label="Address" rows="3" required maxlength="300" autocomplete="street-address"></textarea></label>
      <button class="btn wide">Place order</button>
      <p class="meta">Demo: no payment is taken.</p>
    </form>
  </div>
  <section class="panel track" id="track">
    <h2>Track an order</h2>
    <form>${field("Order reference", "ref", 'required maxlength="12" placeholder="Example: O1001"')}${field("Phone", "tphone", 'required inputmode="numeric" maxlength="11"', "tel")}<button class="btn ghost">Check status</button></form>
    <div role="status" class="trackout"></div>
  </section></div>`;
  const lines = main.querySelector("#lines"), form = main.querySelector("#checkout");
  let done = false;
  const draw = () => {
    if (done) return;
    const L = J.bag.lines();
    form.hidden = !L.length;
    main.querySelector(".bagwrap").classList.toggle("solo", !L.length);
    lines.innerHTML = L.length ? `<ul class="lines">${L.map((l, i) => `<li>
      <a href="product.html?id=${esc(l.p.id)}" class="thumb">${l.p.img ? photo(l.p) : ""}</a>
      <div><h3>${esc(l.p.name)}</h3><p class="meta">${l.size ? `Size ${esc(l.size)} · ` : ""}${inr(l.p.price)} each</p>
        <div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="One less ${esc(l.p.name)}"${l.qty <= 1 ? " disabled" : ""}>&minus;</button><span aria-live="polite">${l.qty}</span><button type="button" data-q="${i}" data-d="1" aria-label="One more ${esc(l.p.name)}"${l.qty >= 9 ? " disabled" : ""}>+</button><button type="button" class="link" data-q="${i}" data-d="0">Remove</button></div></div>
      <p class="price">${inr(l.p.price * l.qty)}</p></li>`).join("")}</ul>
      <p class="total"><span>Total, with GST</span><b>${inr(J.bag.totals().total)}</b></p>` : empty("Your bag is empty", "Add a piece and it will show here.", "shop.html", "Browse jewellery");
  };
  lines.addEventListener("click", e => {
    const b = e.target.closest("[data-q]"); if (!b) return;
    const l = J.bag.lines()[+b.dataset.q], d = +b.dataset.d;
    if (l) J.bag.set(l.id, l.size, d ? l.qty + d : 0);
  });
  const pinEl = form.elements.pin, msg = form.querySelector(".pinmsg");
  const checkPin = () => {
    const deliver = form.elements.how.value === "Home delivery";
    main.querySelector("#addr").hidden = !deliver;
    form.elements.address.disabled = !deliver;
    pinEl.setCustomValidity("");
    msg.textContent = "";
    if (!deliver) { msg.textContent = `Collect from ${storeNote}.`; return; }
    if (pinEl.value.length === 6) { const r = J.pin(pinEl.value); msg.textContent = r.text; if (!r.ok) pinEl.setCustomValidity(r.text); }
  };
  form.addEventListener("input", checkPin);
  form.addEventListener("change", checkPin);
  form.onsubmit = e => {
    e.preventDefault();
    checkPin();
    if (!form.reportValidity()) return;
    const f = form.elements, extra = { Name: f.name.value.trim(), Phone: f.phone.value, "Receive by": f.how.value, PIN: f.pin.value };
    if (f.how.value === "Home delivery") extra.Address = f.address.value.trim();
    done = true;
    const record = J.placeOrder(extra);
    if (!record) { done = false; draw(); return; }
    lines.hidden = true;
    main.querySelector(".bagwrap").classList.add("solo");
    const box = Kit.confirm(form, record, { title: "Order placed", text: "Keep the reference to track your order below. We will call to confirm.", again: "Continue shopping" });
    box.querySelector("button").onclick = () => { location.href = "shop.html"; };
  };
  main.querySelector(".track form").onsubmit = e => {
    e.preventDefault();
    const f = e.target.elements, r = J.track(f.ref.value, f.tphone.value), out = main.querySelector(".trackout");
    out.innerHTML = r ? `<p><b>${esc(r.ref)}: ${esc(r.status)}</b></p><p>${esc(r.data.Items)}<br>${esc(r.data["Sample total"])}</p>` : `<p class="err">No order matches that reference and phone number.</p>`;
  };
  addEventListener("jewel:change", draw);
  draw(); checkPin();
  if (location.hash === "#track") main.querySelector("#track").scrollIntoView();
};

PAGES.wishlist = () => {
  main.innerHTML = `<div class="wrap">${crumbs([["Wishlist"]])}<h1>Wishlist</h1><p class="meta">Saved in this browser. Tap the heart again to remove a piece.</p><div id="saved"></div></div>`;
  const draw = () => {
    const list = J.wish.list().filter(p => piece(p.id));
    main.querySelector("#saved").innerHTML = list.length ? grid(list) : empty("No saved pieces yet", "Tap the heart on any piece to keep it here.", "shop.html", "Browse jewellery");
  };
  addEventListener("jewel:change", draw);
  draw();
};

PAGES.tryhome = () => {
  main.innerHTML = `<div class="wrap">${crumbs([["Try at home"]])}<h1>Try at home</h1>
  <p class="lead">Pick up to 3 pieces. We bring them to your door so you can see them on. Nothing to pay to try.</p>
  <div class="trywrap">
    <div><ul class="slots"></ul>
      <label class="field adder"><span>Add a piece</span><select><option value="">Choose from the store</option>${CATS.map(([c, n]) => `<optgroup label="${n}">${PIECES.filter(p => p.cat === c).map(p => `<option value="${p.id}">${esc(p.name)}, ${inr(p.price)}</option>`).join("")}</optgroup>`).join("")}</select></label>
    </div>
    <form class="panel">
      <h2>Your details</h2>
      ${contactFields()}
      ${field("PIN", "pin", 'required inputmode="numeric" pattern="[1-9][0-9]{5}" maxlength="6" autocomplete="postal-code"')}
      <p class="pinmsg meta" role="status"></p>
      <label class="field"><span>Address</span><textarea name="address" data-label="Address" rows="3" required maxlength="300" autocomplete="street-address"></textarea></label>
      ${dateField("Date")}
      ${select("Time", "time", J.SLOTS)}
      <p class="err need" role="alert" hidden>Add at least one piece to try.</p>
      <button class="btn wide">Request home trial</button>
    </form>
  </div></div>`;
  const form = main.querySelector("form"), slots = main.querySelector(".slots"), adder = main.querySelector(".adder select"), pinEl = form.elements.pin;
  let done = false;
  const draw = () => {
    if (done) return;
    const ids = tray.ids();
    slots.innerHTML = [0, 1, 2].map(i => { const p = piece(ids[i]); return p
      ? `<li><a class="thumb" href="product.html?id=${p.id}">${photo(p)}</a><div><h3>${esc(p.name)}</h3><p class="meta">${inr(p.price)}</p></div><button type="button" class="link" data-try-remove="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button></li>`
      : `<li class="vacant"><span>Piece ${i + 1}: empty</span></li>`; }).join("");
    adder.disabled = ids.length >= 3;
    [...adder.querySelectorAll("option[value]")].forEach(o => { o.disabled = ids.includes(o.value); });
    if (ids.length) main.querySelector(".need").hidden = true;
  };
  slots.onclick = e => { const b = e.target.closest("[data-try-remove]"); if (b) tray.put(tray.ids().filter(x => x !== b.dataset.tryRemove)); };
  adder.onchange = () => { if (adder.value) tray.toggle(adder.value); adder.value = ""; };
  pinEl.oninput = () => {
    pinEl.setCustomValidity("");
    const msg = form.querySelector(".pinmsg"); msg.textContent = "";
    if (pinEl.value.length !== 6) return;
    const ok = J.pin(pinEl.value).ok;
    msg.textContent = ok ? "Home trial is available at this PIN (sample)." : "No home trial at this PIN yet. You can see the pieces at the showroom.";
    if (!ok) pinEl.setCustomValidity(msg.textContent);
  };
  form.onsubmit = e => {
    e.preventDefault();
    const ids = tray.ids();
    if (!ids.length) { main.querySelector(".need").hidden = false; adder.focus(); return; }
    const f = form.elements;
    const record = Kit.save("trial", { Name: f.name.value.trim(), Phone: f.phone.value, PIN: f.pin.value, Address: f.address.value.trim(), Date: f.date.value, Time: f.time.value, Pieces: ids.map(id => piece(id).name).join("; ") });
    done = true;
    main.querySelector(".adder").hidden = true;
    slots.querySelectorAll("button").forEach(b => b.remove());
    tray.put([]);
    const box = Kit.confirm(form, record, { title: "Home trial requested", text: "We will call to confirm the time.", again: "Pick other pieces" });
    box.querySelector("button").onclick = () => { location.href = "shop.html"; };
  };
  addEventListener("jewel:change", draw);
  draw();
};

PAGES.sizes = () => {
  const rings = J.sizes("rings").map(s => ({ s, c: 40 + +s, d: (40 + +s) / Math.PI }));
  const bangles = J.sizes("bangles").map(s => { const [a, b] = s.split(".").map(Number); const d = (a + b / 16) * 25.4; return { s, d, c: d * Math.PI }; });
  const table = (rows, label) => `<table class="chart"><thead><tr><th scope="col">${label}</th><th scope="col">Inside width (mm)</th><th scope="col">Around (mm)</th></tr></thead><tbody>${rows.map(r => `<tr data-size="${r.s}"><th scope="row">${r.s}</th><td>${r.d.toFixed(1)}</td><td>${r.c.toFixed(1)}</td></tr>`).join("")}</tbody></table>`;
  main.innerHTML = `<div class="wrap narrow">${crumbs([["Size guide"]])}<h1>Ring and bangle size guide</h1>
  <section id="rings"><h2>Ring size</h2>
    <ol class="steps"><li>Wrap a thin strip of paper around the base of your finger.</li><li>Mark where the end meets the strip.</li><li>Measure the length up to the mark in millimetres and enter it below.</li></ol>
    <form class="finder" novalidate><label for="mm">Length around your finger (mm)</label><div><input id="mm" type="number" inputmode="decimal" min="40" max="70" step="0.5"><button class="btn">Find my size</button></div><p role="status"></p></form>
    ${table(rings, "Indian size")}
    <p class="meta">Measure in the evening, when fingers are at their usual size. If you fall between two sizes, take the larger one. Sizes are a guide; we check the fit at home or in store.</p>
  </section>
  <section id="bangles"><h2>Bangle size</h2>
    <p>Measure the inside width of a bangle that fits you, straight across the middle.</p>
    ${table(bangles, "Bangle size")}
  </section>
  <p class="row"><a class="btn" href="shop.html?cat=rings">Shop rings</a><a class="btn ghost" href="shop.html?cat=bangles">Shop bangles</a></p></div>`;
  main.querySelector(".finder").onsubmit = e => {
    e.preventDefault();
    const mm = parseFloat(e.target.querySelector("input").value), out = e.target.querySelector("p");
    main.querySelectorAll("#rings tr.hit").forEach(t => t.classList.remove("hit"));
    if (!(mm >= 46 && mm <= 58.5)) { out.textContent = "Enter a length from 46 to 58.5 mm. Outside that, please get measured at the showroom."; return; }
    const hit = rings.find(r => r.c >= mm - 0.25) || rings[rings.length - 1];
    out.textContent = `Your size is about ${hit.s}.`;
    main.querySelector(`#rings tr[data-size="${hit.s}"]`).classList.add("hit");
  };
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
};

PAGES.visit = () => {
  main.innerHTML = `<div class="wrap">${crumbs([["Visit store"]])}<div class="visit">
    <div><h1>Book a store visit</h1><p class="lead">Tell us when you are coming and what you want to see. We keep the pieces ready.</p>
      <p>${storeNote}<br>10 am to 8 pm, all days<br>Phone 00000 00000</p>
      <img src="${IMG("bride09")}" alt="Smiling woman wearing a choker and earrings" loading="lazy"></div>
    <form class="panel">
      ${contactFields()}
      ${dateField("Date")}
      ${select("Time", "time", J.SLOTS)}
      ${select("Occasion", "occasion", ["Daily wear", "Gift", "Festival", "Wedding", "Ring size check"])}
      <label class="field"><span>Pieces you want to see (optional)</span><textarea name="note" data-label="Note" rows="3" maxlength="300"></textarea></label>
      <button class="btn wide">Request visit</button>
    </form>
  </div></div>`;
  Kit.form(main.querySelector("form"), { kind: "visit", title: "Visit requested", text: "We will confirm by phone or WhatsApp." });
};

PAGES.owner = () => {
  main.innerHTML = `<div id="owner"></div>`;
  Kit.owner(document.getElementById("owner"), { title: "Pulari owner view", summary: list => `<div><b>${list.filter(r => r.kind === "trial" && r.status === "New").length}</b><span>New home trials</span></div>` });
};

PAGES[page]?.();
sync();
})();
