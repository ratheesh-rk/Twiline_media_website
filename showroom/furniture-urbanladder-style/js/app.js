/* Woodlane — layout, cart (localStorage), pages. No dependencies. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const byId = id => PRODUCTS.find(p => p.id === +id);
const qs = new URLSearchParams(location.search);
const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.7-.7-.7-2.7z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  ret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>'
};
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };
let cart = store.get("wl_cart", []), wish = store.get("wl_wish", []);
const saveCart = () => { store.set("wl_cart", cart); renderCart(); };
function addToCart(id, ci = 0, q = 1) {
  const p = byId(id); const e = cart.find(l => l.id === id && l.ci === ci); e ? e.q += q : cart.push({ id, ci, q });
  saveCart(); toast(`${p.name} added to cart`); openCart();
}
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(w => w !== id) : [...wish, id]; store.set("wl_wish", wish);
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle("on", wish.includes(id))); $("#wc").textContent = wish.length || "";
}
function card(p) {
  return `<article class="card"><a class="im" href="product.html?id=${p.id}" aria-label="${p.name}">${p.tag ? `<span class="tg">${p.tag}</span>` : ""}${uimg(p)}</a>
    <button class="wish ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save ${p.name}">${I.heart}</button>
    <button class="qa" data-add="${p.id}" style="border:0">Add to cart</button>
    <a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
    <div class="pr"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><em>${pct(p)}% off</em></div>
    <div class="dots">${p.cols.map(c => `<i style="background:${c}"></i>`).join("")}</div></article>`;
}

function layout() {
  const cat = qs.get("cat"), page = document.body.dataset.page;
  $("#bar").innerHTML = `<div class="wrap"><a href="help.html#contact">Find a store</a><span class="mid">Free delivery above ₹20,000 · Pay on delivery · <a href="shop.html?sale=1"><u>See the sale</u></a></span><span class="r"><a href="help.html">Help</a></span></div>`;
  $("#hdr").innerHTML = `<div class="wrap row1"><a class="logo" href="index.html"><i></i><span>wood<br>lane</span></a>
    <a class="lnk" href="visit.html?type=design">Free consultation</a><a class="lnk" href="track.html">Order status</a><a class="lnk" href="help.html">Help</a>
    <form class="search" action="shop.html" role="search">${I.search}<input name="q" placeholder="Search" aria-label="Search" style="margin-left:8px" value="${(qs.get("q") || "").replace(/"/g, "&quot;")}"></form>
    <div class="ics"><button class="ic" aria-label="Wishlist">${I.heart}<span class="cnt" id="wc"></span></button><button class="ic" id="cbtn" aria-label="Cart">${I.cart}<span class="cnt" id="cc"></span></button></div></div>
    <nav class="row2" aria-label="Categories"><div class="wrap"><a href="shop.html?tag=new">New Arrivals</a><a href="shop.html?sale=1">Deal Zone</a>${CATEGORIES.map(c => `<a href="shop.html?cat=${c.id}" class="${page === "shop" && cat === c.id ? "on" : ""}">${c.name}</a>`).join("")}<a href="visit.html">Book a visit</a></div></nav>`;
  $("#ftr").innerHTML = `<div class="wrap"><div class="ftr-g"><div><a class="logo" href="index.html"><i></i><span>wood<br>lane</span></a><p style="margin-top:14px;font-size:14px;max-width:32ch">Modern furniture, delivered and assembled at home. Demo website, not a real store.</p></div>
    <div><h5>Shop</h5><ul>${CATEGORIES.slice(0, 5).map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
    <div><h5>Support</h5><ul><li><a href="track.html">Track order</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#care">Assembly</a></li><li><a href="help.html#contact">Contact</a></li></ul></div>
    <div><h5>Services</h5><ul><li><a href="visit.html?type=design">Home interiors</a></li></ul></div>
    <div><h5>Company</h5><ul><li><a href="help.html#about">About</a></li><li><a href="help.html#contact">Stores</a></li></ul></div></div>
    <div class="sm"><span>© 2026 Woodlane Demo</span></div></div>`;
  document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" aria-label="Cart"><header><h3>Your cart</h3><button class="ic" id="cclose" aria-label="Close">✕</button></header><div class="lines" id="lines"></div><footer id="cf"></footer></aside><div class="toast" id="toast" role="status"></div>`);
  $("#cbtn").onclick = openCart; $("#cclose").onclick = closeCart; $("#scrim").onclick = closeCart;
  document.addEventListener("keydown", e => e.key === "Escape" && closeCart()); $("#wc").textContent = wish.length || "";
  document.addEventListener("click", e => { const a = e.target.closest("[data-add]"), w = e.target.closest("[data-wish]"); if (a) addToCart(+a.dataset.add); if (w) toggleWish(+w.dataset.wish); });
  renderCart();
}
const openCart = () => document.body.classList.add("cart-open"), closeCart = () => document.body.classList.remove("cart-open");
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1900); }
function renderCart() {
  const n = cart.reduce((s, l) => s + l.q, 0), tot = cart.reduce((s, l) => s + byId(l.id).price * l.q, 0), mrp = cart.reduce((s, l) => s + byId(l.id).mrp * l.q, 0);
  $("#cc").textContent = n || "";
  $("#lines").innerHTML = cart.length ? cart.map((l, i) => { const p = byId(l.id);
    return `<div class="line"><div class="th">${uimg(p)}</div><div><h4>${p.name}</h4><div class="m"><i style="background:${p.cols[l.ci]}"></i>${p.cn[l.ci]}</div>
    <div class="row"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div><b>${inr(p.price * l.q)}</b></div><button class="rm" data-rm="${i}">Remove</button></div></div>`; }).join("")
    : `<p style="padding:70px 0;text-align:center;color:var(--muted)">Your cart is empty.<br><br><a class="btn btn-p" style="display:inline-block" href="shop.html">Start shopping</a></p>`;
  $("#cf").style.display = cart.length ? "" : "none";
  $("#cf").innerHTML = `<div class="tot"><span>Total</span><span>${inr(tot)}</span></div><div class="sv">You save ${inr(mrp - tot)} on this order</div><button class="btn btn-p" style="width:100%" id="co">Checkout</button>`;
  $$("[data-q]").forEach(b => b.onclick = () => { const l = cart[+b.dataset.q]; l.q += +b.dataset.d; if (l.q < 1) cart.splice(+b.dataset.q, 1); saveCart(); });
  $$("[data-rm]").forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); });
  const co = $("#co"); if (co) co.onclick = () => { location.href = "checkout.html"; };
}

const pages = {
  home() {
    const sl = [["images/h-warm.jpg", "Year-end sale", "Full House <em>Fiesta</em><br>up to 42% off", "#6a1b22", "shop.html?sale=1"], ["images/h-bed.jpg", "Bedroom edit", "Beds &amp; storage<br>from <em>₹9,999</em>", "#2f3e46", "shop.html?cat=bedroom"], ["images/h-living.jpg", "New arrivals", "Sofas made for<br><em>real living</em>", "#7a3b12", "shop.html?cat=sofas"]];
    $("#hs").innerHTML = sl.map((s, i) => `<div class="slide ${i ? "" : "on"}"><img src="${s[0]}" alt="" ${i ? 'loading="lazy"' : ""}><div class="pn" style="background:${s[3]}"><small>${s[1]}</small><h2>${s[2]}</h2><a class="pill" href="${s[4]}">Shop now</a></div></div>`).join("");
    $("#hd").innerHTML = sl.map((_, i) => `<button class="${i ? "" : "on"}" aria-label="Slide ${i + 1}"></button>`).join("");
    let cur = 0, tm; const go = n => { cur = (n + sl.length) % sl.length; $$(".slide").forEach((s, i) => s.classList.toggle("on", i === cur)); $$("#hd button").forEach((d, i) => d.classList.toggle("on", i === cur)); };
    const auto = () => { clearInterval(tm); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) tm = setInterval(() => go(cur + 1), 5200); }; auto(); $$("#hd button").forEach((d, i) => d.onclick = () => { go(i); auto(); });
    const tiles = [["Sofas", 1, "sofas"], ["Sofa sets", 17, "sofas"], ["Coffee tables", 7, "living"], ["Beds", 9, "bedroom"], ["Wardrobes", 12, "bedroom"], ["TV units", 13, "living"], ["Lounge chairs", 3, "living"], ["Dining sets", 6, "dining"], ["Dining chairs", 4, "dining"], ["Study tables", 8, "study"], ["Bookshelves", 11, "storage"], ["Consoles", 19, "storage"], ["Floor lamps", 14, "lighting"], ["Rugs", 16, "lighting"], ["Stools", 5, "dining"]];
    $("#cats").innerHTML = `<a class="cat new" href="shop.html?tag=new"><div class="t">New</div>Latest arrivals</a>` + tiles.map(t => `<a class="cat" href="shop.html?cat=${t[2]}"><div class="t">${uimg(byId(t[1]))}</div>${t[0]}</a>`).join("");
    $("#best").innerHTML = [1, 6, 11, 4, 8, 14].map(id => card(byId(id))).join("");
    $("#new").innerHTML = [17, 9, 3, 14, 20, 18].map(id => card(byId(id))).join("");
  },
  shop() {
    const st = { cat: qs.get("cat") || "", mat: "", price: "", sort: "r", sale: !!qs.get("sale"), tag: qs.get("tag") || "", q: (qs.get("q") || "").toLowerCase() };
    $("#cat").innerHTML = `<option value="">All categories</option>` + CATEGORIES.map(c => `<option value="${c.id}" ${st.cat === c.id ? "selected" : ""}>${c.name}</option>`).join("");
    $("#mat").innerHTML = `<option value="">Material</option>` + MATERIALS.map(m => `<option>${m}</option>`).join("");
    const draw = () => {
      let l = PRODUCTS.filter(p => (!st.cat || p.cat === st.cat) && (!st.mat || p.mat === st.mat) && (!st.sale || pct(p) >= 38) && (!st.tag || p.tag === "New") && (!st.q || (p.name + p.cat + p.mat).toLowerCase().includes(st.q)) &&
        (!st.price || (st.price === "a" ? p.price < 10000 : st.price === "b" ? p.price >= 10000 && p.price < 25000 : p.price >= 25000)));
      if (st.sort === "lo") l.sort((a, b) => a.price - b.price); if (st.sort === "hi") l.sort((a, b) => b.price - a.price); if (st.sort === "r") l.sort((a, b) => b.r - a.r);
      const t = st.q ? `Results for “${qs.get("q")}”` : st.sale ? "Deal Zone" : st.tag ? "New Arrivals" : st.cat ? CATEGORIES.find(c => c.id === st.cat).name : "All furniture";
      $("#title").textContent = t; $("#crumb").textContent = t; $("#ct").textContent = `${l.length} products`;
      $("#plist").innerHTML = l.length ? l.map(card).join("") : `<p class="empty">No products found. Try changing the filters.</p>`;
      $$("#price .fb").forEach(b => b.classList.toggle("on", b.dataset.p === st.price));
    };
    $("#cat").onchange = e => { st.cat = e.target.value; st.sale = false; st.tag = ""; draw(); }; $("#mat").onchange = e => { st.mat = e.target.value; draw(); };
    $("#sort").onchange = e => { st.sort = e.target.value; draw(); };
    $$("#price .fb").forEach(b => b.onclick = () => { st.price = st.price === b.dataset.p ? "" : b.dataset.p; draw(); }); draw();
  },
  product() {
    const p = byId(qs.get("id")) || PRODUCTS[0]; document.title = `${p.name} — Woodlane`;
    const c = CATEGORIES.find(x => x.id === p.cat); $("#crumb").innerHTML = `<a href="shop.html?cat=${c.id}">${c.name}</a> / ${p.name}`;
    let ci = 0, q = 1;
    $("#gal").innerHTML = `<div class="g m">${uimg(p)}</div><div class="g z1">${uimg(p)}</div><div class="g z2">${uimg(p)}</div><div class="g z3 m">${uimg(p)}</div>`;
    $("#info").innerHTML = `<h1>${p.name}</h1><div class="rr">${p.mat}</div>
      <div class="pbox"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><em>${pct(p)}% off</em></div><div class="tax">Inclusive of all taxes</div>
      <div class="lab">Colour: <span id="cn"></span></div><div class="sw" id="sw">${p.cols.map((x, i) => `<button data-i="${i}" style="background:${x}" aria-label="${p.cn[i]}"></button>`).join("")}</div>
      <div class="buy"><div class="qty"><button id="qm" aria-label="Less">−</button><span id="q">1</span><button id="qp" aria-label="More">+</button></div><button class="btn btn-o" id="add">Add to cart</button><button class="btn btn-p" id="now">Buy now</button></div>
      <div class="acc"><details open><summary>Product details</summary><p>Made with ${p.mat.toLowerCase()} and finished for everyday use. Flat-packed and assembled by our carpenters at your home, free of cost.</p></details>
      <details><summary>Dimensions &amp; materials</summary><p>Full dimension drawing and material list are available on request. Colours may vary slightly by screen.</p></details>
      <details><summary>Delivery, assembly &amp; returns</summary><p>Delivery time and charge depend on your PIN code. Assembly is included. 10-day returns on eligible items.</p></details></div>`;
    const d = () => { $("#q").textContent = q; $("#cn").textContent = p.cn[ci]; $$("#sw button").forEach((b, i) => b.classList.toggle("on", i === ci)); };
    $$("#sw button").forEach(b => b.onclick = () => { ci = +b.dataset.i; d(); });
    $("#qm").onclick = () => { q = Math.max(1, q - 1); d(); }; $("#qp").onclick = () => { q = Math.min(10, q + 1); d(); };
    $("#add").onclick = () => addToCart(p.id, ci, q); $("#now").onclick = () => { addToCart(p.id, ci, q); location.href = "checkout.html"; };
    $("#rel").innerHTML = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).concat(PRODUCTS.filter(x => x.cat !== p.cat)).slice(0, 5).map(card).join("");
    d();
  }
};
layout(); pages[document.body.dataset.page]?.();
