/* Kanaka & Co: jewellery store template (original design). Uses core.js. Prices and gold rate are samples. */
/* Where the ring configurator is hosted. Change this one line when you deploy. */
const CONFIGURATOR = "../configurator/configure.html";
const inr = n => "\u20B9" + Math.round(n).toLocaleString("en-IN");
const h = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const CATS = [{ id: "rings", name: "Rings" }, { id: "necklaces", name: "Necklaces" }, { id: "earrings", name: "Earrings" }, { id: "bangles", name: "Bangles" }];
/* name, photo, type, metal, price, old price, (unused), (unused), tag, grams, designer preset. All sample figures. */
const DATA = [
  ['Meera Solitaire Ring', 'r1', 'rings', 'Diamond', 48500, 0, 4.8, 126, '', 3.1, 'stone=diamond&shape=princess&setting=prong4&metal=yellow'],
  ['Neelam Sapphire Ring', 'r2', 'rings', '18K gold', 62900, 0, 4.7, 48, 'New', 5.8, 'stone=sapphire&shape=cushion&setting=bezel&metal=yellow&width=4'],
  ['Vine Diamond Band', 'r3', 'rings', 'Diamond', 54200, 61000, 4.6, 37, '', 4.4, 'stone=diamond&setting=halo&metal=yellow&accent=1'],
  ['Poovu Cluster Ring', 'r4', 'rings', '22K gold', 31800, 0, 4.5, 84, '', 4.0, 'stone=morganite&setting=halo&metal=rose'],
  ['Twin Band Ring', 'r5', 'rings', '18K gold', 27400, 0, 4.4, 58, '', 3.6, 'stone=lab&shape=round&metal=rose&accent=1'],
  ["Men's Signet Set", 'r6', 'rings', '22K gold', 86500, 0, 4.6, 29, '', 11.5, ''],
  ['Palakka Choker', 'n1', 'necklaces', '22K gold', 214000, 0, 4.9, 203, 'Bridal', 26.0, ''],
  ['Emerald Drop Set', 'n2', 'necklaces', '22K gold', 168500, 184000, 4.7, 66, '', 19.5, ''],
  ['Temple Haram', 'n3', 'necklaces', '22K gold', 296000, 0, 4.8, 91, '', 36.0, ''],
  ['Thulasi Pendant', 'n4', 'necklaces', '18K gold', 38900, 0, 4.6, 112, '', 5.2, ''],
  ['Loop Pendant Chain', 'n5', 'necklaces', '18K gold', 33500, 0, 4.4, 73, 'New', 4.6, ''],
  ['Curb Link Chain', 'n6', 'necklaces', '22K gold', 121000, 0, 4.7, 158, '', 15.0, ''],
  ['Jimikki Classic', 'e1', 'earrings', '22K gold', 58400, 0, 4.9, 340, '', 7.2, ''],
  ['Mango Jhumka', 'e2', 'earrings', '22K gold', 72600, 0, 4.8, 119, '', 9.0, ''],
  ['Poothali Studs', 'e3', 'earrings', 'Diamond', 44800, 0, 4.7, 95, '', 3.4, ''],
  ['Daily Hoops', 'e4', 'earrings', '18K gold', 18900, 22500, 4.5, 276, '', 2.4, ''],
  ['Droplet Studs', 'e5', 'earrings', '18K gold', 15400, 0, 4.4, 141, 'New', 1.9, ''],
  ['Swirl Drops', 'e6', 'earrings', '18K gold', 22800, 0, 4.3, 57, '', 2.8, ''],
  ['Kerala Vala, set of six', 'b1', 'bangles', '22K gold', 342000, 0, 4.9, 187, 'Bridal', 42.0, ''],
  ['Twisted Hoop Pair', 'b2', 'earrings', '18K gold', 24600, 0, 4.5, 64, '', 3.0, '']
];
const PRODUCTS = DATA.map(([name, img, cat, brand, price, was, r, rv, tag, grams, preset], i) => ({
  id: i + 1, name, img, cat, brand, price, was, r, rv, tag, grams, preset,
  blurb: `${brand === "Diamond" ? "Diamonds set in gold" : brand}, about ${grams} g. Ask to see the hallmark, and the grading report for stones, before you pay.`,
  opts: cat === "rings" ? [{ label: "Ring size", values: ["10", "12", "14", "16", "18"] }] : cat === "bangles" ? [{ label: "Bangle size", values: ["2.4", "2.6", "2.8"] }] : cat === "necklaces" ? [{ label: "Length", values: ["16 in", "18 in", "22 in"] }] : []
}));
const RATE22 = 7450, RATE18 = Math.round(RATE22 * 18 / 22);
const designLink = preset => "design.html" + (preset ? "?preset=" + encodeURIComponent(preset) : "");

