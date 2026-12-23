/* Cardinal Home: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "home-tarrow",
 "name": "Cardinal Home",
 "email": "hi@cardinalhome.example",
 "compare": false,
 "delivery": {
  "free": 2000,
  "local": 79,
  "region": 149,
  "far": 299
 },
 "showrooms": [
  {
   "name": "Cardinal Home Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Cardinal Home R S Puram",
   "area": "R S Puram, Coimbatore"
  },
  {
   "name": "Cardinal Home Mavoor Road",
   "area": "Mavoor Road, Kozhikode"
  }
 ],
 "staff": [
  {
   "name": "Asha George",
   "role": "Home helper",
   "img": "images/t-staff-consultant.jpg"
  },
  {
   "name": "Manoj Kumar",
   "role": "Store lead",
   "img": "images/t-staff-manager.jpg"
  },
  {
   "name": "Ria Sen",
   "role": "Decor advisor",
   "img": "images/t-staff-designer.jpg"
  }
 ],
 "visit": {
  "title": "Drop in, or book a helper",
  "text": "Choose a time and someone will pull the pieces out for you to see."
 },
 "returns": "Unused items can be returned within 30 days at any store.",
 "care": "Care instructions are on each product label. Most bedding and towels are machine washable.",
 "about": "Cardinal Home is a made-up home store used to show what a friendly everyday shop can do.",
 "sample": [
  "Mid-Century Coffee Table × 1",
  11199,
  "Glass Jar Candle, 11oz × 2",
  1798,
  "Round Dining Table, 4-Seat × 1",
  28799
 ],
 "cartKey": "ch_cart",
 "wishKey": "ch_wish"
}, {
  pdp: { info: "#info", gallery: "#gal" },
  categories: () => T.categories,
  products: () => T.products.map(p => ({ id: p.id, name: p.name, price: p.price, was: p.was || 0, img: T.imgSrc(p), cat: p.cat, catName: (T.categories.find(c => c.id === p.cat) || {}).name, brand: p.brand, desc: p.blurb, choices: (p.opts || []).map(o => `${o.label}: ${o.values.join(", ")}`).join("; ") })),
  variant: (l, p) => Object.values(l.sel || {}).join(" · ")
});
