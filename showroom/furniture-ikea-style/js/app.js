/* Shared layout, cart (localStorage) and page logic. No dependencies. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const pimg = p => `<img src="images/p${String(p.id).padStart(2,"0")}.jpg" alt="${p.name} ${p.type}" loading="lazy">`;
const byId = id => PRODUCTS.find(p => p.id === +id);
const params = new URLSearchParams(location.search);

const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  ret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.7-.7-.7-2.7z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>'
};

/* ---------- storage ---------- */
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v))
};
let cart = store.get("nh_cart", []);      // [{id, color, qty}]
let wish = store.get("nh_wish", []);      // [id]
const saveCart = () => { store.set("nh_cart", cart); renderCart(); };

function addToCart(id, color, qty = 1) {
  const p = byId(id); color = color || p.colors[0];
  const ex = cart.find(l => l.id === id && l.color === color);
  ex ? ex.qty += qty : cart.push({ id, color, qty });
  saveCart(); toast(`${p.name} added to bag`); openCart();
}
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(w => w !== id) : [...wish, id];
  store.set("nh_wish", wish);
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle("on", wish.includes(id)));
  $("#wcount").textContent = wish.length || "";
}

/* ---------- card ---------- */
function cardHTML(p) {
  const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const tag = off ? `<span class="tag sale">-${off}%</span>` : p.tag ? `<span class="tag">${p.tag}</span>` : "";
  return `<article class="card">
    <a href="product.html?id=${p.id}" class="img" aria-label="${p.name} ${p.type}">${tag}${pimg(p)}</a>
    <button class="wish ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save ${p.name}">${I.heart}</button>
    <a href="product.html?id=${p.id}"><div class="nm">${p.name}</div><div class="ty">${p.type}</div></a>
    <div class="price"><b>${inr(p.price)}</b>${p.was ? `<s>${inr(p.was)}</s><span class="off">Save ${off}%</span>` : ""}</div>
    <button class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag">${I.plus}</button>
  </article>`;
}