const T = {
  key: "kanaka", brandName: "Kanaka & Co", fmt: inr, categories: CATS, cartTitle: "Your bag", addLabel: "Add to bag",
  emptyCart: "Your bag is empty.", emptyCta: "See the collection", relatedCount: 4, postcode: /^\d{6}$/, deliveryOk: "\u2713 Delivery available. We confirm the date by phone.",
  products: PRODUCTS, lbl: { all: "All jewellery", sale: "Offers", new: "New arrivals", brand: "Metal", cat: "Type" }, facetsOff: ["rating"],
  bands: [{ label: "Under \u20B925,000", min: 0, max: 25000 }, { label: "\u20B925,000 to 75,000", min: 25000, max: 75000 }, { label: "\u20B975,000 to 2 lakh", min: 75000, max: 200000 }, { label: "Above 2 lakh", min: 200000 }],
  pdpNote: p => `Sample price. Weight about ${p.grams} g. A real bill follows the gold rate on the day.`,
  pdpExtra: p => `${p.cat === "rings" && p.preset ? `<a class="btn-o make" href="${designLink(p.preset)}">Customise this ring</a>` : ""}<p class="pdp-links"><a href="visit.html?type=Video+call&piece=${p.id}">See it on a video call</a><a href="visit.html?piece=${p.id}">Try it at the store</a>${p.cat === "rings" || p.cat === "bangles" ? `<a href="care.html#size">Find your size</a>` : ""}<a href="care.html">Care</a></p><div class="del"><b>Check delivery</b><div class="pin"><input id="pcode" inputmode="numeric" maxlength="6" placeholder="PIN code" aria-label="PIN code"><button id="pchk">Check</button></div><div id="dmsg" role="status"></div></div>`,
  accordions: p => [["Details", p.blurb], ["Hallmark and certificate", "Check the hallmark on the piece and ask for the grading report for diamonds. (Demo text: the shop's own policy goes here.)"], ["Exchange and returns", "Exchange and buy-back terms go here, including how making charges and stones are treated. (Demo text.)"]],
  cartFooter: ({ tot }) => `<div class="tot"><span>Total</span><b>${inr(tot)}</b></div><p class="note">Making charges and GST are confirmed at billing.</p><a class="btn-main btn-block" href="order.html">Request this order</a>`,
  card(p, A) {
    return `<article class="card"><a class="im" href="product.html?id=${p.id}">${p.tag ? `<span class="tg">${p.tag}</span>` : ""}${A.T.img(p)}</a>
      <button class="wish ${A.isWish(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist" aria-pressed="${A.isWish(p.id)}">\u2661</button>
      <a class="nm" href="product.html?id=${p.id}">${p.name}</a><div class="meta">${p.brand} \u00B7 ${p.grams} g</div>
      <div class="pr">${p.was ? `<s>${inr(p.was)}</s> ` : ""}<b>${inr(p.price)}</b></div>
      <button class="qa" data-add="${p.id}">Add to bag</button></article>`;
  },
  layout(A) {
    const cat = A.qs.get("cat"), page = document.body.dataset.page;
    const more = [["visit.html", "Book a visit", "visit"], ["care.html", "Care and sizes", "care"], ["design.html", "Design a ring", "design"]];
    $("#hdr").innerHTML = `<div class="rate">Sample gold rate, not today's: 22K ${inr(RATE22)} a gram · 18K ${inr(RATE18)}</div>
      <div class="wrap hr"><button class="menubtn" id="menubtn" aria-expanded="false" aria-controls="mainnav">Menu</button>
      <nav class="lnk" id="mainnav" aria-label="Main">${CATS.map(c => `<a href="shop.html?cat=${c.id}" class="${cat === c.id ? "on" : ""}">${c.name}</a>`).join("")}${more.map(([u, t, id]) => `<a class="more ${page === id ? "on" : ""}" href="${u}">${t}</a>`).join("")}</nav>
      <a class="logo" href="index.html">Kanaka<i>&amp;</i>Co</a>
      <div class="ics"><a class="dz" href="visit.html">Book a visit</a><a class="wl" href="wishlist.html" aria-label="Wishlist">\u2661<span class="cn js-wcount"></span></a><button class="js-opencart bag" aria-label="Bag">Bag<span class="cn js-ccount"></span></button></div></div>`;
    $("#ftr").innerHTML = `<div class="wrap"><div class="fg"><div><a class="logo" href="index.html">Kanaka<i>&amp;</i>Co</a><p>Gold and diamond jewellery.</p><p><a href="tel:+910000000000">00000 00000</a><br><a href="mailto:hello@kanakaandco.example">hello@kanakaandco.example</a></p></div>
      <div><h2>Shop</h2><ul>${CATS.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h2>Help</h2><ul><li><a href="design.html">Ring designer</a></li><li><a href="care.html#size">Ring size guide</a></li><li><a href="care.html">Jewellery care</a></li><li><a href="wishlist.html">Wishlist</a></li></ul></div>
      <div><h2>Visit</h2><ul><li>Sultanpet, Palakkad</li><li>10 am to 8 pm, every day</li><li><a href="visit.html">Book a visit or video call</a></li><li><a href="owner.html">Owner view</a></li></ul></div></div><div class="sm"><span>Demo site. Kanaka &amp; Co is a made-up business. Prices and gold rates are samples. Photos are representative stock photos; the people in them are models.</span></div></div>`;
    const mb = $("#menubtn"), set = o => { document.body.classList.toggle("menu-open", o); mb.setAttribute("aria-expanded", o); };
    mb.onclick = () => set(!document.body.classList.contains("menu-open"));
    addEventListener("keydown", e => e.key === "Escape" && set(false));
    addEventListener("click", e => { if (e.target.id === "scrim") mb.setAttribute("aria-expanded", "false"); });
    if (page !== "owner") document.body.insertAdjacentHTML("beforeend", `<div class="dock"><a href="tel:+910000000000">Call</a><a href="${Kit.waUrl("Hello Kanaka & Co, I want to ask about a piece.")}" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="visit.html">Book a visit</a></div>`);
  },
  home(A) {
    const pick = ids => ids.map(i => A.T.card(PRODUCTS[i - 1], A)).join("");
    $("#best").innerHTML = pick([7, 13, 1, 19]);
    $("#new").innerHTML = pick([2, 11, 17, 4]);
  }
};
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const unh = s => String(s).replace(/&(amp|lt|gt|quot);/g, (_, k) => ({ amp: "&", lt: "<", gt: ">", quot: '"' })[k]);
Kit.init({ id: "jewellery-kanaka", name: "Kanaka & Co", statuses: ["New", "Confirmed", "Done", "Cancelled"] });
Kit.seed([
  { kind: "visit", status: "Confirmed", data: { Name: "Sample: Anitha R.", Phone: "00000 00000", Type: "Store visit", Date: Kit.isoDay(1), Time: "10:30 am", Occasion: "Wedding", Pieces: "Palakka Choker" } },
  { kind: "video call", status: "New", data: { Name: "Sample: Deepa M.", Phone: "00000 00000", Type: "Video call", Date: Kit.isoDay(1), Time: "4:00 pm", Occasion: "Gift", Pieces: "Jimikki Classic" } },
  { kind: "visit", status: "New", data: { Name: "Sample: Faisal & Nida", Phone: "00000 00000", Type: "Store visit", Date: Kit.isoDay(3), Time: "12:00 noon", Occasion: "Engagement" } },
  { kind: "order", status: "New", data: { Name: "Sample: George V.", Phone: "00000 00000", Items: "Daily Hoops x 1", "Sample total": "₹18,900", Collect: "Collect at store" } },
  { kind: "order", status: "Confirmed", data: { Name: "Sample: Priya S.", Phone: "00000 00000", Items: "Meera Solitaire Ring (12) x 1", "Sample total": "₹48,500", Collect: "Insured delivery", "PIN code": "678001" } }
]);
Core.boot(T);

