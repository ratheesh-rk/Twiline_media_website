/* Maison Alder — catalogue. Photos live in /images (p01..p12 = products). */
const CATEGORIES = [
  { id: "seating",  name: "Seating" },
  { id: "tables",   name: "Tables" },
  { id: "decor",    name: "Décor" },
  { id: "lighting", name: "Lighting" },
  { id: "rugs",     name: "Rugs" },
  { id: "bedding",  name: "Bed + Bath" }
];

const PRODUCTS = [
  { id: 1,  name: "Arlo Velvet Sofa",        cat: "seating",  price: 129000, tag: "Made to order", finishes: ["Teal velvet", "Moss velvet", "Oat bouclé"], blurb: "A deep, low-slung sofa with a kiln-dried hardwood frame and feather-wrapped cushions." },
  { id: 2,  name: "Esme Round Dining Table", cat: "tables",   price: 98000, was: 119000, tag: "Ready to ship", finishes: ["Smoked oak", "Natural oak"], blurb: "A pedestal table in solid oak, seating six comfortably around its softly rounded edge." },
  { id: 3,  name: "Marlo Dining Chair",      cat: "seating",  price: 18500, finishes: ["Natural ash", "Walnut stain"], blurb: "A sculpted ash chair with a gently curved back, finished by hand." },
  { id: 4,  name: "Ines Ceramic Vase Set",   cat: "decor",    price: 4800,  tag: "New", finishes: ["Stone", "Clay"], blurb: "Three hand-thrown vases in matte glazes. No two are exactly alike." },
  { id: 5,  name: "Odette Oval Mirror",      cat: "decor",    price: 14200, finishes: ["Walnut", "Ebony"], blurb: "A solid-wood framed mirror with a generous oval silhouette." },
  { id: 6,  name: "Cleo Side Table",         cat: "tables",   price: 21500, tag: "Ready to ship", finishes: ["Walnut", "Natural oak"], blurb: "A compact turned-wood side table with a wide top, made to sit beside any chair." },
  { id: 7,  name: "Wren Linen Bedding Set",  cat: "bedding",  price: 9800,  was: 12400, finishes: ["Flax", "Chalk", "Clay"], blurb: "Stonewashed European linen that softens with every wash. Duvet cover and two shams." },
  { id: 8,  name: "Hollis Wool Rug",         cat: "rugs",     price: 42000, was: 49000, finishes: ["8 × 10 ft", "9 × 12 ft"], blurb: "Hand-knotted New Zealand wool in a tonal, softly worn pattern." },
  { id: 9,  name: "Vesper Pendant",          cat: "lighting", price: 16800, tag: "New", finishes: ["Opal white", "Smoke"], blurb: "A hand-blown glass pendant that casts a warm, even glow." },
  { id: 10, name: "Tobias Console",          cat: "tables",   price: 56000, tag: "Made to order", finishes: ["Walnut", "Smoked oak"], blurb: "A long console with a shelf below, ideal for entryways and behind sofas." },
  { id: 11, name: "Mabel Accent Chair",      cat: "seating",  price: 38500, finishes: ["Oat bouclé", "Cocoa"], blurb: "A relaxed, rounded armchair upholstered in textured bouclé." },
  { id: 12, name: "Juno Table Lamp",         cat: "lighting", price: 7400,  was: 8900, finishes: ["White", "Sand"], blurb: "A ceramic base with a linen drum shade. Dimmable, with a braided cord." }
];

const photo = (p, cls = "") => `<img ${cls ? `class="${cls}" ` : ""}src="images/p${String(p.id).padStart(2, "0")}.jpg" alt="${p.name}" loading="lazy">`;
