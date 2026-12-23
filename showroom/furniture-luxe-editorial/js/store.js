/* Maison Alder: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "furniture-luxe-editorial",
 "name": "Maison Alder",
 "email": "studio@maisonalder.example",
 "compare": true,
 "delivery": {
  "free": 50000,
  "local": 900,
  "region": 1500,
  "far": 2500
 },
 "showrooms": [
  {
   "name": "Maison Alder Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Maison Alder Edappally",
   "area": "Edappally, Kochi"
  },
  {
   "name": "Maison Alder Anna Nagar",
   "area": "Anna Nagar, Chennai"
  }
 ],
 "staff": [
  {
   "name": "Meera Varghese",
   "role": "Senior designer",
   "img": "images/t-staff-designer.jpg"
  },
  {
   "name": "Kavya Raman",
   "role": "Textiles and styling",
   "img": "images/t-staff-consultant.jpg"
  },
  {
   "name": "Rohit Shenoy",
   "role": "Studio manager",
   "img": "images/t-staff-manager.jpg"
  }
 ],
 "visit": {
  "title": "Meet a designer",
  "text": "Share a floor plan or a few photos. The first sitting is about an hour."
 },
 "returns": "In-stock pieces can be returned within 30 days if unused. Made-to-order pieces cannot be returned unless damaged.",
 "care": "Delivery includes unpacking and placing. Vacuum upholstery weekly and blot spills without rubbing.",
 "about": "Maison Alder is a made-up furniture and decor house used to show what a design-led shop can do online.",
 "sample": [
  "Mabel Accent Chair × 1",
  38500,
  "Juno Table Lamp × 2",
  14800,
  "Esme Round Dining Table × 1",
  98000
 ],
 "cartKey": "ma_cart",
 "wishKey": "ma_wish"
}, {
  pdp: { info: "#info", gallery: "#gal" },
  categories: () => CATEGORIES,
  products: () => PRODUCTS.map(p => ({ id: p.id, name: p.name, price: p.price, was: p.was || 0, img: `images/p${String(p.id).padStart(2, "0")}.jpg`, catName: (CATEGORIES.find(c => c.id === p.cat) || {}).name, cat: p.cat, desc: p.blurb, choices: p.finishes.join(", ") })),
  variant: (l, p) => l.finish
});
