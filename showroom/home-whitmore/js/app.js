/* Whitmore & Co — The White Company-inspired home & gifts store (original design). Uses core.js + catalog.js. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const gbp = n => "₹" + n.toLocaleString("en-IN");
const CATS = [{ id: "bed", name: "Bed" }, { id: "bath", name: "Bath" }, { id: "living", name: "Living" }, { id: "dining", name: "Dining" }, { id: "fragrance", name: "Candles & Fragrance" }, { id: "decor", name: "Accessories" }];
const NAMES = ["Chelsea Velvet Sofa","Barnsley Armchair","Portland Oak Dining Table","Ashbourne Dining Chair","Norfolk Coffee Table","Wiltshire Upholstered Bed","Fulham Bookcase","Clarendon Writing Desk","Marlowe Media Unit","Holland Console Table","Kensington Floor Lamp","Selsey Pendant Light","Antibes Ceramic Table Lamp","Sorrento Woven Rug","Lindisfarne Wool Rug","Seychelles Ceramic Vases","Belgravia Oval Mirror","Nordic Stainless Cookware Set","Cornish Speckled Skillets","Pimlico Espresso Machine","Olive Serving Board","Beech Chopping Board","Provence Dinner Plates","Whitby Dinner Set","Chiltern Wine Glasses","Hebridean Stoneware Mugs","Classic Porcelain Mug","Folded Cotton Bath Towels","Eden Bath Towel Set","Super Soft Hand Towels","Cotton Cashmere Duvet Cover","Egyptian Cotton Sheet Set","Chunky Cotton Throw","Linen Cushion Set","Cotton Scented Candle","Wood-Wick Candle Set","Amber Glass Candle Duo","Folding Laundry Hamper","Sansevieria Planter","Ceramic Pilea Pot","Belgian Linen Curtains"];
const T = {
  key: "wc", brandName: "Whitmore & Co", fmt: gbp, categories: CATS, cartTitle: "Your bag", addLabel: "Add to bag",
  emptyCart: "Your bag is empty.", emptyCta: "Continue shopping", relatedCount: 4, postcode: /^\d{6}$/, deliveryOk: "",
  products: Catalog.build({
    names: NAMES, price: u => Math.round(u * .4) * 100 - 1,
    catMap: { furn: "living", storage: "living", light: "living", rug: "living", decor: "decor", candle: "fragrance", kitchen: "dining", table: "dining", bath: "bath", bed: "bed" },
    blurb: p => `Considered design and natural materials. This ${p.type.toLowerCase()} is made to feel lovely every single day.`
  }),
  bands: [{ label: "Under ₹2,000", min: 0, max: 2000 }, { label: "₹2,000 to ₹5,000", min: 2000, max: 5000 }, { label: "₹5,000 to ₹15,000", min: 5000, max: 15000 }, { label: "₹15,000 and above", min: 15000 }],
  facetsOff: ["brand", "rating"], lbl: { all: "All products", sale: "Offers", new: "New in" },
  sorts: [["f", "Recommended"], ["lo", "Price: low to high"], ["hi", "Price: high to low"], ["top", "Popular"]],
  pdpNote: () => "Free delivery above ₹4,000. Pay on delivery or in store.",
  pdpExtra: () => "",
  accordions: p => [["Description", p.blurb], ["Dimensions & care", "Full measurements and care guidance are provided on the product label and in our care guide."], ["Delivery & returns", "Delivery time depends on your PIN code. Returns within 30 days."]],
  cartFooter: ({ tot }) => `<div class="tot"><span>Subtotal</span><b>${gbp(tot)}</b></div><p class="note">${tot >= 4000 ? "Your order qualifies for free delivery." : "Spend " + gbp(4000 - tot) + " more for free delivery."}</p><button class="btn-main btn-block" id="checkout">Checkout</button>`,
  card(p, A) {
    const off = A.T.pct(p), price = p.was ? `<s>${gbp(p.was)}</s> <b class="sale">${gbp(p.price)}</b>` : `<b>${gbp(p.price)}</b>`;
    return `<article class="card"><a class="im" href="product.html?id=${p.id}" aria-label="${p.name}">${A.T.img(p)}${off ? `<span class="tg">-${off}%</span>` : p.tag ? `<span class="tg">${p.tag}</span>` : ""}</a>
      <div class="ln"><a class="nm" href="product.html?id=${p.id}">${p.name}</a><button class="plus" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
      <div class="pr">${price}</div></article>`;
  },
  layout(A) {
    const cat = A.qs.get("cat");
    $("#top").innerHTML = `<div class="wrap"><span></span><span>Seasonal offers on selected pieces</span><span class="r"><a href="visit.html">Book a visit</a><a href="track.html">Order status</a><a href="help.html">Help</a></span></div>`;
    $("#hdr").innerHTML = `<div class="wrap hr"><div class="l"><button aria-label="Menu" id="mbtn" data-sxmenu><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M4 7h16M4 12h16M4 17h16'/></svg></button><form class="search" action="shop.html" role="search"><span><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='m20 20-4-4'/></svg></span><input name="q" placeholder="Search" aria-label="Search" value="${(A.qs.get("q") || "").replace(/"/g, "&quot;")}"></form></div>
      <a class="logo" href="index.html">WHITMORE &amp; CO<small>BENGALURU</small></a>
      <div class="r"><button aria-label="Wishlist"><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z'/></svg><span class="cn js-wcount"></span></button><button class="js-opencart" aria-label="Bag"><svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M5 8h14l-1 12H6z'/><path d='M9 8V6a3 3 0 0 1 6 0v2'/></svg><span class="cn js-ccount"></span></button></div></div>
      <nav class="nav" aria-label="Shop"><div class="wrap"><a href="shop.html?tag=New">New In</a><a href="shop.html">Gifts</a>${CATS.map(c => `<a href="shop.html?cat=${c.id}" class="${cat === c.id ? "on" : ""}">${c.name}</a>`).join("")}<a href="shop.html?sale=1">Offers</a><a href="visit.html">Visit us</a></div></nav>`;
    $("#band").innerHTML = `Pay on delivery or at the store. No online payment.`;
    $("#ftr").innerHTML = `<div class="wrap"><div class="fg"><div><div class="logo">WHITMORE &amp; CO<small>BENGALURU</small></div><p>Beautifully simple homeware, bed linen and gifts. Demo website, not a real store.</p></div>
      <div><h5>Shop</h5><ul>${CATS.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h5>Help</h5><ul><li><a href="help.html#delivery">Delivery</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="track.html">Track order</a></li><li><a href="help.html#contact">Contact us</a></li></ul></div>
      <div><h5>About</h5><ul><li><a href="help.html#about">Our story</a></li><li><a href="help.html#contact">Stores</a></li></ul></div></div><div class="sm"><span>© 2026 Whitmore &amp; Co Demo</span></div></div>`;
  },
  home(A) {
    const P = i => A.T.products[i - 1];
    $("#gifts").innerHTML = [35, 36, 12, 33, 31, 26, 25, 34].map(i => A.T.card(P(i), A)).join("");
    $("#fav").innerHTML = [30, 28, 32, 29, 38, 37, 17, 15].map(i => A.T.card(P(i), A)).join("");
    const mv = (r, d) => r.scrollBy({ left: d * r.clientWidth * .85, behavior: "smooth" });
    $$("[data-rail]").forEach(b => b.onclick = () => mv($("#" + b.dataset.rail), +b.dataset.d));
    $("#nl").onsubmit = e => { e.preventDefault(); A.toast("Thank you (demo)"); e.target.reset(); };
  }
};
Core.boot(T);
