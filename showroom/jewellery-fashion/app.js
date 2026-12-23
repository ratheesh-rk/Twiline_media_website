/* Tilora: fashion jewellery demo. Uses Jewel.fashion, Jewel.bag, Jewel.wish from ../_jewel/store.js. */
(() => {
Jewel.init({ id: "jewellery-fashion", name: "Tilora", seed: [
  { kind: "order", status: "New", data: { Name: "Sample: Fathima K.", Phone: "00000 00000", Items: "Oxidised Silver Jimikki x 2", "Sample total": "\u20B9898", "Receive by": "Collect from the shop" } }
] });

const { bag, wish, inr, IMG } = Jewel;
const esc = Kit.esc;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const page = document.body.dataset.page;
const P = Jewel.fashion;
const find = id => P.find(p => p.id === id);
const CATS = { sets: "Necklace sets", earrings: "Earrings", bangles: "Bangles", rings: "Rings" };
const STYLES = ["Temple", "Ethnic", "Kundan", "Gold toned", "American diamond", "Oxidised"];
const OFFERS = { b3: "Buy 3 at 999", bogo: "Buy 1 get 1" };
const FOCUS = { necklace00: "12% 50%", necklace11: "20% 50%", necklace13: "52% 50%", earring07: "60% 50%", earring09: "55% 50%", bangle00: "30% 50%", bangle10: "70% 50%", ring07: "55% 50%", bangle11: "45% 50%" };
const off = p => Math.round((1 - p.price / p.was) * 100);

const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
const I = {
  home: svg('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'),
  grid: svg('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>'),
  tag: svg('<path d="M3 12V3h9l9 9-9 9z"/><circle cx="8" cy="8" r="1.6"/>'),
  heart: svg('<path d="M12 20S3.5 15 3.5 8.8A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 2.4C20.5 15 12 20 12 20z"/>'),
  bag: svg('<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>'),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  left: svg('<path d="M15 5l-7 7 7 7"/>'),
  right: svg('<path d="M9 5l7 7-7 7"/>'),
  star: svg('<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.8 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>')
};

const photo = (p, lazy = true) => `<img src="${IMG(p.img)}" alt="${esc(p.name)}"${lazy ? ' loading="lazy"' : ""} class="${p.img === "bangle07" ? "fit" : ""}" style="object-position:${FOCUS[p.img] || "50% 50%"}">`;
const heartBtn = p => `<button type="button" class="heart" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${I.heart}</button>`;
const rating = p => `<span class="rate" title="Sample rating">${I.star}${p.rating.toFixed(1)}<span class="sr"> out of 5, sample rating</span></span>`;
const price = p => `<p class="price"><b>${inr(p.price)}</b> <s><span class="sr">was </span>${inr(p.was)}</s> <em>${off(p)}% off</em></p>`;
const card = p => `<article class="card">
  <div class="ph"><a href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">${photo(p)}</a>${p.offer ? `<span class="badge ${p.offer === "Buy 1 get 1" ? "alt" : ""}">${p.offer}</span>` : ""}${heartBtn(p)}${rating(p)}</div>
  <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>${price(p)}
  <button type="button" class="btn add" data-add="${p.id}">Add to cart<span class="sr">: ${esc(p.name)}</span></button></article>`;

/* ---------- header, footer, bottom bar, mini bag ---------- */
function chrome() {
  const on = k => page === k ? ' aria-current="page"' : "";
  const nav = [["shop.html", "Shop all"], ["shop.html?cat=sets", "Necklace sets"], ["shop.html?cat=earrings", "Earrings"], ["shop.html?cat=bangles", "Bangles"], ["shop.html?cat=rings", "Rings"], ["offers.html", "Offers"], ["track.html", "Track order"], ["visit.html", "Visit the shop"]];
  const here = location.pathname.split("/").pop() + location.search;
  document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
  <p class="strip"><a href="offers.html">Buy 3 at 999 and Buy 1 get 1 on tagged pieces</a></p>
  <header class="top"><div class="wrap bar">
    <a class="logo" href="index.html" aria-label="Tilora home">tilora<span>fashion jewellery</span></a>
    <form class="search" action="shop.html" role="search"><label class="sr" for="q">Search jewellery</label><input id="q" name="q" type="search" placeholder="Search jimikki, temple, kada" value="${esc(params.get("q") || "")}"><button aria-label="Search">${I.search}</button></form>
    <div class="icons"><a href="shop.html?saved=1" aria-label="Wishlist">${I.heart}<i data-wcount></i></a><button type="button" data-open-bag aria-label="Open cart">${I.bag}<i data-bcount></i></button></div>
  </div><nav class="menu" aria-label="Main"><div class="wrap">${nav.map(([h, t]) => `<a href="${h}"${here === h ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</div></nav></header>`);
  document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><div class="wrap">
    <div><p class="logo">tilora<span>fashion jewellery</span></p><p>Imitation and fashion jewellery for weddings, functions and every day.</p></div>
    <div><h2>Shop</h2><a href="shop.html">All pieces</a><a href="offers.html">Offers</a><a href="shop.html?saved=1">Wishlist</a><a href="bag.html">Cart</a></div>
    <div><h2>Help</h2><a href="track.html">Track an order</a><a href="visit.html">Book a shop visit</a><a href="${esc(Kit.waUrl("Hello Tilora, I have a question."))}" target="_blank" rel="noopener">WhatsApp us</a><a href="owner.html">Owner view (demo)</a></div>
    <div><h2>Shop address</h2><p>Sample Market Road, Ernakulam district<br>Phone 00000 00000<br>Mon to Sat, 10 am to 8 pm</p></div>
  </div><p class="wrap small">Demo website. Tilora is a made-up shop. Prices, offers, ratings, delivery times and the address are samples. No payment is taken. Photos are for illustration.</p></footer>
  <nav class="tabs" aria-label="Quick links"><a href="index.html"${on("home")}>${I.home}Home</a><a href="shop.html"${page === "shop" && !params.get("saved") ? ' aria-current="page"' : ""}>${I.grid}Shop</a><a href="offers.html"${on("offers")}>${I.tag}Offers</a><a href="shop.html?saved=1"${page === "shop" && params.get("saved") ? ' aria-current="page"' : ""}>${I.heart}Wishlist</a><button type="button" data-open-bag>${I.bag}Cart<i data-bcount></i></button></nav>
  <dialog class="drawer" id="drawer" aria-labelledby="drawer-h"><div class="d-head"><h2 id="drawer-h">Your cart</h2><button type="button" class="ico" data-close aria-label="Close cart">${I.x}</button></div><div id="d-body"></div></dialog>
  <p class="toast" role="status" aria-live="polite"></p>`);
  const d = $("#drawer");
  d.addEventListener("click", e => { if ((e.target === d && e.clientX < d.getBoundingClientRect().left) || e.target.closest("[data-close]")) d.close(); });
  d.addEventListener("close", () => { pending = null; });
}
let pending = null, added = "", toastTimer;
function toast(text) { const t = $(".toast"); t.textContent = text; t.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600); }

function progress() {
  const lines = bag.lines(), count = o => lines.filter(l => l.p.offer === o).reduce((s, l) => s + l.qty, 0);
  const three = count("Buy 3 at 999"), one = count("Buy 1 get 1"), rest = three % 3;
  const row = (title, done, text, link, fill, of) => `<div class="prog${done ? " done" : ""}"><div><b>${title}</b><span class="dots" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<i class="${i < fill ? "on" : ""}"></i>`).join("")}</span></div><p>${text} ${done ? "" : `<a href="shop.html?offer=${link}">See pieces</a>`}</p></div>`;
  return row("Buy 3 at 999", three > 0 && !rest,
      !three ? "Add any 3 tagged pieces and pay \u20B9999 for them." : rest ? `Add ${3 - rest} more to complete ${three > 3 ? "the next set" : "the offer"}.` : `Applied to ${three} pieces.`, "b3", !three ? 0 : rest || 3, 3)
    + row("Buy 1 get 1", one > 0 && one % 2 === 0,
      !one ? "Add 2 tagged pieces. The lower priced one is free." : one % 2 ? "Add 1 more. The lower priced one is free." : `Applied. ${one / 2} piece${one > 2 ? "s" : ""} free.`, "bogo", !one ? 0 : one % 2 || 2, 2);
}
const lineHtml = l => `<li class="line"><a href="product.html?id=${l.p.id}" class="thumb" tabindex="-1" aria-hidden="true">${photo(l.p)}</a>
  <div><a href="product.html?id=${l.p.id}" class="nm">${esc(l.p.name)}</a><p class="meta">${inr(l.p.price)}${l.size ? `, size ${esc(l.size)}` : ""}${l.p.offer ? ` <span class="tagm">${l.p.offer}</span>` : ""}</p>
  <div class="qty"><button type="button" data-qty="-1" data-id="${l.p.id}" data-size="${esc(l.size)}" aria-label="One less ${esc(l.p.name)}">&minus;</button><output aria-label="Quantity">${l.qty}</output><button type="button" data-qty="1" data-id="${l.p.id}" data-size="${esc(l.size)}" aria-label="One more ${esc(l.p.name)}"${l.qty >= 9 ? " disabled" : ""}>+</button><button type="button" class="link" data-qty="0" data-id="${l.p.id}" data-size="${esc(l.size)}">Remove</button></div></div></li>`;
/* The store can hold fine pieces too; this shop only ever adds fashion ones. */
const sums = () => { const t = bag.totals(); return `<dl class="sums"><div><dt>Price of ${bag.count()} piece${bag.count() === 1 ? "" : "s"}</dt><dd>${inr(t.sub)}</dd></div>${t.save ? `<div class="save"><dt>Offer saving</dt><dd>&minus; ${inr(t.save)}</dd></div>` : ""}<div class="tot"><dt>To pay</dt><dd>${inr(t.total)}</dd></div></dl>`; };

function drawDrawer() {
  const body = $("#d-body"), lines = bag.lines();
  const p = pending && find(pending);
  body.innerHTML = (p ? `<div class="pick"><p><b>Choose a size for ${esc(p.name)}</b></p><div class="chips">${Jewel.sizes(p.cat).map(s => `<button type="button" data-size-pick="${s}">${s}</button>`).join("")}</div></div>` : "")
    + (added && !p ? `<p class="added">Added: ${esc(added)}</p>` : "")
    + (lines.length ? `<div class="progs">${progress()}</div><ul class="lines">${lines.map(lineHtml).join("")}</ul><div class="d-foot">${sums()}<a class="btn" href="bag.html">Checkout</a><button type="button" class="btn line-b" data-close>Keep shopping</button></div>`
      : p ? "" : `<div class="empty"><p>Your cart is empty.</p><a class="btn" href="shop.html">Shop all pieces</a></div>`);
}
function openBag() { drawDrawer(); const d = $("#drawer"); if (!d.open) d.showModal(); }
function addToBag(id, size = "") {
  const p = find(id); if (!p) return;
  bag.add(id, size); added = p.name; pending = null;
  if (page === "bag" && !$("#drawer").open) toast(`Added: ${p.name}`); else openBag();
}
function counts() {
  $$("[data-bcount]").forEach(e => { e.textContent = bag.count() || ""; });
  $$("[data-wcount]").forEach(e => { e.textContent = wish.list().filter(p => find(p.id)).length || ""; });
  $$("[data-wish]").forEach(b => b.setAttribute("aria-pressed", wish.has(b.dataset.wish)));
}
document.addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.dataset.add) {
    const p = find(t.dataset.add);
    if (Jewel.sizes(p.cat).length) { pending = p.id; added = ""; openBag(); $("[data-size-pick]")?.focus(); }
    else addToBag(p.id);
  }
  else if (t.dataset.sizePick) addToBag(pending, t.dataset.sizePick);
  else if (t.dataset.wish) toast(wish.toggle(t.dataset.wish) ? "Saved to wishlist" : "Removed from wishlist");
  else if (t.hasAttribute("data-open-bag")) { added = ""; pending = null; openBag(); }
  else if (t.dataset.qty !== undefined) {
    const { id, size, qty } = t.dataset, line = bag.lines().find(l => l.id === id && l.size === size);
    if (line) { added = ""; bag.set(id, size, qty === "0" ? 0 : line.qty + Number(qty)); }
    const again = $$(`[data-qty="${qty}"][data-id="${id}"]`).find(b => b.dataset.size === size && b.offsetParent);
    (again || ($("#drawer").open ? $("#drawer [data-close]") : $("#main"))).focus();
  }
});

