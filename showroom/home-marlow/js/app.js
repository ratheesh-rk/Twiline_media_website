/* Marlow & Main — Crate & Barrel-inspired home store (original design). Uses core.js + catalog.js. */
const usd = n => "₹" + n.toLocaleString("en-IN");
const CATS = [
  { id: "furniture", name: "Furniture" }, { id: "tabletop", name: "Tabletop & Bar" }, { id: "kitchen", name: "Kitchen" },
  { id: "bedding", name: "Bedding" }, { id: "bath", name: "Bath" }, { id: "decor", name: "Décor & Pillows" },
  { id: "rugs", name: "Rugs" }, { id: "lighting", name: "Lighting" }
];
const NAMES = ["Fenway Velvet Sofa","Dunmore Accent Chair","Basque Dining Table","Tobin Wood Dining Chair","Lana Coffee Table","Avery Upholstered Bed","Mason Open Bookcase","Hollis Writing Desk","Ridley Media Console","Ashby Console Table","Archer Floor Lamp","Isla Pendant Light","Caro Ceramic Table Lamp","Marais Woven Rug","Hartley Wool Rug","Tessa Ceramic Vases","Odessa Oval Mirror","Cuisine Stainless Cookware Set","Cobalt Speckled Skillet Set","Barista Espresso Machine","Slate Serving Board","Maple Cutting Board","Mosaic Dinner Plates","Silverline Dinnerware Set","Crisp Wine Glasses","Pantry Stoneware Mugs","Everyday Porcelain Mug","Fern Organic Bath Towels","Moss Bath Towel Set","Plush Hand Towels","Linen Duvet Cover Set","Percale Sheet Set","Waffle Cotton Throw","Woven Cushion Set","Amber Glass Candle","Wood-Wick Candle Trio","Amber Candle Duo","Foldaway Laundry Hamper","Snake Plant Planter","Pilea Ceramic Planter","Belgian Linen Curtains"];

