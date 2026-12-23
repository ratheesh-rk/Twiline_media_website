/* Woodlane — modern direct-to-home catalogue. Photos: images/uNN.jpg (u01..u20). */
const CATEGORIES = [
  { id: "sofas",    name: "Sofas & Recliners" },
  { id: "living",   name: "Living" },
  { id: "bedroom",  name: "Bedroom" },
  { id: "dining",   name: "Dining & Kitchen" },
  { id: "study",    name: "Study" },
  { id: "storage",  name: "Storage" },
  { id: "lighting", name: "Lighting & Décor" }
];
const MATERIALS = ["Solid wood", "Engineered wood", "Fabric", "Metal"];

const PRODUCTS = [
  { id: 1,  name: "Skoga 3 Seater Sofa",         cat: "sofas",    mat: "Fabric",          price: 31999, mrp: 49999, r: 4.6, rv: 312, cols: ["#5f7a63", "#8f8a80", "#c9b79c"], tag: "Bestseller", cn: ["Forest", "Stone", "Sand"] },
  { id: 2,  name: "Lunde 2 Seater Sofa",         cat: "sofas",    mat: "Fabric",          price: 22999, mrp: 34999, r: 4.3, rv: 188, cols: ["#d8c3a5", "#8a9aa6", "#b5624a"], cn: ["Latte", "Mist", "Rust"] },
  { id: 3,  name: "Havn Lounge Chair",           cat: "living",   mat: "Solid wood",      price: 13999, mrp: 21999, r: 4.7, rv: 421, cols: ["#c9b79c", "#7d8f7a"], cn: ["Oat", "Sage"], tag: "New" },
  { id: 4,  name: "Tall Dining Chair",           cat: "dining",   mat: "Solid wood",      price: 4299,  mrp: 6999,  r: 4.5, rv: 976, cols: ["#c8a77a", "#3d3a36"], cn: ["Oak", "Black"] },
  { id: 5,  name: "Bris Bar Stool",              cat: "dining",   mat: "Solid wood",      price: 3299,  mrp: 4999,  r: 4.2, rv: 144, cols: ["#c8a77a", "#3d3a36"], cn: ["Natural", "Black"] },
  { id: 6,  name: "Eken 6 Seater Dining Table",  cat: "dining",   mat: "Solid wood",      price: 26999, mrp: 42999, r: 4.6, rv: 265, cols: ["#c8a77a", "#8b6b4a"], cn: ["Honey", "Walnut"], tag: "Bestseller" },
  { id: 7,  name: "Moss Coffee Table",           cat: "living",   mat: "Engineered wood", price: 7999,  mrp: 12999, r: 4.3, rv: 207, cols: ["#8b6b4a", "#e9dfd0"], cn: ["Walnut", "Ivory"] },
  { id: 8,  name: "Fjell Study Table",           cat: "study",    mat: "Engineered wood", price: 9499,  mrp: 15999, r: 4.5, rv: 530, cols: ["#e9dfd0", "#3d3a36"], cn: ["Ivory", "Charcoal"] },
  { id: 9,  name: "Dromm Queen Bed",             cat: "bedroom",  mat: "Solid wood",      price: 28999, mrp: 46999, r: 4.6, rv: 349, cols: ["#d8c3a5", "#7d8f7a", "#4a5560"], cn: ["Sand", "Sage", "Slate"], tag: "New" },
  { id: 10, name: "Natt Storage Bed (Single)",   cat: "bedroom",  mat: "Engineered wood", price: 17999, mrp: 28999, r: 4.4, rv: 122, cols: ["#e9dfd0", "#8a9aa6"], cn: ["Ivory", "Mist"] },
  { id: 11, name: "Stapel Bookshelf",            cat: "storage",  mat: "Engineered wood", price: 8499,  mrp: 13999, r: 4.7, rv: 803, cols: ["#c8a77a", "#f2efe9", "#3d3a36"], cn: ["Oak", "White", "Black"], tag: "Bestseller" },
  { id: 12, name: "Rumme 2 Door Wardrobe",       cat: "bedroom",  mat: "Engineered wood", price: 19999, mrp: 31999, r: 4.3, rv: 276, cols: ["#f2efe9", "#8b6b4a"], cn: ["White", "Walnut"] },
  { id: 13, name: "Klocka TV Unit",              cat: "living",   mat: "Solid wood",      price: 12499, mrp: 19999, r: 4.4, rv: 198, cols: ["#8b6b4a", "#f2efe9"], cn: ["Walnut", "White"] },
  { id: 14, name: "Ljus Floor Lamp",             cat: "lighting", mat: "Metal",           price: 4299,  mrp: 6999,  r: 4.5, rv: 612, cols: ["#e8c872", "#f2efe9", "#3d3a36"], cn: ["Brass", "White", "Black"], tag: "New" },
  { id: 15, name: "Glim Pendant Light",          cat: "lighting", mat: "Metal",           price: 2699,  mrp: 4499,  r: 4.2, rv: 301, cols: ["#e8c872", "#b5624a"], cn: ["Gold", "Copper"] },
  { id: 16, name: "Vaev Woven Rug 160×230",      cat: "lighting", mat: "Fabric",          price: 6999,  mrp: 11999, r: 4.4, rv: 233, cols: ["#d8c3a5", "#7d8f7a"], cn: ["Cream", "Sage"] },
  { id: 17, name: "Wescott Velvet Sofa",         cat: "sofas",    mat: "Fabric",          price: 44999, mrp: 69999, r: 4.8, rv: 96,  cols: ["#4f7f86", "#6b7a4f"], cn: ["Teal", "Moss"], tag: "New" },
  { id: 18, name: "Hollis Wool Rug 8×10",        cat: "lighting", mat: "Fabric",          price: 14999, mrp: 24999, r: 4.5, rv: 77,  cols: ["#b79a7a", "#8f8a80"], cn: ["Tan", "Grey"] },
  { id: 19, name: "Tobias Console Table",        cat: "storage",  mat: "Solid wood",      price: 17999, mrp: 28999, r: 4.4, rv: 88,  cols: ["#8b6b4a", "#c8a77a"], cn: ["Walnut", "Natural"] },
  { id: 20, name: "Tavern Nesting Tables",       cat: "living",   mat: "Solid wood",      price: 12999, mrp: 20999, r: 4.5, rv: 156, cols: ["#8b6b4a", "#c8a77a"], cn: ["Walnut", "Natural"] }
];
const uimg = (p, c = "") => `<img ${c ? `class="${c}" ` : ""}src="images/u${String(p.id).padStart(2, "0")}.jpg" alt="${p.name}" loading="lazy">`;
const pct = p => Math.round((1 - p.price / p.mrp) * 100);
