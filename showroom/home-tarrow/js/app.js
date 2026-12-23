/* Cardinal Home — Target-inspired red & white home store (original design). Uses core.js + catalog.js. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const usd = n => "₹" + n.toLocaleString("en-IN");
const CATS = [{ id: "furniture", name: "Furniture" }, { id: "kitchen", name: "Kitchen & Dining" }, { id: "bedding", name: "Bedding" }, { id: "bath", name: "Bath" }, { id: "decor", name: "Décor & Candles" }, { id: "storage", name: "Storage" }, { id: "lighting", name: "Lighting" }, { id: "rugs", name: "Rugs & Curtains" }];
const NAMES = ["Velvet Sofa with Tufted Arms","Wood Frame Accent Chair","Round Dining Table, 4-Seat","Wooden Dining Chair, Set of 2","Mid-Century Coffee Table","Upholstered Queen Bed Frame","Open Bookcase, 5-Shelf","Writing Desk with Drawer","Media Console for 55\" TVs","Entryway Console Table","Arc Floor Lamp","Dome Pendant Light","Ceramic Table Lamp","Textured Area Rug, 5'x7'","Wool-Blend Area Rug, 8'x10'","Ceramic Vase Set, 3pc","Oval Wood Frame Mirror","Stainless Steel Cookware Set, 10pc","Speckled Enamel Skillet Set","Compact Espresso Machine","Slate & Acacia Serving Board","Bamboo Cutting Board","Stoneware Dinner Plates, 12pc","Porcelain Dinnerware Set, 16pc","Stemmed Wine Glasses, 6pk","Stoneware Mugs, 4pk","Classic Ceramic Mug, 16oz","Cotton Bath Towels, 4pk","Quick-Dry Bath Towel Set, 6pc","Cotton Hand Towels, 6pk","Washed Cotton Duvet Cover Set","Cotton Percale Sheet Set","Chunky Knit Throw Blanket","Woven Throw Pillow Set, 4pk","Glass Jar Candle, 11oz","Wood Wick Candle Set, 3pc","Amber Glass Candle, 2pk","Folding Laundry Hamper","Faux Snake Plant in Pot","Ceramic Planter, 6\"","Blackout Curtain Panels, 2pk"];
const BR = { furn: ["Hollowood", "Casa Verde"], storage: ["Hollowood"], light: ["Lumora"], rug: ["Casa Verde"], decor: ["Casa Verde", "Lumora"], candle: ["Lumora"], kitchen: ["Pinecrest", "Everly"], table: ["Pinecrest"], bath: ["Everly"], bed: ["Everly", "Casa Verde"] };
const T = {
  key: "ch", brandName: "Cardinal Home", fmt: usd, categories: CATS, cartTitle: "Cart", addLabel: "Add to cart",
  emptyCart: "Your cart is empty.", emptyCta: "Start shopping", relatedCount: 5, postcode: /^\d{6}$/, deliveryOk: "",
  products: Catalog.build({
    names: NAMES, brands: BR, price: u => Math.max(2, Math.round(u * .32)) * 100 - 1,
    catMap: { furn: "furniture", storage: "storage", light: "lighting", rug: "rugs", decor: "decor", candle: "decor", kitchen: "kitchen", table: "kitchen", bath: "bath", bed: "bedding" },
    blurb: p => `A fresh, easy-to-style ${p.type.toLowerCase()} that works in any room. Thoughtfully designed with simple care.`
  }),
  bands: [{ label: "Under ₹1,000", min: 0, max: 1000 }, { label: "₹1,000 to ₹3,000", min: 1000, max: 3000 }, { label: "₹3,000 to ₹10,000", min: 3000, max: 10000 }, { label: "₹10,000 and above", min: 10000 }],
  lbl: { all: "All home", sale: "Clearance & deals", new: "New arrivals" },
  sorts: [["f", "Featured"], ["top", "Popular"], ["lo", "Price: low to high"], ["hi", "Price: high to low"], ["disc", "Biggest savings"]],
  pdpNote: () => `Free delivery above ₹2,000 · Or collect from a store`,
  pdpExtra: () => "",
  accordions: p => [["Highlights", p.blurb], ["Specifications", "Materials, dimensions and care are listed on the product label. Wipe clean with a soft, damp cloth."], ["Shipping & returns", "Free delivery above ₹2,000. Returns within 30 days."]],
  cartFooter: ({ tot, was }) => `<div class="tot"><span>Subtotal</span><b>${usd(tot)}</b></div>${was > tot ? `<p class="note">Total savings ${usd(was - tot)}</p>` : ""}<p class="sub">${tot >= 2000 ? "You have free delivery" : "Add " + usd(2000 - tot) + " for free delivery"}</p><button class="btn-main btn-block" id="checkout">Check out</button>`,
  card(p, A) {
    const off = A.T.pct(p), top = false;
    return `<article class="card"><a class="im" href="product.html?id=${p.id}" aria-label="${p.name}">${A.T.img(p)}</a>
      <button class="wish ${A.isWish(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save">♡</button>
      <div class="tags">${p.tag === "New" ? `<span class="nw">New</span>` : ""}</div>
      <div class="pr"><b>${usd(p.price)}</b>${off ? `<span class="reg">reg ${usd(p.was)}</span><span class="sale">Sale</span>` : ""}</div>
      <a class="nm" href="product.html?id=${p.id}">${p.name}</a><div class="bd">${p.brand}</div>
      <button class="add" data-add="${p.id}">Add to cart</button></article>`;
  },
  layout(A) {
    const cat = A.qs.get("cat");
    $("#top").innerHTML = `<div class="wrap"><a href="help.html#delivery">Delivery across South India</a><span class="r"><a href="visit.html">Book a helper</a><a href="track.html">Order status</a><a href="help.html#contact">Find stores</a></span></div>`;
    $("#hdr").innerHTML = `<div class="wrap hr2"><a class="logo" href="index.html"><span class="mk">⌂</span>cardinal</a>
      <button class="cats" id="cbtn2" aria-label="Menu" data-sxmenu><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M4 7h16M4 12h16M4 17h16'/></svg> <span>Menu</span></button>
      <form class="search" action="shop.html" role="search"><input name="q" placeholder="What can we help you find?" aria-label="Search" value="${(A.qs.get("q") || "").replace(/"/g, "&quot;")}"><button aria-label="Search"><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='m20 20-4-4'/></svg></button></form>
      <div class="ic"><button class="wl" aria-label="Wishlist">♡<span class="cn js-wcount"></span></button><button class="js-opencart" aria-label="Cart"><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M5 8h14l-1 12H6z'/><path d='M9 8V6a3 3 0 0 1 6 0v2'/></svg><span class="cn js-ccount"></span></button></div></div>
      <nav class="nav" aria-label="Shop"><div class="wrap"><a href="shop.html?tag=New">New &amp; now</a>${CATS.map(c => `<a href="shop.html?cat=${c.id}" class="${cat === c.id ? "on" : ""}">${c.name}</a>`).join("")}<a href="shop.html?sale=1" class="sale">Deals &amp; clearance</a></div></nav>`;
    $("#ftr").innerHTML = `<div class="join"><div class="wrap"><div><h3>Rather see it first?</h3><p>Pick a time and a helper will set the pieces out for you.</p></div><a class="btn-w" href="visit.html">Book a visit</a></div></div>
      <div class="dk"><div class="wrap"><div class="fg"><div><a class="logo" href="index.html"><span class="mk">⌂</span>cardinal</a><p>Fresh, affordable style for every room. Demo website, not a real store.</p></div>
      <div><h5>Shop</h5><ul>${CATS.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h5>Help</h5><ul><li><a href="track.html">Order status</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#delivery">Shipping &amp; delivery</a></li><li><a href="help.html#contact">Contact us</a></li></ul></div>
      <div><h5>Services</h5><ul><li><a href="wishlist.html">Wishlist</a></li><li><a href="help.html#care">Assembly</a></li></ul></div>
      <div><h5>About</h5><ul><li><a href="help.html#about">Our story</a></li><li><a href="help.html#contact">Stores</a></li></ul></div></div><div class="sm"><span>© 2026 Cardinal Home Demo</span></div></div></div>`;
  },
  home(A) {
    const P = i => A.T.products[i - 1];
    $("#top10").innerHTML = [35, 12, 33, 25, 28, 31, 34, 22].map(i => A.T.card(P(i), A)).join("");
    $("#fresh").innerHTML = [2, 11, 38, 14, 19, 40, 16, 23].map(i => A.T.card(P(i), A)).join("");
    $("#deal").innerHTML = [1, 18, 24, 7, 30, 15, 5].map(i => A.T.card(P(i), A)).join("");
    const mv = (r, d) => r.scrollBy({ left: d * r.clientWidth * .85, behavior: "smooth" });
    $$("[data-rail]").forEach(b => b.onclick = () => mv($("#" + b.dataset.rail), +b.dataset.d));
  }
};
Core.boot(T);
