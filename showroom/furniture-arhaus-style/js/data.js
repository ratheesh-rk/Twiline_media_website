/* Halden — quiet-luxury catalogue. Images: images/pNN.jpg */
const CATEGORIES = [
  { id: "living",  name: "Living Room", subs: ["Sofas", "Chairs", "Coffee tables", "Consoles"] },
  { id: "dining",  name: "Dining Room", subs: ["Dining tables", "Dining chairs", "Bar & stools"] },
  { id: "bedroom", name: "Bedroom",     subs: ["Beds", "Bedding", "Storage"] },
  { id: "decor",   name: "Décor",       subs: ["Vessels", "Mirrors", "Rugs"] },
  { id: "lighting",name: "Lighting",    subs: ["Pendants", "Table lamps", "Floor lamps"] }
];

const PRODUCTS = [
  { id: 1,  name: "Wescott Curved Sofa",       cat: "living",   price: 245000, tag: "New",          mats: ["Teal velvet", "Moss velvet", "Oat bouclé"], desc: "Generous proportions and a gently curved back. Eight-way hand-tied springs and a kiln-dried hardwood frame." },
  { id: 2,  name: "Aldous Pedestal Table",     cat: "dining",   price: 189000, was: 215000,         mats: ["Walnut", "Smoked oak"], desc: "A sculpted pedestal base carries a wide, softly rounded top. Seats six with ease." },
  { id: 3,  name: "Calder Dining Chair",       cat: "dining",   price: 34500,                      mats: ["Walnut / Greige", "Ash / Oat"], desc: "A shaped back and a deep seat make long dinners comfortable. Joinery is pegged, never screwed." },
  { id: 4,  name: "Soriano Vessel Set",        cat: "decor",    price: 11800, tag: "Handmade",     mats: ["Stone", "Clay"], desc: "Three hand-thrown vessels in a mineral glaze. Each is signed on the base." },
  { id: 5,  name: "Marden Arched Mirror",      cat: "decor",    price: 38000,                      mats: ["Walnut", "Blackened oak"], desc: "A solid-wood frame with a deep profile, hung vertically or leaned on a console." },
  { id: 6,  name: "Tavern Nesting Tables",     cat: "living",   price: 46500, tag: "Ready to ship",mats: ["Walnut", "Natural oak"], desc: "Three nesting tables in sculpted solid wood, slid together or scattered across a room." },
  { id: 7,  name: "Linden Linen Duvet",        cat: "bedroom",  price: 17500, was: 21000,          mats: ["Flax", "Chalk", "Sage"], desc: "Stonewashed European flax linen, woven to soften beautifully with every wash." },
  { id: 8,  name: "Atlas Hand-knotted Rug",    cat: "decor",    price: 98000,                      mats: ["8 × 10 ft", "9 × 12 ft"], desc: "Knotted by hand in pure wool over several months, with a lightly abrased, lived-in face." },
  { id: 9,  name: "Orla Glass Pendant",        cat: "lighting", price: 28500, tag: "New",          mats: ["Opal", "Smoke"], desc: "Mouth-blown glass with a soft, even glow. Suspended on a fine brass cable." },
  { id: 10, name: "Bram Console",              cat: "living",   price: 124000,                     mats: ["Walnut", "Smoked oak"], desc: "A long, low console with an open shelf below, finished in a hand-rubbed oil." },
  { id: 11, name: "Fenwick Lounge Chair",      cat: "living",   price: 78000,                      mats: ["Oat bouclé", "Cocoa wool"], desc: "A rounded, enveloping silhouette upholstered in a textured performance weave." },
  { id: 12, name: "Thessaly Table Lamp",       cat: "lighting", price: 15400, was: 18200,          mats: ["White", "Sand"], desc: "A ceramic base glazed by hand, topped with a hand-pleated linen shade." },
  { id: 13, name: "Marlowe Upholstered Bed",   cat: "bedroom",  price: 215000, tag: "Made to order",mats: ["Sand bouclé", "Stone linen"], desc: "A low, rounded platform bed with a sculptural headboard that wraps the mattress." },
  { id: 14, name: "Corbin Library Shelf",      cat: "bedroom",  price: 92000,                      mats: ["Oak", "Walnut"], desc: "Five open bays of solid oak for books, objects and the things worth displaying." },
  { id: 15, name: "Sable Coffee Table",        cat: "living",   price: 64000, tag: "Ready to ship",mats: ["Oak", "Blackened oak"], desc: "A low rectangular table with softened edges and a quiet, architectural base." },
  { id: 16, name: "Ivar Floor Lamp",           cat: "lighting", price: 31200,                      mats: ["Brass", "Bronze"], desc: "A slender floor lamp with a pleated shade that throws a warm glow upward." }
];
const img = (p, c = "") => `<img ${c ? `class="${c}" ` : ""}src="images/p${String(p.id).padStart(2, "0")}.jpg" alt="${p.name}" loading="lazy">`;
