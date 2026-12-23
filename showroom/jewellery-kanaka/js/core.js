/* Core engine shared by the home-essentials templates.
   Each template supplies a config object T (data + render hooks) and calls Core.boot(T).
   No dependencies. Cart + wishlist persist in localStorage. */
const Core = (() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const qs = new URLSearchParams(location.search);
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } } };
  const esc = s => String(s).replace(/"/g, "&quot;");

  function boot(T) {
    T.byId = id => T.products.find(p => p.id === +id);
    T.pct = p => p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    T.imgSrc = p => p.data || `images/${p.img}.jpg`;
    const prod = l => l.custom || T.byId(l.id);
    T.img = (p, c = "") => `<img ${c ? `class="${c}" ` : ""}src="${T.imgSrc(p)}" alt="${esc(p.name)}" loading="lazy">`;
    let cart = store.get(T.key + "_cart", []).filter(l => l && (l.custom || T.byId(l.id))), wish = store.get(T.key + "_wish", []);
    const A = { T, qs, $, $$, esc, store };
    A.isWish = id => wish.includes(id);
    A.cartCount = () => cart.reduce((s, l) => s + l.q, 0);
    /* used by the order and wishlist pages */
    Core.lines = () => cart.map(l => ({ p: l.custom || T.byId(l.id), sel: l.sel, q: l.q }));
    Core.clearCart = () => { cart = []; persist(); };
    Core.wished = () => wish.map(T.byId).filter(Boolean);
    Core.card = p => T.card(p, A);

    /* ---- toast / drawer ---- */
    let tt; A.toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2000); };
    A.openCart = () => { document.body.classList.add("cart-open"); $(".drawer").setAttribute("aria-hidden", "false"); };
    A.closeCart = () => { document.body.classList.remove("cart-open"); $(".drawer").setAttribute("aria-hidden", "true"); };

    const selKey = s => JSON.stringify(s);
    A.add = (id, sel, q = 1, open = true) => {
      const p = T.byId(id); sel = sel || Object.fromEntries((p.opts || []).map(o => [o.label, o.values[0]]));
      const e = cart.find(l => l.id === id && selKey(l.sel) === selKey(sel)); e ? e.q += q : cart.push({ id, sel, q });
      persist(); A.toast(`${p.name} added`); if (open) A.openCart();
    };
    A.addCustom = c => { cart.push({ id: 0, custom: c, sel: c.sel, q: 1 }); persist(); A.toast(`${c.name} added`); A.openCart(); };
    const persist = () => { store.set(T.key + "_cart", cart); renderCart(); };
    A.toggleWish = id => {
      wish = wish.includes(id) ? wish.filter(w => w !== id) : [...wish, id]; store.set(T.key + "_wish", wish);
      $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle("on", wish.includes(id)));
      $$(".js-wcount").forEach(e => e.textContent = wish.length || "");
    };

    function renderCart() {
      const n = A.cartCount(), tot = cart.reduce((s, l) => s + prod(l).price * l.q, 0), was = cart.reduce((s, l) => s + (prod(l).was || prod(l).price) * l.q, 0);
      $$(".js-ccount").forEach(e => e.textContent = n || "");
      $("#lines").innerHTML = cart.length ? cart.map((l, i) => {
        const p = prod(l), meta = Object.values(l.sel).join(" · ");
        return `<div class="line"><div class="th">${T.img(p)}</div><div class="bd"><div class="nm">${p.name}</div><div class="meta">${meta}</div>
          <div class="row"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less">−</button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More">+</button></div><b class="lp">${T.fmt(p.price * l.q)}</b></div>
          <button class="rm" data-rm="${i}">Remove</button></div></div>`;
      }).join("") : `<p class="cart-empty">${T.emptyCart || "Your cart is empty."}<br><br><a class="btn-main" href="shop.html">${T.emptyCta || "Continue shopping"}</a></p>`;
      const f = $("#cfoot"); f.style.display = cart.length ? "" : "none";
      f.innerHTML = T.cartFooter ? T.cartFooter({ tot, was, n, cart }) : `<div class="tot"><span>Subtotal</span><b>${T.fmt(tot)}</b></div><button class="btn-main btn-block" id="checkout">Checkout</button>`;
      $$("[data-q]").forEach(b => b.onclick = () => { const l = cart[+b.dataset.q]; l.q += +b.dataset.d; if (l.q < 1) cart.splice(+b.dataset.q, 1); persist(); });
      $$("[data-rm]").forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); persist(); });
      const co = $("#checkout"); if (co) co.onclick = () => A.toast("Demo template: checkout not connected");
    }

    /* ---- layout ---- */
    T.layout(A);
    Core.addDesign = c => A.addCustom(c);
    document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div>
      <aside class="drawer" aria-label="${T.cartTitle || "Cart"}" aria-hidden="true"><header><h3>${T.cartTitle || "Your cart"}</h3><button class="x" id="cclose" aria-label="Close">✕</button></header><div class="lines" id="lines"></div><footer id="cfoot"></footer></aside>
      <div class="toast" id="toast" role="status"></div>`);
    $$(".js-opencart").forEach(b => b.onclick = A.openCart);
    $("#cclose").onclick = A.closeCart; $("#scrim").onclick = () => { A.closeCart(); document.body.classList.remove("menu-open"); };
    document.addEventListener("keydown", e => { if (e.key === "Escape") { A.closeCart(); document.body.classList.remove("menu-open"); } });
    $$(".js-wcount").forEach(e => e.textContent = wish.length || "");
    document.addEventListener("click", e => {
      const a = e.target.closest("[data-add]"), w = e.target.closest("[data-wish]");
      if (a) A.add(+a.dataset.add); if (w) A.toggleWish(+w.dataset.wish);
    });
    renderCart();

    const page = document.body.dataset.page;
    if (page === "home") T.home(A);
    if (page === "shop") shop(A);
    if (page === "product") product(A);
  }

  /* ---- shop page ---- */
  function shop(A) {
    const T = A.T, { $, $$, qs, esc } = A;
    const st = { cats: new Set(qs.get("cat") ? [qs.get("cat")] : []), brands: new Set(qs.get("brand") ? [qs.get("brand")] : []), band: "", rating: 0, sale: !!qs.get("sale"), sort: "f", q: (qs.get("q") || "").toLowerCase(), tag: qs.get("tag") || "" };
    const off = T.facetsOff || [];
    const bands = T.bands || [];
    const brands = [...new Set(T.products.map(p => p.brand).filter(Boolean))];
    const fx = $("#facets");
    if (fx) {
      fx.innerHTML = `
      <div class="facet"><h4>${T.lbl?.cat || "Category"}</h4>${T.categories.map(c => `<label><input type="checkbox" data-f="cat" value="${c.id}" ${st.cats.has(c.id) ? "checked" : ""}>${c.name}<span class="c">${T.products.filter(p => p.cat === c.id).length}</span></label>`).join("")}</div>
      ${bands.length && !off.includes("price") ? `<div class="facet"><h4>Price</h4>${[{ label: "Any price", id: "" }].concat(bands.map((b, i) => ({ label: b.label, id: String(i) }))).map(b => `<label><input type="radio" name="band" data-f="band" value="${b.id}" ${b.id === "" ? "checked" : ""}>${b.label}</label>`).join("")}</div>` : ""}
      ${off.includes("brand") ? "" : `<div class="facet"><h4>${T.lbl?.brand || "Brand"}</h4>${brands.map(b => `<label><input type="checkbox" data-f="brand" value="${esc(b)}" ${st.brands.has(b) ? "checked" : ""}>${b}</label>`).join("")}</div>`}
      ${off.includes("rating") ? "" : `<div class="facet"><h4>Rating</h4><label><input type="radio" name="rate" data-f="rating" value="0" checked>All</label><label><input type="radio" name="rate" data-f="rating" value="4">4 ★ &amp; up</label><label><input type="radio" name="rate" data-f="rating" value="4.5">4.5 ★ &amp; up</label></div>`}
      ${off.includes("sale") ? "" : `<div class="facet"><h4>Deals</h4><label><input type="checkbox" data-f="sale" ${st.sale ? "checked" : ""}>On sale only</label></div>`}`;
    }
    const sorts = T.sorts || [["f", "Featured"], ["lo", "Price: low to high"], ["hi", "Price: high to low"]];
    const ss = $("#sort"); if (ss) ss.innerHTML = sorts.map(s => `<option value="${s[0]}">${s[1]}</option>`).join("");
    function draw() {
      let l = T.products.filter(p => (!st.cats.size || st.cats.has(p.cat)) && (!st.brands.size || st.brands.has(p.brand)) && p.r >= st.rating && (!st.sale || p.was) && (!st.tag || p.tag === st.tag || (st.tag === "new" && p.tag === "New")) &&
        (!st.q || (p.name + p.brand + p.cat + (p.blurb || "")).toLowerCase().includes(st.q)) && (st.band === "" || (p.price >= bands[+st.band].min && p.price < (bands[+st.band].max ?? Infinity))));
      if (st.sort === "lo") l.sort((a, b) => a.price - b.price); if (st.sort === "hi") l.sort((a, b) => b.price - a.price); if (st.sort === "top") l.sort((a, b) => b.r - a.r);
      if (st.sort === "disc") l.sort((a, b) => T.pct(b) - T.pct(a));
      const name = st.q ? `“${qs.get("q")}”` : st.sale ? (T.lbl?.sale || "Sale") : st.tag ? (T.lbl?.new || "New arrivals") : st.cats.size === 1 ? T.categories.find(c => c.id === [...st.cats][0]).name : (T.lbl?.all || "All products");
      $("#title") && ($("#title").textContent = name); $("#crumb") && ($("#crumb").textContent = name);
      $("#count") && ($("#count").textContent = `${l.length} ${l.length === 1 ? "item" : "items"}`);
      $("#plist").innerHTML = l.length ? l.map(p => T.card(p, A)).join("") : `<p class="empty">No products match. Try removing a filter.</p>`;
      const ch = $("#chips"); if (ch) {
        ch.innerHTML = [...st.cats].map(c => `<button data-cc="${c}">${T.categories.find(x => x.id === c).name} ✕</button>`).concat([...st.brands].map(b => `<button data-cb="${esc(b)}">${b} ✕</button>`)).join("");
        $$("[data-cc]", ch).forEach(b => b.onclick = () => { st.cats.delete(b.dataset.cc); $$('[data-f="cat"]').forEach(i => i.checked = st.cats.has(i.value)); draw(); });
        $$("[data-cb]", ch).forEach(b => b.onclick = () => { st.brands.delete(b.dataset.cb); $$('[data-f="brand"]').forEach(i => i.checked = st.brands.has(i.value)); draw(); });
      }
      $$(".pill[data-c]").forEach(b => b.classList.toggle("on", b.dataset.c === ([...st.cats][0] || "")));
    }
    $$("[data-f]").forEach(i => i.onchange = () => {
      const f = i.dataset.f;
      if (f === "cat" || f === "brand") { const set = f === "cat" ? st.cats : st.brands; i.checked ? set.add(i.value) : set.delete(i.value); st.sale = false; st.tag = ""; }
      if (f === "band") st.band = i.value; if (f === "rating") st.rating = +i.value; if (f === "sale") st.sale = i.checked; draw();
    });
    if (ss) ss.onchange = e => { st.sort = e.target.value; draw(); };
    const fb = $("#fbtn"); if (fb) fb.onclick = () => $(".filters")?.classList.toggle("open");
    $$(".pill[data-c]").forEach(b => b.onclick = () => { st.cats = b.dataset.c ? new Set([b.dataset.c]) : new Set(); st.sale = false; st.tag = ""; $$('[data-f="cat"]').forEach(i => i.checked = st.cats.has(i.value)); draw(); });
    draw();
  }

  /* ---- product page ---- */
  function product(A) {
    const T = A.T, { $, $$, qs, esc } = A;
    const p = T.byId(qs.get("id")) || T.products[0]; document.title = `${p.name} — ${T.brandName || ""}`.replace(/ — $/, "");
    const c = T.categories.find(x => x.id === p.cat);
    $("#crumb").innerHTML = `<a href="shop.html?cat=${c.id}">${c.name}</a> / ${p.name}`;
    const sel = Object.fromEntries((p.opts || []).map(o => [o.label, o.values[0]])); let q = 1;
    $("#gal").innerHTML = T.gallery ? T.gallery(p, A) : `<div class="g main">${T.img(p)}</div><div class="g z1">${T.img(p)}</div><div class="g z2">${T.img(p)}</div>`;
    const off = T.pct(p);
    $("#info").innerHTML = T.info ? T.info(p, A) : `
      ${p.brand ? `<div class="p-brand">${p.brand}</div>` : ""}${p.tag ? `<div class="p-tag">${p.tag}</div>` : ""}
      <h1 class="p-title">${p.name}</h1>
      <div class="p-price"><b>${T.fmt(p.price)}</b>${p.was ? `<s>${T.fmt(p.was)}</s><em>${off}% off</em>` : ""}</div>
      <div class="p-note">${T.pdpNote ? T.pdpNote(p) : ""}</div>
      <p class="p-blurb">${p.blurb || ""}</p>
      ${(p.opts || []).map(o => `<div class="opt-label">${o.label}: <b data-ol="${o.label}">${o.values[0]}</b></div><div class="chips" data-opt="${o.label}">${o.values.map((v, i) => `<button class="chip ${o.sw ? "sw" : ""}" data-v="${esc(v)}" ${o.sw ? `style="background:${o.sw[i]}" aria-label="${v}"` : ""}>${o.sw ? "" : v}</button>`).join("")}</div>`).join("")}
      <div class="p-buy"><div class="qty"><button id="qm" aria-label="Less">−</button><span id="q">1</span><button id="qp" aria-label="More">+</button></div><button class="btn-main btn-add" id="addbtn">${T.addLabel || "Add to cart"}</button><button class="btn-wish ${A.isWish(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">♡</button></div>
      ${T.pdpExtra ? T.pdpExtra(p, A) : ""}
      <div class="p-acc">${(T.accordions ? T.accordions(p) : [["Details", p.blurb || ""], ["Delivery & returns", "Free returns within 30 days on unused items."]]).map((a, i) => `<details ${i ? "" : "open"}><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join("")}</div>`;
    function sync() { $("#q").textContent = q; $$(".chips").forEach(g => $$(".chip", g).forEach(b => b.classList.toggle("on", b.dataset.v === sel[g.dataset.opt]))); $$("[data-ol]").forEach(e => e.textContent = sel[e.dataset.ol]); }
    $$(".chips").forEach(g => $$(".chip", g).forEach(b => b.onclick = () => { sel[g.dataset.opt] = b.dataset.v; sync(); }));
    $("#qm").onclick = () => { q = Math.max(1, q - 1); sync(); }; $("#qp").onclick = () => { q = Math.min(10, q + 1); sync(); };
    $("#addbtn").onclick = () => A.add(p.id, { ...sel }, q);
    const pc = $("#pchk"); if (pc) pc.onclick = () => { const v = $("#pcode").value.trim(), ok = (T.postcode || /^\d{5,6}$/).test(v); const m = $("#dmsg"); m.textContent = ok ? (T.deliveryOk || "✓ Delivery available") : "Please enter a valid code"; m.dataset.ok = ok ? "1" : "0"; };
    $("#rel").innerHTML = T.products.filter(x => x.id !== p.id && x.cat === p.cat).concat(T.products.filter(x => x.cat !== p.cat)).slice(0, T.relatedCount || 4).map(x => T.card(x, A)).join("");
    sync();
  }

  return { boot, $, $$, qs, store, addDesign: null };
})();
