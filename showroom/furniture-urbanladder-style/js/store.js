/* Woodlane: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "furniture-urbanladder-style",
 "name": "Woodlane",
 "email": "help@woodlane.example",
 "compare": true,
 "delivery": {
  "free": 20000,
  "local": 399,
  "region": 799,
  "far": 1399
 },
 "showrooms": [
  {
   "name": "Woodlane Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Woodlane Anna Nagar",
   "area": "Anna Nagar, Chennai"
  },
  {
   "name": "Woodlane Edappally",
   "area": "Edappally, Kochi"
  }
 ],
 "staff": [
  {
   "name": "Priya Suresh",
   "role": "Home advisor",
   "img": "images/t-staff-consultant.jpg"
  },
  {
   "name": "Karthik Iyer",
   "role": "Store manager",
   "img": "images/t-staff-manager.jpg"
  },
  {
   "name": "Neha Dsouza",
   "role": "Interior designer",
   "img": "images/t-staff-designer.jpg"
  }
 ],
 "visit": {
  "title": "Book a free consultation",
  "text": "Meet at a store, at home or on video. Tell us the room and the budget."
 },
 "returns": "Eligible items can be returned within 10 days of delivery if unused.",
 "care": "Our carpenters assemble at your home. Wipe with a soft dry cloth and use mats under hot vessels.",
 "about": "Woodlane is a made-up direct-to-home furniture brand used to show what an online shop can do.",
 "sample": [
  "Havn Lounge Chair × 1",
  13999,
  "Tall Dining Chair × 4",
  17196,
  "Dromm Queen Bed × 1",
  28999
 ],
 "cartKey": "wl_cart",
 "wishKey": "wl_wish"
}, {
  pdp: { info: "#info", gallery: "#gal" },
  categories: () => CATEGORIES,
  products: () => PRODUCTS.map(p => ({ id: p.id, name: p.name, price: p.price, was: p.mrp, img: `images/u${String(p.id).padStart(2, "0")}.jpg`, catName: (CATEGORIES.find(c => c.id === p.cat) || {}).name, cat: p.cat, material: p.mat, desc: p.mat, choices: p.cn.join(", ") })),
  variant: (l, p) => PRODUCTS.find(x => x.id === l.id).cn[l.ci]
});
