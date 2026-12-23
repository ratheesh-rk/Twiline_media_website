/* Nivasa — layout, cart (localStorage), pages. No dependencies. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const byId = id => PRODUCTS.find(p => p.id === +id);
const qs = new URLSearchParams(location.search);
const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0M10 20v-5h4v5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  ret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>'
};
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };
let cart = store.get("nv_cart", []), wish = store.get("nv_wish", []);
const saveCart = () => { store.set("nv_cart", cart); renderCart(); };
function addToCart(id, col, q = 1) {
  const p = byId(id); col = col || p.cols[0];
  const e = cart.find(l => l.id === id && l.col === col); e ? e.q += q : cart.push({ id, col, q });
  saveCart(); toast(`Added to cart: ${p.name.split(" ").slice(0, 3).join(" ")}`); openCart();
}
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(w => w !== id) : [...wish, id]; store.set("nv_wish", wish);
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle("on", wish.includes(id))); $("#wc").textContent = wish.length || "";
}
function card(p) {
  return `<article class="card"><a class="im" href="product.html?id=${p.id}" aria-label="${p.name}"><span class="off">${pct(p)}% OFF</span>${pimg(p)}</a>
    <button class="wish ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save">${I.heart}</button>
    <div class="bd"><span class="br">${p.brand}</span><a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
    <div class="pr"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><em>${pct(p)}% off</em></div>
    <button class="add" data-add="${p.id}">Add to cart</button></div></article>`;
}

function layout() {
  const cat = qs.get("cat"), page = document.body.dataset.page;
  $("#promo").innerHTML = "Free delivery above ₹5,000 in Bengaluru, Kerala and Tamil Nadu · Pay on delivery";
  $("#util").innerHTML = `<div class="wrap"><a href="visit.html">Book a studio visit</a><a href="track.html">Order status</a><a href="help.html#contact">Contact us</a><a class="hot" href="shop.html?sale=1">Current offers</a></div>`;
  $("#hdr").innerHTML = `<div class="wrap hdr-row"><a class="logo" href="index.html">niv<i>asa</i></a>
    <form class="search" action="shop.html" role="search">${I.search}<input name="q" placeholder="Search for sofas, beds, lamps…" aria-label="Search" value="${(qs.get("q") || "").replace(/"/g, "&quot;")}"></form>
    <div class="acts">
      <a class="act" href="help.html#contact">${I.store}<span class="l">Stores</span></a>
      <button class="act" aria-label="Wishlist">${I.heart}<span class="l">Wishlist</span><span class="cnt" id="wc"></span></button>
      <button class="act" id="cbtn" aria-label="Cart">${I.cart}<span class="l">Cart</span><span class="cnt" id="cc"></span></button></div></div>
    <nav class="cats" aria-label="Categories"><div class="wrap">
      ${CATEGORIES.map(c => `<div class="it"><a href="shop.html?cat=${c.id}" class="${page === "shop" && cat === c.id ? "on" : ""}">${c.name}</a>
        <div class="mega"><div class="wrap"><div><h5>${c.name}</h5>${c.subs.slice(0, 3).map(s => `<a href="shop.html?cat=${c.id}">${s}</a>`).join("")}</div>
        <div><h5>More</h5>${c.subs.slice(3).concat(["Bestsellers"]).map(s => `<a href="shop.html?cat=${c.id}">${s}</a>`).join("")}</div>
        <div><h5>Shop by price</h5><a href="shop.html?cat=${c.id}">Under ₹5,000</a><a href="shop.html?cat=${c.id}">₹5,000 – ₹15,000</a><a href="shop.html?cat=${c.id}">Above ₹15,000</a></div>
        <div><h5>Offers</h5><a href="shop.html?sale=1">Current offers</a><a href="shop.html?sale=1">New arrivals</a><a href="shop.html?sale=1">Clearance</a></div>
        <div class="pic"><img src="images/n${String(PRODUCTS.find(p => p.cat === c.id).id).padStart(2, "0")}.jpg" alt=""></div></div></div></div>`).join("")}
      <div class="it"><a href="shop.html?sale=1" style="color:var(--pink)">Sale</a></div></div></nav>`;
  $("#ftr").innerHTML = `<div class="wrap"><div class="ftr-g"><div><a class="logo" href="index.html">niv<i style="color:var(--orange);font-style:normal">asa</i></a><p style="margin-top:12px;font-size:14px;max-width:32ch">Furniture and home things for every room. Demo website, not a real store.</p></div>
    <div><h5>Shop</h5><ul>${CATEGORIES.slice(0, 5).map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
    <div><h5>Help</h5><ul><li><a href="track.html">Track order</a></li><li><a href="help.html#returns">Returns &amp; refunds</a></li><li><a href="help.html#care">Assembly</a></li><li><a href="help.html#contact">FAQs</a></li></ul></div>
    <div><h5>Company</h5><ul><li><a href="help.html#about">About us</a></li></ul></div>
    <div><h5>Studios</h5><ul><li><a href="help.html#contact">Bengaluru</a></li><li><a href="help.html#contact">Kochi</a></li><li><a href="help.html#contact">Coimbatore</a></li></ul></div></div>
    <div class="sm"><span>© 2026 Nivasa Demo</span></div></div>`;
  document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" aria-label="Cart"><header><h3>My cart</h3><button class="act" id="cclose" aria-label="Close" style="min-width:40px;height:40px">✕</button></header><div class="lines" id="lines"></div><footer id="cf"></footer></aside><div class="toast" id="toast" role="status"></div>`);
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
    return `<div class="line"><div class="th">${pimg(p)}</div><div><h4>${p.name}</h4><div class="m">${p.brand} · ${l.col}</div>
    <div class="row"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div><b>${inr(p.price * l.q)}</b></div><button class="rm" data-rm="${i}">Remove</button></div></div>`; }).join("")
    : `<p style="padding:70px 0;text-align:center;color:var(--muted)">Your cart is empty.<br><br><a class="btn btn-p" style="display:inline-block" href="shop.html">Start shopping</a></p>`;
  $("#cf").style.display = cart.length ? "" : "none";
  $("#cf").innerHTML = `<div class="tot"><span>Total</span><span>${inr(tot)}</span></div><div class="sv">You save ${inr(mrp - tot)} on this order</div><button class="btn btn-p" style="width:100%" id="co">Proceed to checkout</button>`;
  $$("[data-q]").forEach(b => b.onclick = () => { const l = cart[+b.dataset.q]; l.q += +b.dataset.d; if (l.q < 1) cart.splice(+b.dataset.q, 1); saveCart(); });
  $$("[data-rm]").forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); });
  const co = $("#co"); if (co) co.onclick = () => { location.href = "checkout.html"; };
}

const pages = {
  home() {
    const slides = [
      ["images/s-living.jpg", "Year-end sale", "Up to 45% off sofas and more", "Pay on delivery or at the studio", "#b3155a", "shop.html?cat=sofas", "Shop sofas"],
      ["images/s-bedroom.jpg", "Bedroom edit", "Beds & storage from ₹9,999", "Hydraulic beds · 5-year warranty", "#14283c", "shop.html?cat=beds", "Shop beds"],
      ["images/s-warm.jpg", "New arrivals", "Lighting & décor that glows", "Floor lamps from ₹2,299", "#0f6b5a", "shop.html?cat=lighting", "Shop lighting"]];
    $("#slides").innerHTML = slides.map((s, i) => `<div class="slide ${i ? "" : "on"}" style="background:${s[4]}"><div class="tx"><small>${s[1]}</small><h2>${s[2]}</h2><p>${s[3]}</p><a class="sbtn" href="${s[5]}">${s[6]}</a></div><img src="${s[0]}" alt="" ${i ? 'loading="lazy"' : ""}></div>`).join("");
    $("#dots").innerHTML = slides.map((_, i) => `<button class="${i ? "" : "on"}" aria-label="Slide ${i + 1}"></button>`).join("");
    let cur = 0, timer; const go = n => { cur = (n + slides.length) % slides.length; $$(".slide").forEach((s, i) => s.classList.toggle("on", i === cur)); $$("#dots button").forEach((d, i) => d.classList.toggle("on", i === cur)); };
    const auto = () => { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => go(cur + 1), 5200); }; auto();
    $("#sl").onclick = () => { go(cur - 1); auto(); }; $("#sr").onclick = () => { go(cur + 1); auto(); }; $$("#dots button").forEach((d, i) => d.onclick = () => { go(i); auto(); });
    const cg = [["Sofas", 1, "sofas"], ["Armchairs", 3, "sofas"], ["Dining", 6, "tables"], ["Beds", 9, "beds"], ["Storage", 12, "storage"], ["Lighting", 14, "lighting"], ["Rugs", 16, "decor"], ["Bedding", 18, "furnish"]];
    $("#cg").innerHTML = cg.map(c => `<a class="cg" href="shop.html?cat=${c[2]}"><div class="t">${pimg(byId(c[1]))}</div>${c[0]}</a>`).join("");
    const bt = { Furniture: [["Teaksmith", 6, "See the range"], ["Mintleaf", 1, "See the range"], ["Oakline", 7, "See the range"], ["Spaceform", 8, "See the range"], ["Kaveri Living", 16, "See the range"]],
      Mattresses: [["Mintleaf", 9, "See the range"], ["Kaveri Living", 10, "See the range"], ["Nilgiri Home", 12, "See the range"], ["Oakline", 11, "See the range"], ["Spaceform", 13, "See the range"]],
      Home: [["Nilgiri Home", 14, "See the range"], ["Kaveri Living", 21, "See the range"], ["Oakline", 22, "See the range"], ["Mintleaf", 18, "See the range"], ["Nilgiri Home", 15, "See the range"]] };
    const drawB = k => { $("#brands").innerHTML = bt[k].map(b => `<a class="brand" href="shop.html">${pimg(byId(b[1]))}<span class="bn">${b[0]}</span><span class="bt"><span>${b[2]}</span><span class="go">›</span></span></a>`).join(""); $$("#tabs .tab").forEach(t => t.classList.toggle("on", t.dataset.k === k)); };
    $("#tabs").innerHTML = Object.keys(bt).map(k => `<button class="tab" data-k="${k}">${k}</button>`).join(""); $$("#tabs .tab").forEach(t => t.onclick = () => drawB(t.dataset.k)); drawB("Furniture");
    $("#deals").innerHTML = [1, 6, 9, 12, 14, 3].map(id => card(byId(id))).join("");
    $("#best").innerHTML = [11, 8, 2, 4, 20, 21].map(id => card(byId(id))).join("");
  },
  shop() {
    const st = { cats: new Set(qs.get("cat") ? [qs.get("cat")] : []), brands: new Set(), max: 60000, disc: 0, sort: "r", sale: !!qs.get("sale"), q: (qs.get("q") || "").toLowerCase() };
    const fcat = $("#fc"), fbr = $("#fb");
    fcat.innerHTML = CATEGORIES.map(c => `<label><input type="checkbox" value="${c.id}" ${st.cats.has(c.id) ? "checked" : ""}>${c.name}<span class="c">${PRODUCTS.filter(p => p.cat === c.id).length}</span></label>`).join("");
    fbr.innerHTML = BRANDS.map(b => `<label><input type="checkbox" value="${b}">${b}</label>`).join("");
    const draw = () => {
      let l = PRODUCTS.filter(p => (!st.cats.size || st.cats.has(p.cat)) && (!st.brands.size || st.brands.has(p.brand)) && p.price <= st.max && pct(p) >= st.disc && (!st.q || (p.name + p.brand + p.cat).toLowerCase().includes(st.q)));
      if (st.sort === "lo") l.sort((a, b) => a.price - b.price); if (st.sort === "hi") l.sort((a, b) => b.price - a.price); if (st.sort === "d") l.sort((a, b) => pct(b) - pct(a)); if (st.sort === "r") l.sort((a, b) => b.r - a.r);
      const t = st.q ? `Results for “${qs.get("q")}”` : st.sale ? "Sale" : st.cats.size === 1 ? CATEGORIES.find(c => c.id === [...st.cats][0]).name : "All furniture & décor";
      $("#title").textContent = t; $("#crumb").textContent = t; $("#cnt").textContent = `(${l.length} products)`; $("#mx").textContent = inr(st.max);
      $("#plist").innerHTML = l.length ? l.map(card).join("") : `<p class="empty">No products found. Try removing a filter.</p>`;
      $("#chips").innerHTML = [...st.cats].map(c => `<button data-c="${c}">${CATEGORIES.find(x => x.id === c).name} ✕</button>`).concat([...st.brands].map(b => `<button data-b="${b}">${b} ✕</button>`)).join("");
      $$("#chips [data-c]").forEach(b => b.onclick = () => { st.cats.delete(b.dataset.c); $$("#fc input").forEach(i => i.checked = st.cats.has(i.value)); draw(); });
      $$("#chips [data-b]").forEach(b => b.onclick = () => { st.brands.delete(b.dataset.b); $$("#fb input").forEach(i => i.checked = st.brands.has(i.value)); draw(); });
    };
    $$("#fc input").forEach(i => i.onchange = () => { i.checked ? st.cats.add(i.value) : st.cats.delete(i.value); draw(); });
    $$("#fb input").forEach(i => i.onchange = () => { i.checked ? st.brands.add(i.value) : st.brands.delete(i.value); draw(); });
    $("#pr").oninput = e => { st.max = +e.target.value; draw(); };
    $$("#fd input").forEach(i => i.onchange = () => { st.disc = +i.value; draw(); });
    $("#sort").onchange = e => { st.sort = e.target.value; draw(); };
    $("#ft").onclick = () => $(".filters").classList.toggle("open"); draw();
  },
  product() {
    const p = byId(qs.get("id")) || PRODUCTS[0]; document.title = `${p.name} — Nivasa`;
    const c = CATEGORIES.find(x => x.id === p.cat); $("#crumb").innerHTML = `<a href="shop.html?cat=${c.id}">${c.name}</a> / ${p.name}`;
    const src = `images/n${String(p.id).padStart(2, "0")}.jpg`; let col = p.cols[0], q = 1;
    const views = ["center", "15% 20%", "85% 80%"];
    $("#thumbs").innerHTML = views.map((v, i) => `<button data-i="${i}" aria-label="View ${i + 1}"><img src="${src}" style="object-position:${v};transform:scale(${i ? 1.8 : 1});transform-origin:${v}" alt=""></button>`).join("");
    const sv = i => { $("#mainim").innerHTML = `<img src="${src}" alt="${p.name}" style="object-position:${views[i]};transform:scale(${i ? 1.8 : 1});transform-origin:${views[i]}">`; $$("#thumbs button").forEach((b, k) => b.classList.toggle("on", k === i)); };
    $$("#thumbs button").forEach(b => b.onclick = () => sv(+b.dataset.i)); sv(0);
    $("#info").innerHTML = `<span class="br">${p.brand}</span><h1>${p.name}</h1>
      <div class="pbox"><b>${inr(p.price)}</b><s>MRP ${inr(p.mrp)}</s><em>${pct(p)}% off</em></div><div class="tax">Inclusive of all taxes</div>
      <div class="ob"><h4>Buying from us</h4><ul><li>Pay on delivery by cash or UPI, or pay at a studio</li><li>Carpenter assembly included on furniture</li><li>10-day returns on unused items</li></ul></div>
      <div class="lab">Colour: <span id="cn" style="font-weight:600;color:var(--muted)"></span></div><div class="opts" id="opts">${p.cols.map(x => `<button class="opt" data-c="${x}">${x}</button>`).join("")}</div>
      <div class="buy"><div class="qty"><button id="qm" aria-label="Less">−</button><span id="q">1</span><button id="qp" aria-label="More">+</button></div><button class="btn btn-o" id="add">Add to cart</button><button class="btn btn-p" id="now">Buy now</button></div>
      <h4 style="margin-top:6px">Highlights</h4><table class="spec"><tr><td>Material</td><td>${p.mat}</td></tr><tr><td>Key features</td><td>${p.hl}</td></tr><tr><td>Warranty</td><td>1 year manufacturer warranty</td></tr><tr><td>Assembly</td><td>Carpenter assembly included</td></tr></table>`;
    const d = () => { $("#q").textContent = q; $("#cn").textContent = col; $$("#opts .opt").forEach(o => o.classList.toggle("on", o.dataset.c === col)); };
    $$("#opts .opt").forEach(o => o.onclick = () => { col = o.dataset.c; d(); });
    $("#qm").onclick = () => { q = Math.max(1, q - 1); d(); }; $("#qp").onclick = () => { q = Math.min(10, q + 1); d(); };
    $("#add").onclick = () => addToCart(p.id, col, q); $("#now").onclick = () => { addToCart(p.id, col, q); location.href = "checkout.html"; };
    $("#rel").innerHTML = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).concat(PRODUCTS.filter(x => x.cat !== p.cat)).slice(0, 5).map(card).join("");
    d();
  }
};
layout(); pages[document.body.dataset.page]?.();