/* ---- ring designer page: show the configurator and take its "add to cart" into this shop's bag ---- */
if (document.body.dataset.page === "design") {
  const frame = $("#designer"), preset = new URLSearchParams(location.search).get("preset") || "";
  frame.src = CONFIGURATOR + "?p=ring&embed=1" + (/^[\w=&.%-]*$/.test(preset) && preset ? "#" + preset : "");
  addEventListener("message", e => {
    // only trust messages from our own configurator frame, and treat every value as plain text
    if (e.origin !== new URL(CONFIGURATOR).origin || e.source !== frame.contentWindow || e.data?.type !== "configurator:add") return;
    const d = e.data, price = Number(d.total);
    if (!Number.isFinite(price)) return;
    const lines = String(d.summary || "").split("\n").slice(1).filter(l => /^(Stone|Cut|Size|Setting|Metal|Ring size|Inside engraving):/.test(l));
    const sel = Object.fromEntries(lines.map(l => { const i = l.indexOf(":"); return [h(l.slice(0, i)), h(l.slice(i + 2))]; }).filter(([, v]) => v && v !== "undefined"));
    const image = String(d.image || "");
    Core.addDesign({ name: "Your custom ring", price, data: /^data:image\/(webp|png|jpeg);base64,[\w+/=]+$/.test(image) ? image : "images/r1.jpg", sel });
  });
}
