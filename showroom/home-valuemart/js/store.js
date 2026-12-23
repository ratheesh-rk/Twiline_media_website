/* Dailynest: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "home-valuemart",
 "name": "Dailynest",
 "email": "support@dailynest.example",
 "compare": true,
 "delivery": {
  "free": 1500,
  "local": 49,
  "region": 99,
  "far": 199
 },
 "showrooms": [
  {
   "name": "Dailynest Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Dailynest R S Puram",
   "area": "R S Puram, Coimbatore"
  },
  {
   "name": "Dailynest Pattom",
   "area": "Pattom, Thiruvananthapuram"
  }
 ],
 "staff": [
  {
   "name": "Shalini Murugan",
   "role": "Customer desk",
   "img": "images/t-staff-consultant.jpg"
  },
  {
   "name": "Faisal Rahman",
   "role": "Store manager",
   "img": "images/t-staff-manager.jpg"
  },
  {
   "name": "Grace Paul",
   "role": "Home section",
   "img": "images/t-staff-designer.jpg"
  }
 ],
 "visit": {
  "title": "Plan your store visit",
  "text": "Pick a time and we will keep a staff member free to help with bigger purchases."
 },
 "returns": "Unused items can be returned within 30 days at any store with the bill.",
 "care": "Care and assembly notes are on each product label and in the box.",
 "about": "Dailynest is a made-up value store used to show what an everyday-price home shop can do.",
 "sample": [
  "Round Wood Coffee Table, Walnut × 1",
  9799,
  "Scented Jar Candle, 14 oz × 2",
  1598,
  "6-Seat Wood Dining Table, Honey Oak × 1",
  25199
 ],
 "cartKey": "dn_cart",
 "wishKey": "dn_wish"
}, {
  pdp: { info: "#info", gallery: "#gal" },
  categories: () => T.categories,
  products: () => T.products.map(p => ({ id: p.id, name: p.name, price: p.price, was: p.was || 0, img: T.imgSrc(p), cat: p.cat, catName: (T.categories.find(c => c.id === p.cat) || {}).name, brand: p.brand, desc: p.blurb, choices: (p.opts || []).map(o => `${o.label}: ${o.values.join(", ")}`).join("; ") })),
  variant: (l, p) => Object.values(l.sel || {}).join(" · ")
});
