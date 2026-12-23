/* Marlow & Main: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "home-marlow",
 "name": "Marlow & Main",
 "email": "hello@marlowmain.example",
 "compare": true,
 "delivery": {
  "free": 5000,
  "local": 149,
  "region": 249,
  "far": 449
 },
 "showrooms": [
  {
   "name": "Marlow & Main Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Marlow & Main Anna Nagar",
   "area": "Anna Nagar, Chennai"
  },
  {
   "name": "Marlow & Main Edappally",
   "area": "Edappally, Kochi"
  }
 ],
 "staff": [
  {
   "name": "Sana Ibrahim",
   "role": "Design consultant",
   "img": "images/t-staff-designer.jpg"
  },
  {
   "name": "Aditya Rao",
   "role": "Store manager",
   "img": "images/t-staff-manager.jpg"
  },
  {
   "name": "Divya Nambiar",
   "role": "Table and gifting",
   "img": "images/t-staff-consultant.jpg"
  }
 ],
 "visit": {
  "title": "Book a design appointment",
  "text": "One to one help with layouts, colours and a shopping list, in store or on video."
 },
 "returns": "Unused items can be returned within 30 days. Candles and personalised items are excluded unless damaged.",
 "care": "Care instructions are on each product label. Wash new linens once before use.",
 "about": "Marlow & Main is a made-up furniture and homeware store used to show what a modern shop can do.",
 "sample": [
  "Lana Coffee Table × 1",
  15699,
  "Amber Glass Candle × 2",
  2598,
  "Basque Dining Table × 1",
  40499
 ],
 "cartKey": "mm_cart",
 "wishKey": "mm_wish"
}, {
  pdp: { info: "#info", gallery: "#gal" },
  categories: () => T.categories,
  products: () => T.products.map(p => ({ id: p.id, name: p.name, price: p.price, was: p.was || 0, img: T.imgSrc(p), cat: p.cat, catName: (T.categories.find(c => c.id === p.cat) || {}).name, brand: p.brand, desc: p.blurb, choices: (p.opts || []).map(o => `${o.label}: ${o.values.join(", ")}`).join("; ") })),
  variant: (l, p) => Object.values(l.sel || {}).join(" · ")
});