/* ---------- layout ---------- */
function mountLayout() {
  const page = document.body.dataset.page, cat = params.get("cat");
  $("#promo").innerHTML = `<b>Free delivery</b> above ₹15,000 in Bengaluru, Kerala and Tamil Nadu &nbsp;·&nbsp; Pay on delivery`;
  $("#hdr").innerHTML = `<div class="wrap hdr-row">
      <a class="logo" href="index.html"><i></i>nordhaus</a>
      <form class="search" action="shop.html" role="search">${I.search}<input name="q" placeholder="What are you looking for?" aria-label="Search products" value="${(params.get("q") || "").replace(/"/g, "&quot;")}"></form>
      <div class="hdr-actions">
        <button class="icon-btn" aria-label="Wishlist" id="wbtn">${I.heart}<span class="badge" id="wcount"></span></button>
        <button class="icon-btn" aria-label="Open bag" id="cbtn">${I.bag}<span class="badge" id="ccount"></span></button>
      </div></div>
    <nav class="nav" aria-label="Categories"><div class="wrap">
      <a href="shop.html" class="${page === "shop" && !cat ? "on" : ""}">All products</a>
      ${CATEGORIES.map(c => `<a href="shop.html?cat=${c.id}" class="${cat === c.id ? "on" : ""}">${c.name}</a>`).join("")}
      <a href="shop.html?sale=1" class="sale">Offers</a><a href="visit.html">Book a visit</a><a href="track.html">Order status</a></div></nav>`;
  $("#ftr").innerHTML = `<div class="wrap"><div class="ftr-grid">
      <div><a class="logo" href="index.html"><i></i>nordhaus</a><p style="margin-top:12px;color:#44433f;font-size:14px;max-width:32ch">Simple, well-made furniture for everyday living. Demo website, not a real store.</p></div>
      <div><h5>Shop</h5><ul>${CATEGORIES.slice(0, 5).map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h5>Help</h5><ul><li><a href="help.html#delivery">Delivery</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#care">Assembly guides</a></li><li><a href="help.html#contact">Contact us</a></li></ul></div>
      <div><h5>Company</h5><ul><li><a href="help.html#about">About</a></li><li><a href="help.html#contact">Stores</a></li></ul></div>
    </div><div class="small"><span>© 2026 Nordhaus Demo. </span></div></div>`;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" aria-label="Shopping bag" aria-hidden="true">
      <header><h3>Your bag</h3><button class="icon-btn" id="cclose" aria-label="Close bag">✕</button></header>
      <div class="lines" id="lines"></div>
      <footer id="cfoot"></footer></aside>
    <div class="toast" id="toast" role="status"></div>`);
  $("#cbtn").onclick = openCart; $("#cclose").onclick = closeCart; $("#scrim").onclick = closeCart;
  document.addEventListener("keydown", e => e.key === "Escape" && closeCart());
  $("#wcount").textContent = wish.length || "";
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"), w = e.target.closest("[data-wish]");
    if (a) addToCart(+a.dataset.add);
    if (w) toggleWish(+w.dataset.wish);
  });
  renderCart();
}
const openCart = () => { document.body.classList.add("cart-open"); $(".drawer").setAttribute("aria-hidden", "false"); };
const closeCart = () => { document.body.classList.remove("cart-open"); $(".drawer").setAttribute("aria-hidden", "true"); };
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1800); }

function renderCart() {
  const n = cart.reduce((s, l) => s + l.qty, 0);
  const total = cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  $("#ccount").textContent = n || "";
  $("#lines").innerHTML = cart.length ? cart.map((l, i) => {
    const p = byId(l.id);
    return `<div class="line"><div class="thumb">${pimg(p)}</div><div>
      <div class="nm">${p.name}</div><div class="ty">${p.type}</div>
      <div class="row"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div><b>${inr(p.price * l.qty)}</b></div>
      <button class="rm" data-rm="${i}">Remove</button></div></div>`;
  }).join("") : `<p class="empty">Your bag is empty.<br><br><a class="btn btn-primary" href="shop.html">Start shopping</a></p>`;
  const left = Math.max(0, 15000 - total);
  $("#cfoot").style.display = cart.length ? "" : "none";
  $("#cfoot").innerHTML = `<div class="free">${left ? `Add <b>${inr(left)}</b> more for free delivery` : "You get free delivery"}</div>
    <div class="bar"><i style="width:${Math.min(100, total / 150)}%"></i></div>
    <div class="tot" style="margin-top:14px"><span>Subtotal</span><span>${inr(total)}</span></div>
    <button class="btn btn-primary btn-block" id="checkout">Checkout</button>`;
  $$("[data-q]").forEach(b => b.onclick = () => { const l = cart[+b.dataset.q]; l.qty += +b.dataset.d; if (l.qty < 1) cart.splice(+b.dataset.q, 1); saveCart(); });
  $$("[data-rm]").forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); });
  const co = $("#checkout"); if (co) co.onclick = () => { location.href = "checkout.html"; };
}

/* ---------- pages ---------- */
const pages = {
  home() {
    $("#cats").innerHTML = CATEGORIES.map(c => {
      const p = PRODUCTS.find(x => x.cat === c.id);
      return `<a class="cat" href="shop.html?cat=${c.id}"><div class="tile">${pimg(p)}</div>${c.name}</a>`;
    }).join("");
    $("#best").innerHTML = PRODUCTS.filter(p => p.tag === "Bestseller" || p.rating >= 4.6).slice(0, 4).map(cardHTML).join("");
    $("#deals").innerHTML = PRODUCTS.filter(p => p.was).slice(0, 4).map(cardHTML).join("");
    const rooms = [["Living room", "sofas", "room-living"], ["Bedroom", "beds", "room-bedroom"], ["Home office", "tables", "room-office"]];
    $("#rooms").innerHTML = rooms.map(r => `<a class="room" href="shop.html?cat=${r[1]}"><img src="images/${r[2]}.jpg" alt="${r[0]}" loading="lazy"><h3>${r[0]} →</h3></a>`).join("");
    $("#bn-art").innerHTML = '<img src="images/banner.jpg" alt="Cosy armchair" loading="lazy">';
    $("#nl").onsubmit = e => { e.preventDefault(); toast("Thanks! (demo — nothing sent)"); e.target.reset(); };
  },
  shop() {
    const cat = params.get("cat"), q = (params.get("q") || "").toLowerCase(), sale = params.get("sale");
    const st = { cats: new Set(cat ? [cat] : []), max: 40000, sort: "rec", sale: !!sale };
    const title = sale ? "Offers" : cat ? CATEGORIES.find(c => c.id === cat)?.name : q ? `Results for “${params.get("q")}”` : "All products";
    $("#title").textContent = title; $("#crumb").textContent = title;
    $("#fcats").innerHTML = CATEGORIES.map(c => `<label><input type="checkbox" value="${c.id}" ${st.cats.has(c.id) ? "checked" : ""}>${c.name}<span class="cnt">${PRODUCTS.filter(p => p.cat === c.id).length}</span></label>`).join("");
    const draw = () => {
      let list = PRODUCTS.filter(p => (!st.cats.size || st.cats.has(p.cat)) && p.price <= st.max && (!st.sale || p.was) && (!q || (p.name + p.type + p.cat).toLowerCase().includes(q)));
      const s = { rec: 0, lo: 1, hi: 2, top: 3 }[st.sort];
      if (s === 1) list.sort((a, b) => a.price - b.price); if (s === 2) list.sort((a, b) => b.price - a.price); if (s === 3) list.sort((a, b) => b.rating - a.rating);
      $("#count").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
      $("#plist").innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty" style="grid-column:1/-1">No products match. Try clearing filters.</p>`;
      $("#maxv").textContent = inr(st.max);
    };
    $$("#fcats input").forEach(i => i.onchange = () => { i.checked ? st.cats.add(i.value) : st.cats.delete(i.value); draw(); });
    $("#fprice").oninput = e => { st.max = +e.target.value; draw(); };
    $("#fsale").onchange = e => { st.sale = e.target.checked; draw(); }; $("#fsale").checked = st.sale;
    $("#sort").onchange = e => { st.sort = e.target.value; draw(); };
    $("#fbtn").onclick = () => $(".filters").classList.toggle("open");
    draw();
  },
  product() {
    const p = byId(params.get("id")) || PRODUCTS[0];
    document.title = `${p.name} ${p.type} — Nordhaus`;
    const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    let color = p.colors[0], qty = 1;
    const c = CATEGORIES.find(x => x.id === p.cat);
    $("#crumb").innerHTML = `<a href="shop.html?cat=${c.id}">${c.name}</a> / ${p.name}`;
    const draw = () => {
      $("#pimg").innerHTML = `<img src="images/p${String(p.id).padStart(2,"0")}.jpg" alt="${p.name} ${p.type}">`;
      $("#q").textContent = qty;
    };
    $("#pinfo").innerHTML = `<h1>${p.name}</h1><div class="ty">${p.type}</div>
      <div class="price"><b>${inr(p.price)}</b>${p.was ? `<s>${inr(p.was)}</s><span class="off">Save ${off}%</span>` : ""}</div>
      <div style="font-size:13px;color:var(--muted);margin:4px 0 14px">Price incl. taxes</div>
      <div class="opt">Quantity</div><div class="qty"><button id="qm" aria-label="Less">−</button><span id="q">1</span><button id="qp" aria-label="More">+</button></div>
      <div class="buy"><button class="btn btn-primary" id="addbtn">Add to bag</button><button class="icon-btn" style="border:1px solid var(--ink)" data-wish="${p.id}" aria-label="Save">${I.heart}</button></div>
      <div class="stock">In stock at our showrooms</div>
      <div class="facts" style="margin-top:22px">
        <details open><summary>Product details</summary><p>${p.name} ${p.type.toLowerCase()} is built from responsibly sourced materials with a simple, timeless shape. Flat-packed for easy transport; assembly tools included.</p></details>
        <details><summary>Dimensions &amp; materials</summary><p>Solid wood frame, powder-coated steel fittings, removable washable covers where applicable. Ask us for a full size drawing.</p></details>
        <details><summary>Delivery &amp; returns</summary><p>Free delivery above ₹15,000. Unused items can be returned within 30 days.</p></details></div>`;
    $("#qm").onclick = () => { qty = Math.max(1, qty - 1); draw(); };
    $("#qp").onclick = () => { qty = Math.min(10, qty + 1); draw(); };
    $("#addbtn").onclick = () => addToCart(p.id, color, qty);
    $("#related").innerHTML = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).concat(PRODUCTS.filter(x => x.cat !== p.cat)).slice(0, 4).map(cardHTML).join("");
    $$("[data-wish]", $("#pinfo")).forEach(b => b.classList.toggle("on", wish.includes(p.id)));
    draw();
  }
};

mountLayout();
pages[document.body.dataset.page]?.();
