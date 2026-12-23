/* Nivasa — marketplace-style catalogue. Photos: images/nNN.jpg (n01..n24). */
const CATEGORIES = [
  { id: "sofas",     name: "Sofas & Seating", subs: ["3-seater sofas", "2-seater sofas", "Recliners", "Armchairs", "Dining chairs", "Stools"] },
  { id: "tables",    name: "Tables",          subs: ["Dining tables", "Coffee tables", "Side tables", "Study desks", "Consoles"] },
  { id: "beds",      name: "Beds",            subs: ["Queen beds", "Single beds", "Storage beds", "Bedside tables"] },
  { id: "storage",   name: "Storage",         subs: ["Wardrobes", "Bookshelves", "TV units", "Shoe racks"] },
  { id: "lighting",  name: "Lighting",        subs: ["Floor lamps", "Pendant lights", "Table lamps", "Wall lights"] },
  { id: "decor",     name: "Décor",           subs: ["Vases", "Mirrors", "Rugs", "Wall art"] },
  { id: "furnish",   name: "Furnishings",     subs: ["Bedsheets", "Duvets", "Curtains", "Cushions"] }
];

const BRANDS = ["Teaksmith", "Mintleaf", "Oakline", "Spaceform", "Kaveri Living", "Nilgiri Home"];

