/* Whitmore & Co: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "home-whitmore",
 "name": "Whitmore & Co",
 "email": "hello@whitmoreandco.example",
 "compare": false,
 "delivery": {
  "free": 4000,
  "local": 149,
  "region": 249,
  "far": 449
 },
 "showrooms": [
  {
   "name": "Whitmore & Co Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Whitmore & Co Edappally",
   "area": "Edappally, Kochi"
  },
  {
   "name": "Whitmore & Co Anna Nagar",
   "area": "Anna Nagar, Chennai"
  }
 ],
 "staff": [
  {
   "name": "Leela Menon",
   "role": "Bed and bath stylist",
   "img": "images/t-staff-consultant.jpg"
  },
  {
   "name": "Arjun Pai",
   "role": "Store manager",
   "img": "images/t-staff-manager.jpg"
  },
  {
   "name": "Maya Chacko",
   "role": "Gifting advisor",
   "img": "images/t-staff-designer.jpg"
  }
 ],
 "visit": {
  "title": "A quiet appointment",
  "text": "Feel the linens, try the fragrances and put a gift list together with one of us."
 },
 "returns": "Unused items can be returned within 30 days in their original packaging.",
 "care": "Wash linen at 30 degrees and dry in shade. Trim candle wicks before each use.",
 "about": "Whitmore & Co is a made-up homeware and gifting house used to show what a calm, simple shop can do.",
 "sample": [
  "Norfolk Coffee Table × 1",
  13999,
  "Cotton Scented Candle × 2",
  2198,
  "Portland Oak Dining Table × 1",
  35999
 ],
 "cartKey": "wc_cart",
 "wishKey": "wc_wish"
}, {
  pdp: { info: "#info", gallery: "#gal" },
  categories: () => T.categories,
  products: () => T.products.map(p => ({ id: p.id, name: p.name, price: p.price, was: p.was || 0, img: T.imgSrc(p), cat: p.cat, catName: (T.categories.find(c => c.id === p.cat) || {}).name, brand: p.brand, desc: p.blurb, choices: (p.opts || []).map(o => `${o.label}: ${o.values.join(", ")}`).join("; ") })),
  variant: (l, p) => Object.values(l.sel || {}).join(" · ")
});
