/* Halden: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "furniture-arhaus-style",
 "name": "Halden",
 "email": "hello@halden.example",
 "compare": true,
 "delivery": {
  "free": 60000,
  "local": 1200,
  "region": 1800,
  "far": 3200
 },
 "showrooms": [
  {
   "name": "Halden Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Halden Edappally",
   "area": "Edappally, Kochi"
  },
  {
   "name": "Halden R S Puram",
   "area": "R S Puram, Coimbatore"
  }
 ],
 "staff": [
  {
   "name": "Anita Kurien",
   "role": "Interior designer",
   "img": "images/t-staff-consultant.jpg"
  },
  {
   "name": "Joel Mathew",
   "role": "Showroom manager",
   "img": "images/t-staff-manager.jpg"
  },
  {
   "name": "Tara Bose",
   "role": "Fabrics and finishes",
   "img": "images/t-staff-designer.jpg"
  }
 ],
 "visit": {
  "title": "Book a design sitting",
  "text": "See the woods and fabrics in daylight, with a designer who knows the collection."
 },
 "returns": "In-stock pieces can be returned within 30 days if unused. Made-to-order pieces cannot be returned unless damaged.",
 "care": "Delivery is to the room of your choice, assembled. Oil solid wood once a year and use coasters.",
 "about": "Halden is a made-up solid-wood furniture maker used to show what a premium shop can do online.",
 "sample": [
  "Fenwick Lounge Chair × 1",
  78000,
  "Linden Linen Duvet × 2",
  35000,
  "Aldous Pedestal Table × 1",
  189000
 ],
 "cartKey": "hd_cart",
 "wishKey": "hd_wish"
}, {
  pdp: { info: "#info", gallery: "#mainim" },
  categories: () => CATEGORIES,
  products: () => PRODUCTS.map(p => ({ id: p.id, name: p.name, price: p.price, was: p.was || 0, img: `images/p${String(p.id).padStart(2, "0")}.jpg`, catName: (CATEGORIES.find(c => c.id === p.cat) || {}).name, cat: p.cat, desc: p.desc, choices: p.mats.join(", ") })),
  variant: (l, p) => l.mat
});