/* price = selling price, mrp = list price */
const PRODUCTS = [
  { id: 1,  name: "Skoga 3 Seater Fabric Sofa",      brand: "Mintleaf",      cat: "sofas",    price: 28999, mrp: 52999, r: 4.4, rv: 312, mat: "Fabric",     cols: ["Forest green", "Slate", "Sand"], hl: "Solid sal wood frame · High-resilience foam · 3 year warranty" },
  { id: 2,  name: "Lunde 2 Seater Sofa",             brand: "Kaveri Living", cat: "sofas",    price: 19499, mrp: 33999, r: 4.2, rv: 188, mat: "Fabric",     cols: ["Beige", "Grey", "Rust"], hl: "Compact size · Removable cushions · Easy assembly" },
  { id: 3,  name: "Havn Wooden Armchair",            brand: "Teaksmith",     cat: "sofas",    price: 11999, mrp: 21999, r: 4.6, rv: 421, mat: "Teak wood",  cols: ["Natural", "Walnut"], hl: "Solid teak frame · Cushioned seat · Polished finish" },
  { id: 4,  name: "Tall Dining Chair (Set of 2)",    brand: "Oakline",       cat: "sofas",    price: 6499,  mrp: 11999, r: 4.3, rv: 976, mat: "Rubber wood",cols: ["Oak", "Black"], hl: "Ergonomic back · Set of 2 · Scratch-resistant finish" },
  { id: 5,  name: "Bris Counter Stool",              brand: "Spaceform",     cat: "sofas",    price: 2799,  mrp: 4999,  r: 4.0, rv: 144, mat: "Wood",       cols: ["Natural", "Black"], hl: "Height 65 cm · Sturdy legs · Foot rest" },
  { id: 6,  name: "Eken 6 Seater Dining Table",      brand: "Teaksmith",     cat: "tables",   price: 32999, mrp: 59999, r: 4.5, rv: 265, mat: "Sheesham",   cols: ["Honey", "Walnut"], hl: "Solid sheesham wood · Seats 6 · Knock-down design" },
  { id: 7,  name: "Moss Round Coffee Table",         brand: "Oakline",       cat: "tables",   price: 6999,  mrp: 12999, r: 4.3, rv: 207, mat: "Engineered", cols: ["Walnut", "Oak"], hl: "Round top · Lower shelf · Easy to clean" },
  { id: 8,  name: "Fjell Study Desk with Drawers",   brand: "Spaceform",     cat: "tables",   price: 8499,  mrp: 15999, r: 4.4, rv: 530, mat: "Engineered", cols: ["Walnut", "White"], hl: "120 cm wide · 2 drawers · Cable port" },
  { id: 9,  name: "Dromm Queen Size Bed",            brand: "Mintleaf",      cat: "beds",     price: 24999, mrp: 44999, r: 4.5, rv: 349, mat: "Sheesham",   cols: ["Teak", "Grey"], hl: "Solid wood · Upholstered headboard · 5 year warranty" },
  { id: 10, name: "Natt Single Bed with Storage",    brand: "Kaveri Living", cat: "beds",     price: 15499, mrp: 27999, r: 4.2, rv: 122, mat: "Engineered", cols: ["Oak", "Grey"], hl: "Hydraulic storage · Single size · Tool-free lift" },
  { id: 11, name: "Stapel Open Bookshelf",           brand: "Oakline",       cat: "storage",  price: 7499,  mrp: 13999, r: 4.6, rv: 803, mat: "Engineered", cols: ["Walnut", "White"], hl: "5 shelves · Sturdy build · Wall-mount safe" },
  { id: 12, name: "Rumme 2 Door Wardrobe",           brand: "Nilgiri Home",  cat: "storage",  price: 17499, mrp: 31999, r: 4.1, rv: 276, mat: "Engineered", cols: ["Walnut", "Oak"], hl: "2 doors · Hanging rod · 3 inner shelves" },
  { id: 13, name: "Klocka TV Unit up to 55 inch",    brand: "Spaceform",     cat: "storage",  price: 9999,  mrp: 18499, r: 4.3, rv: 198, mat: "Engineered", cols: ["Walnut", "Wenge"], hl: "Holds up to 55\" TV · Cable management · Open shelf" },
  { id: 14, name: "Ljus Floor Lamp",                 brand: "Nilgiri Home",  cat: "lighting", price: 3799,  mrp: 6999,  r: 4.5, rv: 612, mat: "Metal",      cols: ["White", "Black"], hl: "Fabric shade · Adjustable height · E27 holder" },
  { id: 15, name: "Glim Hanging Pendant Light",      brand: "Nilgiri Home",  cat: "lighting", price: 2299,  mrp: 4499,  r: 4.1, rv: 301, mat: "Metal",      cols: ["White", "Gold"], hl: "Adjustable cable · Warm light · Easy to install" },
  { id: 16, name: "Vaev Handwoven Area Rug",         brand: "Kaveri Living", cat: "decor",    price: 5999,  mrp: 11999, r: 4.4, rv: 233, mat: "Wool blend", cols: ["Cream", "Sage"], hl: "160 × 230 cm · Soft pile · Anti-skid backing" },
  { id: 17, name: "Tavern Nesting Tables (Set of 3)",brand: "Teaksmith",     cat: "tables",   price: 12999, mrp: 22999, r: 4.4, rv: 156, mat: "Mango wood", cols: ["Walnut", "Natural"], hl: "Set of 3 · Slide-in design · Solid mango wood" },
  { id: 18, name: "Wren Cotton Bedsheet Set",        brand: "Mintleaf",      cat: "furnish",  price: 1799,  mrp: 3499,  r: 4.5, rv: 1288,mat: "Cotton",     cols: ["Ivory", "Sage", "Clay"], hl: "300 thread count · Double bed · 2 pillow covers" },
  { id: 19, name: "Mabel Accent Armchair",           brand: "Mintleaf",      cat: "sofas",    price: 14999, mrp: 26999, r: 4.3, rv: 98,  mat: "Fabric",     cols: ["Oat", "Cocoa"], hl: "Textured fabric · Rounded back · Wooden legs" },
  { id: 20, name: "Juno Ceramic Table Lamp",         brand: "Nilgiri Home",  cat: "lighting", price: 2999,  mrp: 5499,  r: 4.2, rv: 187, mat: "Ceramic",    cols: ["White", "Sand"], hl: "Linen shade · Ceramic base · Bulb not included" },
  { id: 21, name: "Ines Ceramic Vase (Set of 3)",    brand: "Kaveri Living", cat: "decor",    price: 1499,  mrp: 2999,  r: 4.6, rv: 412, mat: "Ceramic",    cols: ["Stone", "Clay"], hl: "Handcrafted · Set of 3 · Matte glaze" },
  { id: 22, name: "Odette Oval Wall Mirror",         brand: "Oakline",       cat: "decor",    price: 4999,  mrp: 8999,  r: 4.3, rv: 144, mat: "Wood",       cols: ["Walnut", "Black"], hl: "Solid wood frame · HD mirror · Hooks included" },
  { id: 23, name: "Tobias Console Table",            brand: "Teaksmith",     cat: "tables",   price: 15999, mrp: 28999, r: 4.4, rv: 88,  mat: "Sheesham",   cols: ["Walnut", "Natural"], hl: "Lower shelf · Entryway ready · Solid wood" },
  { id: 24, name: "Marlo Wooden Dining Chair",       brand: "Oakline",       cat: "sofas",    price: 4299,  mrp: 7999,  r: 4.1, rv: 342, mat: "Rubber wood",cols: ["Oak", "Walnut"], hl: "Curved back · Stackable · Easy to clean" }
];
const pimg = (p, c = "") => `<img ${c ? `class="${c}" ` : ""}src="images/n${String(p.id).padStart(2, "0")}.jpg" alt="${p.name}" loading="lazy">`;
const pct = p => Math.round((1 - p.price / p.mrp) * 100);
