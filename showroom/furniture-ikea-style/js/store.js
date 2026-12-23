/* Nordhaus: what the shared store pages need to know. */
window.SHOP = Object.assign({
 "id": "furniture-ikea-style",
 "name": "Nordhaus",
 "email": "hello@nordhaus.example",
 "compare": true,
 "delivery": {
  "free": 15000,
  "local": 499,
  "region": 899,
  "far": 1499
 },
 "showrooms": [
  {
   "name": "Nordhaus Indiranagar",
   "area": "Indiranagar, Bengaluru"
  },
  {
   "name": "Nordhaus Edappally",
   "area": "Edappally, Kochi"
  },
  {
   "name": "Nordhaus R S Puram",
   "area": "R S Puram, Coimbatore"
  }
 ],
 "staff": [
  {
   "name": "Nimmy Joseph",
   "role": "Room planner",
   "img": "images/t-staff-consultant.jpg"
  },
  {
   "name": "Sandeep Nair",
   "role": "Showroom lead",
   "img": "images/t-staff-manager.jpg"
  },
  {
   "name": "Irene Lal",
   "role": "Kitchen and storage planner",
   "img": "images/t-staff-designer.jpg"
  }
 ],
 "visit": {
  "title": "Plan a room with us",
  "text": "Bring your room measurements. A planner will sit with you for about 45 minutes. There is no charge."
 },
 "returns": "Unused items in their original packing can be returned within 30 days of delivery. We collect from the same address.",
 "care": "Assembly is included on furniture. Wipe wood with a dry cloth and keep it out of direct rain and sun.",
 "about": "Nordhaus is a made-up furniture store used to show what an online shop for a furniture business can do.",
 "sample": [
  "HAVN Armchair × 1",
  12990,
  "STAPEL Open bookcase × 2",
  16980,
  "DROMM Queen bed frame × 1",
  28990
 ],
 "cartKey": "nh_cart",
 "wishKey": "nh_wish"
}, {
  pdp: { info: "#pinfo", gallery: "#pimg" },
  categories: () => CATEGORIES,
  products: () => PRODUCTS.map(p => ({ id: p.id, name: `${p.name} ${p.type}`, price: p.price, was: p.was || 0, img: `images/p${String(p.id).padStart(2, "0")}.jpg`, catName: (CATEGORIES.find(c => c.id === p.cat) || {}).name, cat: p.cat, desc: p.type })),
  variant: (l, p) => ""
});