const T = {
  key: "mm", brandName: "Marlow & Main", fmt: usd, categories: CATS, cartTitle: "Your cart", addLabel: "Add to cart",
  emptyCart: "Your cart is empty.", emptyCta: "Keep shopping", relatedCount: 4, postcode: /^\d{6}$/, deliveryOk: "✓ Delivers in 5–10 days",
  products: Catalog.build({
    names: NAMES, price: u => Math.round(u * .45) * 100 - 1,
    catMap: { furn: "furniture", storage: "furniture", light: "lighting", rug: "rugs", decor: "decor", candle: "decor", kitchen: "kitchen", table: "tabletop", bath: "bath", bed: "bedding" },
    blurb: p => `A considered ${p.type.toLowerCase()} in natural materials, designed in-house and built to be used every day.`
  }),
  bands: [{ label: "Under ₹2,000", min: 0, max: 2000 }, { label: "₹2,000 to ₹6,000", min: 2000, max: 6000 }, { label: "₹6,000 to ₹20,000", min: 6000, max: 20000 }, { label: "₹20,000 and above", min: 20000 }],
  facetsOff: ["brand", "rating"], lbl: { all: "All products", sale: "Sale", new: "New arrivals" },
  pdpNote: () => `Free delivery above ₹5,000. Pay on delivery or in store.`,
  pdpExtra: () => "",
  accordions: p => [["Details", p.blurb], ["Dimensions & care", "Full dimensions and care instructions are on the spec sheet. Spot clean or wipe with a soft cloth."], ["Shipping & returns", "Free delivery above ₹5,000. Returns accepted within 30 days on unused items."]],
  cartFooter: ({ tot }) => `<div class="tot"><span>Subtotal</span><b>${usd(tot)}</b></div><p class="note">${tot >= 5000 ? "You qualify for free delivery." : "Add " + usd(5000 - tot) + " more for free delivery."}</p><button class="btn-main btn-block" id="checkout">Checkout</button>`,
  card(p, A) {
    const off = A.T.pct(p), tag = off ? `<span class="tg sale">${off}% off</span>` : p.tag ? `<span class="tg">${p.tag}</span>` : "";
    return `<article class="card"><a class="im" href="product.html?id=${p.id}" aria-label="${p.name}">${tag}${A.T.img(p)}</a>
      <button class="wish ${A.isWish(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save ${p.name}">♡</button>
      <a class="nm" href="product.html?id=${p.id}">${p.name}</a>
      <div class="pr">${p.was ? `<s>${usd(p.was)}</s> ` : ""}<b class="${p.was ? "sale" : ""}">${usd(p.price)}</b></div>
      <button class="qa" data-add="${p.id}">Quick add</button></article>`;
  },
  layout(A) {
    const cat = A.qs.get("cat"), page = document.body.dataset.page;
    $("#brands").innerHTML = `<div class="wrap"><span class="b on">Marlow&amp;Main</span><span class="m">Free design appointments in store or on video. <a href="visit.html?type=design"><u>Book</u></a></span></div>`;
    $("#hdr").innerHTML = `<div class="wrap hr"><form class="search" action="shop.html" role="search"><input name="q" placeholder="What can we help you find?" aria-label="Search" value="${(A.qs.get("q") || "").replace(/"/g, "&quot;")}"><button aria-label="Search">⌕</button></form>
      <a class="logo" href="index.html">Marlow<i>&amp;</i>Main</a>
      <div class="ics"><button aria-label="Wishlist">♡<span class="cn js-wcount"></span></button><button class="js-opencart" aria-label="Cart"><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M5 8h14l-1 12H6z'/><path d='M9 8V6a3 3 0 0 1 6 0v2'/></svg><span class="cn js-ccount"></span></button></div></div>
      <nav class="n1" aria-label="Featured"><div class="wrap"><a href="shop.html?tag=New">New</a><a href="wishlist.html">Gift list</a><a href="visit.html?type=design">Design services</a><a href="compare.html">Compare</a><a href="track.html">Order status</a><a href="help.html">Help</a></div></nav>
      <nav class="n2" aria-label="Departments"><div class="wrap">${CATS.map(c => `<a href="shop.html?cat=${c.id}" class="${page === "shop" && cat === c.id ? "on" : ""}">${c.name}</a>`).join("")}<a href="shop.html?sale=1" class="sale">Sale</a></div></nav>
      <div class="promos"><div class="wrap"><div><b>Free delivery above ₹5,000</b><span>Bengaluru, Kerala, Tamil Nadu</span></div><div><b>Sale on selected pieces</b><span>While stock lasts</span></div><div><b>Open every day</b><span>10 am to 8 pm</span></div><div><b>Free design help</b><span>Book online or in store</span></div></div></div>`;
    $("#ftr").innerHTML = `<div class="wrap"><div class="fg"><div><a class="logo" href="index.html">Marlow<i>&amp;</i>Main</a><p>Modern furniture and homewares for every room. Demo website, not a real store.</p></div>
      <div><h5>Shop</h5><ul>${CATS.slice(0, 6).map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h5>Services</h5><ul><li><a href="visit.html?type=design">Design services</a></li><li><a href="wishlist.html">Wishlist</a></li></ul></div>
      <div><h5>Help</h5><ul><li><a href="track.html">Order status</a></li><li><a href="help.html#delivery">Shipping</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#contact">Contact us</a></li></ul></div>
      <div><h5>Company</h5><ul><li><a href="help.html#about">About</a></li><li><a href="help.html#contact">Stores</a></li></ul></div></div><div class="sm"><span>© 2026 Marlow &amp; Main Demo</span></div></div>`;
  },
  home(A) {
    const P = id => A.T.products[id - 1];
    $("#new").innerHTML = [1, 2, 11, 18, 28, 31, 35, 8].map(i => A.T.card(P(i), A)).join("");
    $("#best").innerHTML = [3, 24, 19, 14, 7, 32, 12, 21].map(i => A.T.card(P(i), A)).join("");
    const mv = (r, d) => r.scrollBy({ left: d * r.clientWidth * .85, behavior: "smooth" });
    $$("[data-rail]").forEach(b => b.onclick = () => mv($("#" + b.dataset.rail), +b.dataset.d));
    $("#nl").onsubmit = e => { e.preventDefault(); A.toast("Thank you (demo)"); e.target.reset(); };
  }
};
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
Core.boot(T);