/* ---------- pages ---------- */
const pages = {
  home() {
    const rail = (sel, list) => { $(sel).innerHTML = list.map(card).join(""); };
    rail("#rail-b3", P.filter(p => p.offer === "Buy 3 at 999").slice(0, 8));
    rail("#rail-bogo", [...P.filter(p => p.offer === "Buy 1 get 1"), ...P.filter(p => !p.offer)].slice(0, 4));
    const track = $(".slides"), slides = $$(".slide", track), dots = $$("[data-slide]");
    const at = () => Math.round(track.scrollLeft / track.clientWidth);
    const mark = () => dots.forEach((d, i) => d.setAttribute("aria-current", i === at()));
    const go = i => track.scrollTo({ left: ((i + slides.length) % slides.length) * track.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    $("[data-prev]").onclick = () => go(at() - 1);
    $("[data-next]").onclick = () => go(at() + 1);
    dots.forEach((d, i) => { d.onclick = () => go(i); });
    track.addEventListener("scroll", mark, { passive: true }); mark();
  },
  shop() {
    const form = $("#filters"), f = form.elements;
    const pick = (k, ok) => ok.includes(params.get(k)) ? params.get(k) : "";
    const saved = params.get("saved") === "1";
    f.cat.value = pick("cat", Object.keys(CATS)); f.style.value = pick("style", STYLES); f.offer.value = pick("offer", Object.keys(OFFERS)); f.max.value = pick("max", ["499", "999", "1499"]);
    $("#sort").value = pick("sort", ["low", "high", "off"]);
    let q = (params.get("q") || "").trim();
    const draw = () => {
      const state = { cat: f.cat.value, style: f.style.value, offer: f.offer.value, max: f.max.value, sort: $("#sort").value, q, saved: saved ? "1" : "" };
      const qs = new URLSearchParams(Object.entries(state).filter(([, v]) => v)).toString();
      history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
      const words = q.toLowerCase().split(/\s+/).filter(Boolean);
      const list = P.filter(p => (!state.cat || p.cat === state.cat) && (!state.style || p.style === state.style) && (!state.offer || p.offer === OFFERS[state.offer]) && (!state.max || p.price <= +state.max) && (!saved || wish.has(p.id))
        && words.every(w => `${p.name} ${CATS[p.cat]} ${p.style} ${p.offer}`.toLowerCase().includes(w)));
      list.sort({ "": (a, b) => b.rating - a.rating, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, off: (a, b) => off(b) - off(a) }[state.sort]);
      $("h1").textContent = saved ? "Your wishlist" : state.offer ? OFFERS[state.offer] : state.cat ? CATS[state.cat] : state.style ? `${state.style} jewellery` : "All jewellery";
      $("#count").textContent = `${list.length} piece${list.length === 1 ? "" : "s"}${q ? ` for "${q}"` : ""}`;
      const n = [state.cat, state.style, state.offer, state.max].filter(Boolean).length;
      $("#fcount").textContent = n ? ` (${n})` : "";
      $("#results").innerHTML = list.length ? list.map(card).join("") : `<div class="empty"><p>${saved && !wish.list().some(p => find(p.id)) ? "You have not saved anything yet. Tap the heart on a piece." : "Nothing matches these filters."}</p><a class="btn" href="shop.html">Show all pieces</a></div>`;
    };
    form.addEventListener("change", draw); $("#sort").onchange = draw;
    form.addEventListener("submit", e => e.preventDefault());
    form.addEventListener("reset", () => setTimeout(() => { f.cat.value = f.style.value = f.offer.value = f.max.value = ""; q = ""; $("#q").value = ""; draw(); }));
    const toggle = $("#ftoggle");
    toggle.onclick = () => toggle.setAttribute("aria-expanded", form.classList.toggle("open"));
    addEventListener("jewel:change", () => { if (saved) draw(); });
    draw();
  },
  product() {
    const p = find(params.get("id")), root = $("#main");
    if (!p) { root.innerHTML = `<div class="wrap empty"><h1>Piece not found</h1><p>This link does not match any piece in the shop.</p><a class="btn" href="shop.html">Shop all pieces</a></div>`; return; }
    document.title = `${p.name} | Tilora`;
    const sizes = Jewel.sizes(p.cat);
    const about = { sets: "A necklace with matching earrings.", earrings: "A pair of earrings.", bangles: "Stone-set bangles or bracelet.", rings: "A fashion ring." }[p.cat];
    const finish = p.style === "Oxidised" ? "Alloy base with an oxidised silver finish." : "Alloy base with gold-tone plating.";
    const related = P.filter(x => x.id !== p.id).sort((a, b) => (b.cat === p.cat) * 2 + (b.style === p.style) - ((a.cat === p.cat) * 2 + (a.style === p.style))).slice(0, 4);
    root.innerHTML = `<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="shop.html?cat=${p.cat}">${CATS[p.cat]}</a> / <span aria-current="page">${esc(p.name)}</span></nav>
    <div class="pdp">
      <div class="shot"><button type="button" class="zoom" aria-pressed="false" aria-label="Zoom photo of ${esc(p.name)}">${photo(p, false)}</button><p class="hint">Tap the photo to zoom</p></div>
      <div class="info">
        <p class="kicker">${p.style} / ${CATS[p.cat]}</p><h1>${esc(p.name)}</h1>
        <p class="stars">${rating(p)} sample rating</p>${price(p)}<p class="meta">Sample price, all taxes included.</p>
        ${p.offer ? `<div class="offerbox">${I.tag}<div><b>${p.offer}</b><p>${p.offer === "Buy 1 get 1" ? "Add any two Buy 1 get 1 pieces. The lower priced one is free." : "Add any three Buy 3 at 999 pieces and pay \u20B9999 for the three."} <a href="shop.html?offer=${p.offer === "Buy 1 get 1" ? "bogo" : "b3"}">See all</a></p></div></div>` : ""}
        ${sizes.length ? `<fieldset class="sizes"><legend>${p.cat === "rings" ? "Ring size (Indian)" : "Bangle size (inches)"}</legend><div class="chips">${sizes.map(s => `<label><input type="radio" name="size" value="${s}"><span>${s}</span></label>`).join("")}</div><p class="err" id="size-err" role="alert"></p></fieldset>` : ""}
        <div class="buy"><button type="button" class="btn" id="add">Add to cart</button><button type="button" class="btn line-b" id="now">Buy now</button>${heartBtn(p)}</div>
        <form class="pin" id="pinf" novalidate><label for="pin">Check delivery to your PIN code</label><div><input id="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code" placeholder="682001"><button class="btn line-b">Check</button></div><p id="pinout" role="status"></p></form>
        <details open><summary>About this piece</summary><p>${about} ${finish} Imitation jewellery, not real gold or gemstones. Sample description.</p></details>
        <details><summary>Care</summary><p>Wipe with a soft dry cloth after use. Keep away from water and perfume. Store each piece in its own pouch.</p></details>
        <details><summary>Exchange (sample policy)</summary><p>Unused pieces with tags can be exchanged within 7 days at the shop. Earrings are not exchanged for hygiene.</p></details>
        <p><a class="wa" target="_blank" rel="noopener" href="${esc(Kit.waUrl(`Hello Tilora, I want to ask about ${p.name} (${p.id}).`))}">Ask about this piece on WhatsApp</a></p>
      </div></div>
    <section class="sec"><div class="head"><h2>You may also like</h2></div><div class="grid">${related.map(card).join("")}</div></section></div>`;
    const zoom = $(".zoom");
    zoom.onclick = e => { const r = zoom.getBoundingClientRect(); if (e.detail) $("img", zoom).style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; zoom.setAttribute("aria-pressed", zoom.classList.toggle("in")); };
    const size = () => {
      if (!sizes.length) return "";
      const v = $('input[name="size"]:checked')?.value;
      $("#size-err").textContent = v ? "" : "Please choose a size first.";
      if (!v) $('input[name="size"]').focus();
      return v || null;
    };
    $("#add").onclick = () => { const s = size(); if (s !== null) addToBag(p.id, s); };
    $("#now").onclick = () => { const s = size(); if (s !== null) { bag.add(p.id, s); location.href = "bag.html"; } };
    $("#pinf").onsubmit = e => { e.preventDefault(); const r = Jewel.pin($("#pin").value.trim()), o = $("#pinout"); o.textContent = r.text; o.className = r.ok ? "ok" : "err"; };
  },
  bag() {
    const form = $("#checkout"), view = $("#cart");
    let placed = false;
    const draw = () => {
      if (placed) return;
      const lines = bag.lines();
      $("#empty").hidden = !!lines.length; view.hidden = !lines.length;
      $("#lines").innerHTML = lines.map(lineHtml).join("");
      $("#progs").innerHTML = progress();
      $("#sums").innerHTML = sums();
    };
    const f = form.elements;
    const mode = () => { const d = f.mode.value === "Home delivery"; $("#addr").hidden = !d; f.Address.disabled = !d; $("#pinout").textContent = ""; };
    form.addEventListener("change", e => { if (e.target.name === "mode") mode(); });
    mode();
    form.addEventListener("submit", e => {
      e.preventDefault();
      const delivery = f.mode.value === "Home delivery", code = f.PIN.value.trim(), check = Jewel.pin(code);
      if (delivery && !check.ok) { $("#pinout").textContent = check.text; $("#pinout").className = "err"; f.PIN.focus(); return; }
      const t = bag.totals();
      placed = true;
      const record = Jewel.placeOrder({ Name: f.Name.value.trim(), Phone: f.Phone.value, PIN: code, "Receive by": delivery ? "Home delivery" : "Collect from the shop", ...(delivery ? { Address: f.Address.value.trim() } : {}), ...(t.save ? { "Offer saving": inr(t.save) } : {}) });
      if (!record) { placed = false; draw(); return; }
      $("#cart-side").hidden = true; $("h1").textContent = "Thank you";
      const box = Kit.confirm(form, record, { title: "Order placed (demo)", text: "Keep the reference. Use it with your phone number to track the order. No payment has been taken.", again: "Continue shopping" });
      box.querySelector("button").onclick = () => { location.href = "shop.html"; };
      box.querySelector(".kit-actions").insertAdjacentHTML("afterbegin", `<a class="btn" href="track.html?ref=${encodeURIComponent(record.ref)}">Track this order</a>`);
      view.classList.add("placed");
    });
    addEventListener("jewel:change", draw);
    draw();
  },
  track() {
    const form = $("#trackf"), out = $("#result");
    const show = () => {
      const r = Jewel.track(form.elements.ref.value, form.elements.phone.value);
      if (!r) { out.innerHTML = `<p class="err">No order found. Check the reference and the phone number used at checkout.</p>`; return; }
      const delivery = r.data["Receive by"] === "Home delivery";
      const steps = [["Order received", "We have your order."], ["Confirmed by shop", "Stock checked and packing."], [delivery ? "Delivered" : "Collected", delivery ? "Handed over at your address." : "Picked up at the shop."]];
      const at = { New: 0, Confirmed: 1, Done: 2 }[r.status] ?? -1;
      out.innerHTML = `<div class="panel"><h2>Order ${esc(r.ref)}</h2><p class="meta">Placed ${esc(new Date(r.at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }))}</p>
        ${at < 0 ? `<p class="err">This order was cancelled.</p>` : `<ol class="steps">${steps.map(([t, d], i) => `<li class="${i <= at ? "on" : ""}"${i === at ? ' aria-current="step"' : ""}><b>${t}</b><span>${i <= at ? d : "Not yet"}</span></li>`).join("")}</ol>`}
        <p><b>Items</b><br>${esc(r.data.Items)}</p><p><b>Sample total</b><br>${esc(r.data["Sample total"])}</p>
        <a class="btn line-b" target="_blank" rel="noopener" href="${esc(Kit.waUrl(`Hello Tilora, I have a question about order ${r.ref}.`))}">Ask on WhatsApp</a></div>`;
    };
    form.addEventListener("submit", e => { e.preventDefault(); show(); });
    form.elements.ref.value = params.get("ref") || "";
  },
  offers() {
    const draw = () => { $("#progs").innerHTML = progress(); const s = bag.totals().save; $("#saving").textContent = s ? `You are saving ${inr(s)} on what is in your cart.` : ""; };
    $("#rail-b3").innerHTML = P.filter(p => p.offer === OFFERS.b3).map(card).join("");
    $("#rail-bogo").innerHTML = P.filter(p => p.offer === OFFERS.bogo).map(card).join("");
    addEventListener("jewel:change", draw); draw();
  },
  visit() {
    const form = $("#visitf");
    form.elements.Date.min = Kit.isoDay(0); form.elements.Date.max = Kit.isoDay(60);
    form.elements.Time.innerHTML = `<option value="">Choose a time</option>` + Jewel.SLOTS.map(s => `<option>${s}</option>`).join("");
    Kit.form(form, { kind: "visit", title: "Visit requested", text: "The shop will confirm the time by phone or WhatsApp.", again: "Book another visit" });
  },
  owner() {
    Kit.owner($("#owner"), { title: "Tilora owner view", summary: list => `<div><b>${list.filter(r => r.kind === "order" && (r.status === "New" || r.status === "Confirmed")).length}</b><span>Open orders</span></div>` });
  }
};

chrome();
pages[page]?.();
counts();
addEventListener("jewel:change", () => { counts(); if ($("#drawer").open) drawDrawer(); });
addEventListener("storage", () => dispatchEvent(new CustomEvent("jewel:change")));
})();
