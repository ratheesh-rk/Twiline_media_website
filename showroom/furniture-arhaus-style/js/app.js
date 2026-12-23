/* Halden — layout, cart (localStorage), pages. No dependencies. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const byId = id => PRODUCTS.find(p => p.id === +id);
const qs = new URLSearchParams(location.search);
const I = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>'
};
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };
let cart = store.get("hd_cart", []), wish = store.get("hd_wish", []);
const saveCart = () => { store.set("hd_cart", cart); renderCart(); };
function addToCart(id, mat, q = 1) {
  const p = byId(id); mat = mat || p.mats[0];
  const e = cart.find(l => l.id === id && l.mat === mat); e ? e.q += q : cart.push({ id, mat, q });
  saveCart(); toast(`${p.name} added`); openCart();
}
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(w => w !== id) : [...wish, id]; store.set("hd_wish", wish);
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle("on", wish.includes(id))); $("#wc").textContent = wish.length || "";
}
function card(p) {
  const tag = p.was ? `<span class="tag">Sale</span>` : p.tag ? `<span class="tag">${p.tag}</span>` : "";
  return `<article class="card"><a class="im" href="product.html?id=${p.id}" aria-label="${p.name}">${tag}${img(p)}</a>
    <button class="wish ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save ${p.name}">${I.heart}</button>
    <a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
    <div class="pr"><span>${inr(p.price)}</span>${p.was ? `<s>${inr(p.was)}</s>` : ""}</div>
    <button class="quick" data-add="${p.id}">Add to bag</button></article>`;
}

function layout() {
  const cat = qs.get("cat");
  $("#top").innerHTML = `Complimentary design consultations <a href="help.html">Book now</a>`;
  $("#hdr").innerHTML = `<div class="wrap"><div class="hdr-in">
    <div class="hdr-l"><button class="ic" id="mbtn" aria-label="Menu">${I.menu}</button><button class="ic" id="sbtn" aria-label="Search">${I.search}</button></div>
    <a class="logo" href="index.html">HALDEN</a>
    <div class="hdr-r"><a class="txtlink" href="visit.html">Book a visit</a><button class="ic" aria-label="Wishlist">${I.heart}<span class="cnt" id="wc"></span></button><button class="ic" id="cbtn" aria-label="Bag">${I.bag}<span class="cnt" id="cc"></span></button></div></div></div>
    <div class="searchbar" id="sbar"><div class="wrap"><form action="shop.html"><input name="q" placeholder="Search Halden" aria-label="Search"><button class="caps">Search</button></form></div></div>`;
  $("#menu").innerHTML = `<button class="ic close" id="mclose" aria-label="Close menu">✕</button>
    <a class="plain" href="shop.html?tag=new">New arrivals</a>
    ${CATEGORIES.map(c => `<details><summary>${c.name}</summary><ul><li><a href="shop.html?cat=${c.id}">Shop all ${c.name.toLowerCase()}</a></li>${c.subs.map(s => `<li><a href="shop.html?cat=${c.id}">${s}</a></li>`).join("")}</ul></details>`).join("")}
    <a class="plain" href="shop.html?sale=1">Sale</a>
    <div class="small" style="margin-top:24px"><a href="help.html#contact">Showrooms</a><a href="visit.html?type=design">Design services</a><a href="help.html#contact">Customer care</a></div>`;
  $("#ftr").innerHTML = `<div class="wrap"><div class="ftr-g"><div><a class="logo" href="index.html">HALDEN</a><p style="margin-top:14px;font-size:14px;max-width:32ch">Heirloom-quality furniture, made slowly by hand. Demo website, not a real store.</p></div>
    <div><h5>Shop</h5><ul>${CATEGORIES.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
    <div><h5>Services</h5><ul><li><a href="visit.html?type=design">Design services</a></li><li><a href="help.html">Custom orders</a></li></ul></div>
    <div><h5>Care</h5><ul><li><a href="help.html#delivery">Delivery</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#care">Care guides</a></li><li><a href="help.html#contact">Contact</a></li></ul></div>
    <div><h5>Halden</h5><ul><li><a href="help.html#about">Our story</a></li><li><a href="help.html#about">Craftsmanship</a></li><li><a href="help.html#contact">Showrooms</a></li></ul></div></div>
    <div class="sm"><span>© 2026 Halden Demo</span></div></div>`;
  document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div>
    <aside class="drawer" aria-label="Bag"><header><h3>Shopping bag</h3><button class="ic" id="cclose" aria-label="Close">✕</button></header><div class="lines" id="lines"></div><footer id="cf"></footer></aside><div class="toast" id="toast" role="status"></div>`);
  $("#mbtn").onclick = () => document.body.classList.add("menu-open");
  const closeAll = () => document.body.classList.remove("menu-open", "cart-open");
  $("#mclose").onclick = closeAll; $("#scrim").onclick = closeAll; $("#cclose").onclick = closeAll;
  document.addEventListener("keydown", e => e.key === "Escape" && closeAll());
  $("#sbtn").onclick = () => { $("#sbar").classList.toggle("open"); $("#sbar input").focus(); };
  $("#cbtn").onclick = openCart; $("#wc").textContent = wish.length || "";
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"), w = e.target.closest("[data-wish]");
    if (a) addToCart(+a.dataset.add); if (w) toggleWish(+w.dataset.wish);
  });
  renderCart();
}
const openCart = () => document.body.classList.add("cart-open");
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1900); }
function renderCart() {
  const n = cart.reduce((s, l) => s + l.q, 0), tot = cart.reduce((s, l) => s + byId(l.id).price * l.q, 0);
  $("#cc").textContent = n || "";
  $("#lines").innerHTML = cart.length ? cart.map((l, i) => { const p = byId(l.id);
    return `<div class="line"><div class="th">${img(p)}</div><div><h4>${p.name}</h4><div class="m">${l.mat}</div>
      <div class="row"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div><span>${inr(p.price * l.q)}</span></div>
      <button class="rm" data-rm="${i}">Remove</button></div></div>`; }).join("")
    : `<p style="padding:70px 0;text-align:center;color:var(--muted)">Your bag is empty.<br><br><a class="btn btn-d" href="shop.html">Continue shopping</a></p>`;
  $("#cf").style.display = cart.length ? "" : "none";
  $("#cf").innerHTML = `<div class="tot"><span>Subtotal</span><span>${inr(tot)}</span></div><p class="note">Delivery charge depends on your PIN code.</p><button class="btn btn-d" style="width:100%" id="co">Checkout</button>`;
  $$("[data-q]").forEach(b => b.onclick = () => { const l = cart[+b.dataset.q]; l.q += +b.dataset.d; if (l.q < 1) cart.splice(+b.dataset.q, 1); saveCart(); });
  $$("[data-rm]").forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); });
  const co = $("#co"); if (co) co.onclick = () => { location.href = "checkout.html"; };
}

const pages = {
  home() {
    $("#best").innerHTML = [1, 6, 11, 9, 13, 8].map(id => card(byId(id))).join("");
    const r = $("#best"); $("#pv").onclick = () => r.scrollBy({ left: -r.clientWidth * .8, behavior: "smooth" }); $("#nx").onclick = () => r.scrollBy({ left: r.clientWidth * .8, behavior: "smooth" });
    $("#nl").onsubmit = e => { e.preventDefault(); toast("Thank you (demo)"); e.target.reset(); };
  },
  shop() {
    const st = { cats: new Set(qs.get("cat") ? [qs.get("cat")] : []), max: 300000, sort: "f", sale: !!qs.get("sale"), tag: qs.get("tag") || "", q: (qs.get("q") || "").toLowerCase() };
    $("#fc").innerHTML = CATEGORIES.map(c => `<label><input type="checkbox" value="${c.id}" ${st.cats.has(c.id) ? "checked" : ""}>${c.name}</label>`).join("");
    const draw = () => {
      let l = PRODUCTS.filter(p => (!st.cats.size || st.cats.has(p.cat)) && p.price <= st.max && (!st.sale || p.was) && (!st.tag || p.tag === "New" || p.id > 12) && (!st.q || (p.name + p.cat + p.desc).toLowerCase().includes(st.q)));
      if (st.sort === "lo") l.sort((a, b) => a.price - b.price); if (st.sort === "hi") l.sort((a, b) => b.price - a.price);
      const t = st.sale ? "Sale" : st.q ? `“${qs.get("q")}”` : st.tag ? "New arrivals" : st.cats.size === 1 ? CATEGORIES.find(c => c.id === [...st.cats][0]).name : "All furniture";
      $("#title").textContent = t; $("#crumb").textContent = t; $("#cnt").textContent = `${l.length} piece${l.length === 1 ? "" : "s"}`; $("#mx").textContent = inr(st.max);
      $("#plist").innerHTML = l.length ? l.map(card).join("") : `<p class="empty">Nothing matches your filters.</p>`;
    };
    $$("#fc input").forEach(i => i.onchange = () => { i.checked ? st.cats.add(i.value) : st.cats.delete(i.value); st.sale = false; st.tag = ""; draw(); });
    $("#pr").oninput = e => { st.max = +e.target.value; draw(); }; $("#sort").onchange = e => { st.sort = e.target.value; draw(); };
    $("#fb").onclick = () => $(".filters").classList.toggle("open"); draw();
  },
  product() {
    const p = byId(qs.get("id")) || PRODUCTS[0]; document.title = `${p.name} — Halden`;
    const c = CATEGORIES.find(x => x.id === p.cat); $("#crumb").innerHTML = `<a href="shop.html?cat=${c.id}">${c.name}</a> / ${p.name}`;
    let q = 1, cur = 0; const src = `images/p${String(p.id).padStart(2, "0")}.jpg`;
    const views = [["", "center"], ["", "20% 25%"], ["", "80% 75%"]];
    $("#thumbs").innerHTML = views.map((v, i) => `<button data-i="${i}" aria-label="View ${i + 1}"><img src="${src}" style="object-position:${v[1]};transform:scale(${i ? 1.8 : 1});transform-origin:${v[1]}" alt=""></button>`).join("");
    const setView = i => { cur = i; const v = views[i]; $("#mainim").innerHTML = `<img src="${src}" alt="${p.name}" style="object-position:${v[1]};transform:scale(${i ? 1.8 : 1});transform-origin:${v[1]}">`; $$("#thumbs button").forEach((b, k) => b.classList.toggle("on", k === i)); };
    $$("#thumbs button").forEach(b => b.onclick = () => setView(+b.dataset.i)); setView(0);
    $("#info").innerHTML = `<span class="caps">${p.tag || c.name}</span><h1>${p.name}</h1>
      <div class="pr"><span>${inr(p.price)}</span>${p.was ? `<s>${inr(p.was)}</s>` : ""}</div>
      <p class="desc">${p.desc}</p><label class="lab" for="mat">Finish / fabric</label><select class="sel" id="mat">${p.mats.map(m => `<option>${m}</option>`).join("")}</select>
      <div class="buy"><div class="qty"><button id="qm" aria-label="Less">−</button><span id="q">1</span><button id="qp" aria-label="More">+</button></div><button class="btn btn-d" id="add">Add to bag</button></div>
      <button class="btn btn-l" style="width:100%;margin-bottom:22px" data-wish="${p.id}">Add to wishlist</button>
      <div class="acc"><details open><summary>Details</summary><p>Handcrafted in small batches. Natural materials mean grain, glaze and weave vary slightly from piece to piece.</p></details>
      <details><summary>Dimensions &amp; care</summary><p>Full dimensions and care guidance are available from the showroom.</p></details>
      <details><summary>Delivery &amp; returns</summary><p>Delivered, assembled and placed in the room of your choice. Returns accepted within 30 days on in-stock pieces.</p></details></div>`;
    const d = () => $("#q").textContent = q;
    $("#qm").onclick = () => { q = Math.max(1, q - 1); d(); }; $("#qp").onclick = () => { q = Math.min(10, q + 1); d(); };
    $("#add").onclick = () => addToCart(p.id, $("#mat").value, q);
    $("#rel").innerHTML = PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat).slice(0, 4).map(card).join("");
  }
};
layout(); pages[document.body.dataset.page]?.();
