/* Dailynest — Walmart-inspired everyday-value home store (original design). Uses core.js + catalog.js. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const usd = n => "₹" + n.toLocaleString("en-IN");
const priceHTML = n => `<span class="cur">₹</span>${n.toLocaleString("en-IN")}`;
const CATS = [{ id: "furniture", name: "Furniture" }, { id: "kitchen", name: "Kitchen & Dining" }, { id: "bedding", name: "Bedding" }, { id: "bath", name: "Bath" }, { id: "decor", name: "Décor & Candles" }, { id: "storage", name: "Storage" }, { id: "lighting", name: "Lighting" }, { id: "rugs", name: "Rugs & Curtains" }];
const NAMES = ["3-Seater Velvet Sofa, Forest Green","Wooden Accent Armchair with Cushion","6-Seat Wood Dining Table, Honey Oak","Wooden Dining Chair, Set of 2","Round Wood Coffee Table, Walnut","Upholstered Platform Bed Frame, Queen","5-Shelf Open Bookcase, Oak","Home Office Desk with Drawer, 47 in","TV Stand for TVs up to 55 in, Walnut","Entryway Console Table, Rustic Wood","Modern Floor Lamp with Fabric Shade","Metal Dome Pendant Light, Black","Ceramic Table Lamp, White","Woven Area Rug 5x8, Cream","Wool Blend Area Rug 8x10, Tan","Ceramic Vase Set, 3 Piece","Oval Wall Mirror, Wood Frame","Nonstick Cookware Set, 10 Piece","Speckled Skillet Set, 2 Piece","Espresso Machine with Milk Frother","Slate and Wood Serving Board","Bamboo Cutting Board, Large","Dinner Plates, Set of 12","Porcelain Dinnerware Set, 16 Piece","Wine Glasses, Set of 6","Stoneware Coffee Mugs, Set of 4","Ceramic Coffee Mug, 15 oz","Cotton Bath Towels, 4 Pack","Quick-Dry Bath Towel Set, 6 Piece","Hand Towels, 6 Pack","Microfiber Duvet Cover Set","Brushed Microfibre Sheet Set","Knit Throw Blanket, 50x60 in","Decorative Throw Pillows, Set of 4","Scented Jar Candle, 14 oz","Wood Wick Candle Set, 3 Pack","Amber Glass Candles, 2 Pack","Collapsible Laundry Hamper","Faux Snake Plant in Pot","Ceramic Planter, 6 inch","Blackout Curtain Panels, 2 Pack"];
const BR = { furn: ["Everhome", "Lumora"], storage: ["Everhome"], light: ["Lumora"], rug: ["Hearthside"], decor: ["Hearthside", "Lumora"], candle: ["Lumora"], kitchen: ["Pantry & Co", "Everhome"], table: ["Pantry & Co"], bath: ["PureBasics"], bed: ["PureBasics", "Hearthside"] };
const T = {
  key: "dn", brandName: "Dailynest", fmt: usd, categories: CATS, cartTitle: "Cart", addLabel: "Add to cart",
  emptyCart: "Your cart is empty.", emptyCta: "Start shopping", relatedCount: 5, postcode: /^\d{6}$/, deliveryOk: "",
  products: Catalog.build({
    names: NAMES, brands: BR, price: u => Math.max(2, Math.round(u * .28)) * 100 - 1,
    catMap: { furn: "furniture", storage: "storage", light: "lighting", rug: "rugs", decor: "decor", candle: "decor", kitchen: "kitchen", table: "kitchen", bath: "bath", bed: "bedding" },
    blurb: p => `Great value ${p.type.toLowerCase()} for everyday living. Easy to assemble and easy to care for.`
  }),
  bands: [{ label: "Under ₹1,000", min: 0, max: 1000 }, { label: "₹1,000 to ₹3,000", min: 1000, max: 3000 }, { label: "₹3,000 to ₹10,000", min: 3000, max: 10000 }, { label: "₹10,000 and above", min: 10000 }],
  lbl: { all: "All home", sale: "Price drops", new: "New" },
  sorts: [["f", "Best match"], ["lo", "Price: low to high"], ["hi", "Price: high to low"], ["top", "Popular"], ["disc", "Biggest savings"]],
  pdpNote: p => `<span class="roll">${T.pct(p) ? "Price drop" : "Everyday low price"}</span> Free delivery above ₹1,500 · Or collect from a store`,
  pdpExtra: () => "",
  accordions: p => [["About this item", p.blurb], ["Specifications", "Dimensions, materials and assembly details are listed on the product label and in the manual."], ["Returns", "Returns within 30 days at any store with the bill."]],
  info(p, A) {
    const o = (p.opts || []).map(op => `<div class="opt-label">${op.label}: <b data-ol="${op.label}">${op.values[0]}</b></div><div class="chips" data-opt="${op.label}">${op.values.map((v, i) => `<button class="chip ${op.sw ? "sw" : ""}" data-v="${v}" ${op.sw ? `style="background:${op.sw[i]}" aria-label="${v}"` : ""}>${op.sw ? "" : v}</button>`).join("")}</div>`).join("");
    return `<div class="p-brand">${p.brand}</div><h1 class="p-title">${p.name}</h1>
      <div class="p-price">${p.was ? `<span class="now">Now</span>` : ""}<b class="big">${priceHTML(p.price)}</b>${p.was ? `<s>${usd(p.was)}</s><em>You save ${usd(p.was - p.price)}</em>` : ""}</div><div class="p-note">${T.pdpNote(p)}</div>
      ${o}<div class="p-buy"><div class="qty"><button id="qm" aria-label="Less">−</button><span id="q">1</span><button id="qp" aria-label="More">+</button></div><button class="btn-main btn-add" id="addbtn">Add to cart</button><button class="btn-wish ${A.isWish(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save">♡</button></div>
      ${T.pdpExtra(p)}<div class="p-acc">${T.accordions(p).map((a, i) => `<details ${i ? "" : "open"}><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join("")}</div>`;
  },
  cartFooter: ({ tot, was }) => `<div class="tot"><span>Estimated total</span><b>${usd(tot)}</b></div>${was > tot ? `<p class="note">You're saving ${usd(was - tot)} on this order</p>` : ""}<button class="btn-main btn-block" id="checkout">Continue to checkout</button>`,
  card(p, A) {
    const off = A.T.pct(p);
    return `<article class="card"><a class="im" href="product.html?id=${p.id}" aria-label="${p.name}">${A.T.img(p)}</a>
      <button class="wish ${A.isWish(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save">♡</button>
      <button class="addp" data-add="${p.id}" aria-label="Add ${p.name} to cart">+ Add</button>
      ${off ? `<span class="rb">Price drop</span>` : p.tag ? `<span class="rb alt">${p.tag}</span>` : ""}
      <div class="pc"><b class="${off ? "g" : ""}">${off ? "Now " : ""}${priceHTML(p.price)}</b>${off ? `<s>${usd(p.was)}</s>` : ""}</div>
      <a class="nm" href="product.html?id=${p.id}"><span class="bn">${p.brand}</span> ${p.name}</a><div class="ship">Delivery or store pickup</div></article>`;
  },
  layout(A) {
    const cat = A.qs.get("cat");
    $("#hdr").innerHTML = `<div class="blue"><div class="wrap hr"><a class="logo" href="index.html">daily<b>nest</b><i>✦</i></a>
      <a class="loc" href="help.html#delivery"><span><b>How do you want your items?</b><small>Delivery or store pickup</small></span></a>
      <form class="search" action="shop.html" role="search"><input name="q" placeholder="Search everything at Dailynest online and in store" aria-label="Search" value="${(A.qs.get("q") || "").replace(/"/g, "&quot;")}"><button aria-label="Search"><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='m20 20-4-4'/></svg></button></form>
      <div class="acts"><a class="act" href="track.html"><span>Track</span><b>My order</b></a><a class="act" href="visit.html"><span>Plan a</span><b>Store visit</b></a><button class="act wl" aria-label="Wishlist">♡<span class="cn js-wcount"></span></button><button class="act cartb js-opencart" aria-label="Cart"><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M5 8h14l-1 12H6z'/><path d='M9 8V6a3 3 0 0 1 6 0v2'/></svg><span class="cn js-ccount"></span></button></div></div></div>
      <nav class="pills" aria-label="Shop"><div class="wrap"><a class="dd" href="shop.html">All departments</a><a href="shop.html?sale=1">Price drops</a>${CATS.slice(0, 6).map(c => `<a href="shop.html?cat=${c.id}" class="${cat === c.id ? "on" : ""}">${c.name}</a>`).join("")}<a href="compare.html">Compare</a><a href="help.html">Help</a></div></nav>`;
    $("#ftr").innerHTML = `<div class="wrap"><div class="fg"><div><a class="logo" href="index.html">daily<b>nest</b><i>✦</i></a><p>Everyday low prices on everything for your home. Demo website, not a real store.</p></div>
      <div><h5>Shop</h5><ul>${CATS.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h5>Customer service</h5><ul><li><a href="help.html#contact">Help centre</a></li><li><a href="track.html">Track order</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#contact">Contact us</a></li></ul></div>
      <div><h5>Services</h5><ul><li><a href="wishlist.html">Wishlist</a></li><li><a href="help.html#care">Assembly</a></li></ul></div>
      <div><h5>About</h5><ul><li><a href="help.html#about">Our company</a></li><li><a href="help.html#contact">Stores</a></li></ul></div></div><div class="sm"><span>© 2026 Dailynest Demo. All rights reserved.</span></div></div>`;
  },
  home(A) {
    const P = i => A.T.products[i - 1];
    $("#roll").innerHTML = [28, 24, 31, 18, 7, 13, 35, 33].map(i => A.T.card(P(i), A)).join("");
    $("#flash").innerHTML = [3, 21, 29, 15, 9, 38, 27].map(i => A.T.card(P(i), A)).join("");
    $("#best").innerHTML = [1, 22, 32, 20, 12, 14, 26, 5].map(i => A.T.card(P(i), A)).join("");
    const mv = (r, d) => r.scrollBy({ left: d * r.clientWidth * .85, behavior: "smooth" });
    $$("[data-rail]").forEach(b => b.onclick = () => mv($("#" + b.dataset.rail), +b.dataset.d));
  }
};
Core.boot(T);
