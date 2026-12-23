/* Nivasa: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "furniture-pepperfry-style",
 "name": "Nivasa",
 "email": "care@nivasa.example",
 "compare": true,
 "delivery": {
  "free": 5000,
  "local": 299,
  "region": 599,
  "far": 999
 },
 "showrooms": [
  {
   "name": "Nivasa Studio Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Nivasa Studio Edappally",
   "area": "Edappally, Kochi"
  },
  {
   "name": "Nivasa Studio R S Puram",
   "area": "R S Puram, Coimbatore"
  }
 ],
 "staff": [
  {
   "name": "Reshma Pillai",
   "role": "Furniture advisor",
   "img": "images/t-staff-consultant.jpg"
  },
  {
   "name": "Vivek Anand",
   "role": "Studio manager",
   "img": "images/t-staff-manager.jpg"
  },
  {
   "name": "Lin Thomas",
   "role": "Modular and storage",
   "img": "images/t-staff-designer.jpg"
  }
 ],
 "visit": {
  "title": "Visit a Nivasa studio",
  "text": "Sit on the sofas and open the wardrobes before you order. Pick a time and an advisor."
 },
 "returns": "Unused items can be returned within 10 days of delivery. Mattresses and made-to-order items are excluded unless damaged.",
 "care": "Carpenter assembly is included on furniture. Keep engineered wood dry and tighten fittings every six months.",
 "about": "Nivasa is a made-up furniture marketplace used to show what a large catalogue shop can do.",
 "sample": [
  "Havn Wooden Armchair × 1",
  11999,
  "Wren Cotton Bedsheet Set × 2",
  3598,
  "Dromm Queen Size Bed × 1",
  24999
 ],
 "cartKey": "nv_cart",
 "wishKey": "nv_wish"
}, {
  pdp: { info: "#info", gallery: "#mainim" },
  categories: () => CATEGORIES,
  products: () => PRODUCTS.map(p => ({ id: p.id, name: p.name, price: p.price, was: p.mrp, img: `images/n${String(p.id).padStart(2, "0")}.jpg`, catName: (CATEGORIES.find(c => c.id === p.cat) || {}).name, cat: p.cat, brand: p.brand, material: p.mat, desc: p.hl, choices: p.cols.join(", ") })),
  variant: (l, p) => l.col
});
