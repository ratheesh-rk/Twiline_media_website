/* Maison Alder — shared layout, cart (localStorage), page logic. No dependencies. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const byId = id => PRODUCTS.find(p => p.id === +id);
const params = new URLSearchParams(location.search);

const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>'
};

const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v))
};
let cart = store.get("ma_cart", []);   // [{id, finish, qty}]
let wish = store.get("ma_wish", []);
const saveCart = () => { store.set("ma_cart", cart); renderCart(); };

function addToCart(id, finish, qty = 1) {
  const p = byId(id); finish = finish || p.finishes[0];
  const ex = cart.find(l => l.id === id && l.finish === finish);
  ex ? ex.qty += qty : cart.push({ id, finish, qty });
  saveCart(); toast(`${p.name} added`); openCart();
}
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(w => w !== id) : [...wish, id];
  store.set("ma_wish", wish);
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle("on", wish.includes(id)));
  $("#wcount").textContent = wish.length || "";
}

function cardHTML(p) {
  const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const tag = off ? `<span class="tag sale">${off}% off</span>` : p.tag ? `<span class="tag">${p.tag}</span>` : "";
  const c = CATEGORIES.find(x => x.id === p.cat).name;
  return `<article class="card">
    <a href="product.html?id=${p.id}" class="img" aria-label="${p.name}">${tag}${photo(p)}</a>
    <button class="wish ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save ${p.name}">${I.heart}</button>
    <button class="quick" data-add="${p.id}">Quick add</button>
    <a href="product.html?id=${p.id}"><h3>${p.name}</h3><div class="meta">${c}</div></a>
    <div class="price"><span>${inr(p.price)}</span>${p.was ? `<s>${inr(p.was)}</s>` : ""}</div>
  </article>`;
}

/* ---------- layout ---------- */
function mountLayout() {
  const cat = params.get("cat"), page = document.body.dataset.page;
  const msgs = [
    'Design sittings at the studio <a href="visit.html?type=design"><u>Book one</u></a>',
    'Selected pieces reduced <a href="shop.html?sale=1"><u>Shop sale</u></a>',
    'Pay on delivery or at the showroom <a href="help.html#payment"><u>Details</u></a>'
  ];
  $("#ann").innerHTML = msgs.map((m, i) => `<p class="${i ? "" : "on"}">${m}</p>`).join("");
  let ai = 0; if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { const ps = $$("#ann p"); ps[ai].classList.remove("on"); ai = (ai + 1) % ps.length; ps[ai].classList.add("on"); }, 4200);

  $("#hdr").innerHTML = `<div class="wrap"><div class="hdr-top">
      <form class="search" action="shop.html" role="search">${I.search}<input name="q" placeholder="Search furniture, rugs, lighting" aria-label="Search" value="${(params.get("q") || "").replace(/"/g, "&quot;")}"></form>
      <a class="logo" href="index.html">Maison Alder<small>Home &amp; Living</small></a>
      <div class="icons">
        <button class="ic" aria-label="Wishlist">${I.heart}<span class="cnt" id="wcount"></span></button>
        <button class="ic" aria-label="Open bag" id="cbtn">${I.bag}<span class="cnt" id="ccount"></span></button>
      </div></div>
      <div class="nav1"><a href="shop.html?tag=best">Bestsellers</a><a href="visit.html?type=design">Design services</a><a href="help.html#contact">Showrooms</a><a href="wishlist.html">Wishlist</a><a href="track.html">Order status</a></div></div>
    <nav class="nav2" aria-label="Shop"><div class="wrap">
      <a href="shop.html?tag=new">New</a>
      <a href="shop.html" class="${page === "shop" && !cat ? "on" : ""}">All</a>
      ${CATEGORIES.map(c => `<a href="shop.html?cat=${c.id}" class="${cat === c.id ? "on" : ""}">${c.name}</a>`).join("")}
      <a href="shop.html?sale=1" class="sale">Sale</a></div></nav>`;

  $("#ftr").innerHTML = `<div class="wrap"><div class="ftr-grid">
      <div><a class="logo" href="index.html">Maison Alder</a><p style="margin-top:16px;font-size:14px;max-width:34ch">Considered furniture and objects for rooms that feel collected over time. Demo website, not a real store.</p></div>
      <div><h5>Shop</h5><ul>${CATEGORIES.slice(0, 5).map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h5>Services</h5><ul><li><a href="visit.html?type=design">Design services</a></li><li><a href="help.html">Wishlist</a></li></ul></div>
      <div><h5>Help</h5><ul><li><a href="help.html#delivery">Shipping</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#care">Care guides</a></li><li><a href="help.html#contact">Contact</a></li></ul></div>
      <div><h5>Visit</h5><ul><li><a href="help.html#contact">Showroom</a></li></ul></div>
    </div><div class="small"><span>© 2026 Maison Alder Demo</span></div></div>`;

  document.body.insertAdjacentHTML("beforeend", `
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" aria-label="Shopping bag" aria-hidden="true">
      <header><h3>Your bag</h3><button class="ic" id="cclose" aria-label="Close bag">✕</button></header>
      <div class="lines" id="lines"></div><footer id="cfoot"></footer></aside>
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
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1900); }

function renderCart() {
  const n = cart.reduce((s, l) => s + l.qty, 0);
  const total = cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  $("#ccount").textContent = n || "";
  $("#lines").innerHTML = cart.length ? cart.map((l, i) => {
    const p = byId(l.id);
    return `<div class="line"><div class="th">${photo(p)}</div><div>
      <h4>${p.name}</h4><div class="meta">${l.finish}</div>
      <div class="row"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div><span>${inr(p.price * l.qty)}</span></div>
      <button class="rm" data-rm="${i}">Remove</button></div></div>`;
  }).join("") : `<p style="padding:60px 0;text-align:center;color:var(--muted)">Your bag is empty.<br><br><a class="btn btn-dark" href="shop.html">Continue shopping</a></p>`;
  $("#cfoot").style.display = cart.length ? "" : "none";
  $("#cfoot").innerHTML = `<div class="tot"><span>Subtotal</span><b style="font-weight:500">${inr(total)}</b></div>
    <p class="note">Delivery charge depends on your PIN code. Free above ₹50,000 in Bengaluru, Kerala and Tamil Nadu.</p>
    <button class="btn btn-dark btn-block" id="checkout">Checkout</button>`;
  $$("[data-q]").forEach(b => b.onclick = () => { const l = cart[+b.dataset.q]; l.qty += +b.dataset.d; if (l.qty < 1) cart.splice(+b.dataset.q, 1); saveCart(); });
  $$("[data-rm]").forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); });
  const co = $("#checkout"); if (co) co.onclick = () => { location.href = "checkout.html"; };
}

/* ---------- pages ---------- */
const pages = {
  home() {
    $("#new").innerHTML = PRODUCTS.filter(p => p.tag === "New" || p.tag === "Ready to ship" || p.id > 8).map(cardHTML).join("");
    $("#cut").innerHTML = [6, 3, 12, 4].map(id => { const p = byId(id); return `<a href="product.html?id=${id}">${photo(p)}</a>`; }).join("");
    const rail = $("#new");
    $("#prev").onclick = () => rail.scrollBy({ left: -rail.clientWidth * .8, behavior: "smooth" });
    $("#next").onclick = () => rail.scrollBy({ left: rail.clientWidth * .8, behavior: "smooth" });
    $("#nl").onsubmit = e => { e.preventDefault(); toast("Thank you (demo, nothing sent)"); e.target.reset(); };
  },
  shop() {
    const st = { cat: params.get("cat") || "", sort: "feat", q: (params.get("q") || "").toLowerCase(), sale: !!params.get("sale"), tag: params.get("tag") || "" };
    const draw = () => {
      let list = PRODUCTS.filter(p => (!st.cat || p.cat === st.cat) && (!st.sale || p.was) && (!st.tag || (st.tag === "new" ? p.tag === "New" || p.id > 9 : [1,2,3,6,8,11].includes(p.id))) && (!st.q || (p.name + p.cat + p.blurb).toLowerCase().includes(st.q)));
      if (st.sort === "lo") list.sort((a, b) => a.price - b.price);
      if (st.sort === "hi") list.sort((a, b) => b.price - a.price);
      const name = st.sale ? "Sale" : st.q ? `“${params.get("q")}”` : st.tag === "new" ? "New arrivals" : st.tag === "best" ? "Bestsellers" : st.cat ? CATEGORIES.find(c => c.id === st.cat).name : "All furniture & décor";
      $("#title").textContent = name; $("#crumb").textContent = name;
      $("#count").textContent = `${list.length} piece${list.length === 1 ? "" : "s"}`;
      $("#plist").innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty">Nothing matches yet. Try another category.</p>`;
      $$("#pills .pill").forEach(b => b.classList.toggle("on", b.dataset.c === st.cat));
    };
    $("#pills").innerHTML = `<button class="pill" data-c="">All</button>` + CATEGORIES.map(c => `<button class="pill" data-c="${c.id}">${c.name}</button>`).join("");
    $$("#pills .pill").forEach(b => b.onclick = () => { st.cat = b.dataset.c; st.sale = false; st.tag = ""; draw(); });
    $("#sort").onchange = e => { st.sort = e.target.value; draw(); };
    draw();
  },
  product() {
    const p = byId(params.get("id")) || PRODUCTS[0];
    document.title = `${p.name} — Maison Alder`;
    const c = CATEGORIES.find(x => x.id === p.cat);
    $("#crumb").innerHTML = `<a href="shop.html?cat=${c.id}">${c.name}</a> / ${p.name}`;
    let finish = p.finishes[0], qty = 1;
    const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    $("#gal").innerHTML = `<div class="g">${photo(p)}</div><div class="g z1">${photo(p)}</div><div class="g z2">${photo(p)}</div>`;
    $("#info").innerHTML = `${p.tag ? `<span class="tag">${p.tag}</span>` : ""}<h1>${p.name}</h1>
      <div class="price"><span>${inr(p.price)}</span>${p.was ? `<s>${inr(p.was)}</s><em>${off}% off</em>` : ""}</div>
      <p class="blurb">${p.blurb}</p>
      <div class="opt">Finish <b id="fname"></b></div><div class="chips" id="chips">${p.finishes.map(f => `<button class="chip" data-f="${f}">${f}</button>`).join("")}</div>
      <div class="buyrow"><div class="qty"><button id="qm" aria-label="Less">−</button><span id="q">1</span><button id="qp" aria-label="More">+</button></div>
        <button class="btn btn-dark" id="addbtn">Add to bag</button>
        <button class="wishbtn ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save">${I.heart}</button></div>
      <div class="ship">${p.tag === "Made to order" ? "Made to order · ships in 10–12 weeks" : "Ready to ship · delivery in 5–7 days"}</div>
      <div class="acc"><details open><summary>Details</summary><p>Designed in-house and made in small batches by independent workshops. Natural materials, so variations in grain and glaze are part of the character.</p></details>
        <details><summary>Dimensions &amp; care</summary><p>Ask us for a full size drawing. Wipe clean with a soft, dry cloth.</p></details>
        <details><summary>Shipping &amp; returns</summary><p>Delivery includes unpacking and placing. Returns accepted within 30 days on in-stock pieces.</p></details></div>`;
    const draw = () => { $$("#chips .chip").forEach(b => b.classList.toggle("on", b.dataset.f === finish)); $("#fname").textContent = finish; $("#q").textContent = qty; };
    $$("#chips .chip").forEach(b => b.onclick = () => { finish = b.dataset.f; draw(); });
    $("#qm").onclick = () => { qty = Math.max(1, qty - 1); draw(); };
    $("#qp").onclick = () => { qty = Math.min(10, qty + 1); draw(); };
    $("#addbtn").onclick = () => addToCart(p.id, finish, qty);
    $("#related").innerHTML = PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat).slice(0, 4).map(cardHTML).join("");
    draw();
  }
};

mountLayout();
pages[document.body.dataset.page]?.();
