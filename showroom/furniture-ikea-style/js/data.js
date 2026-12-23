/* Product catalogue + SVG illustrations (all original, no external images) */
const CATEGORIES = [
  { id: "sofas",    name: "Sofas",          tint: "#e9dfd0" },
  { id: "chairs",   name: "Chairs",         tint: "#dfe6dc" },
  { id: "tables",   name: "Tables",         tint: "#ebe0d6" },
  { id: "beds",     name: "Beds",           tint: "#dde3e8" },
  { id: "storage",  name: "Storage",        tint: "#e6e2d8" },
  { id: "lighting", name: "Lighting",       tint: "#efe6cf" },
  { id: "rugs",     name: "Rugs & decor",   tint: "#e8dcdc" }
];

const PRODUCTS = [
  { id: 1,  name: "SKOGA",   type: "3-seat sofa",        cat: "sofas",    art: "sofa",     price: 34990, was: 39990, colors: ["#7d8f7a","#c9b79c","#4a5560"], rating: 4.6, reviews: 312, tag: "Bestseller" },
  { id: 2,  name: "LUNDE",   type: "2-seat sofa",        cat: "sofas",    art: "sofa",     price: 24990, colors: ["#d8c3a5","#8a9aa6","#b5624a"], rating: 4.4, reviews: 188 },
  { id: 3,  name: "HAVN",    type: "Armchair",           cat: "chairs",   art: "armchair", price: 12990, colors: ["#b5624a","#7d8f7a","#d8c3a5"], rating: 4.7, reviews: 421, tag: "New" },
  { id: 4,  name: "TALL",    type: "Dining chair, oak",  cat: "chairs",   art: "chair",    price: 3490,  colors: ["#c8a77a","#3d3a36"], rating: 4.5, reviews: 976 },
  { id: 5,  name: "BRIS",    type: "Bar stool",          cat: "chairs",   art: "stool",    price: 2990,  was: 3490, colors: ["#3d3a36","#c8a77a"], rating: 4.2, reviews: 144 },
  { id: 6,  name: "EKEN",    type: "Dining table, 6 seats", cat: "tables", art: "table",   price: 21990, colors: ["#c8a77a","#8b6b4a"], rating: 4.6, reviews: 265, tag: "Bestseller" },
  { id: 7,  name: "MOSS",    type: "Coffee table",       cat: "tables",   art: "coffee",   price: 7990,  colors: ["#8b6b4a","#e9dfd0"], rating: 4.3, reviews: 207 },
  { id: 8,  name: "FJELL",   type: "Desk, 120 cm",       cat: "tables",   art: "desk",     price: 9990,  was: 11990, colors: ["#e9dfd0","#3d3a36"], rating: 4.5, reviews: 530 },
  { id: 9,  name: "DROMM",   type: "Queen bed frame",    cat: "beds",     art: "bed",      price: 28990, colors: ["#d8c3a5","#7d8f7a","#4a5560"], rating: 4.6, reviews: 349 },
  { id: 10, name: "NATT",    type: "Single bed with storage", cat: "beds", art: "bed",     price: 17990, colors: ["#e9dfd0","#8a9aa6"], rating: 4.4, reviews: 122 },
  { id: 11, name: "STAPEL",  type: "Open bookcase",      cat: "storage",  art: "shelf",    price: 8490,  colors: ["#c8a77a","#f2efe9","#3d3a36"], rating: 4.7, reviews: 803, tag: "Bestseller" },
  { id: 12, name: "RUMME",   type: "Wardrobe, 2 doors",  cat: "storage",  art: "wardrobe", price: 19990, was: 22990, colors: ["#f2efe9","#8b6b4a"], rating: 4.3, reviews: 276 },
  { id: 13, name: "KLOCKA",  type: "TV bench",           cat: "storage",  art: "bench",    price: 11490, colors: ["#8b6b4a","#f2efe9"], rating: 4.4, reviews: 198 },
  { id: 14, name: "LJUS",    type: "Floor lamp",         cat: "lighting", art: "lamp",     price: 4290,  colors: ["#e8c872","#f2efe9","#3d3a36"], rating: 4.5, reviews: 612, tag: "New" },
  { id: 15, name: "GLIM",    type: "Pendant lamp",       cat: "lighting", art: "pendant",  price: 2490,  colors: ["#e8c872","#b5624a"], rating: 4.2, reviews: 301 },
  { id: 16, name: "VAEV",    type: "Rug, woven, 160x230",cat: "rugs",     art: "rug",      price: 6990,  was: 8490, colors: ["#d8c3a5","#7d8f7a","#b5624a"], rating: 4.4, reviews: 233 }
];

/* ---------- SVG illustrations ---------- */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = v => Math.max(0, Math.min(255, v + amt));
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
  return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
}

function art(kind, color, bg) {
  const d = shade(color, -34), l = shade(color, 24), wood = "#8b6b4a";
  const f = "#2b2a28"; // shadows/legs
  const shapes = {
    sofa: `<rect x="80" y="120" width="240" height="80" rx="14" fill="${color}"/>
      <rect x="70" y="100" width="260" height="60" rx="16" fill="${d}"/>
      <rect x="62" y="130" width="40" height="78" rx="12" fill="${l}"/><rect x="298" y="130" width="40" height="78" rx="12" fill="${l}"/>
      <rect x="104" y="140" width="92" height="52" rx="8" fill="${l}"/><rect x="204" y="140" width="92" height="52" rx="8" fill="${l}"/>
      <rect x="86" y="208" width="8" height="16" fill="${f}"/><rect x="306" y="208" width="8" height="16" fill="${f}"/>`,
    armchair: `<rect x="120" y="100" width="160" height="70" rx="22" fill="${d}"/>
      <rect x="108" y="140" width="36" height="66" rx="12" fill="${l}"/><rect x="256" y="140" width="36" height="66" rx="12" fill="${l}"/>
      <rect x="140" y="150" width="120" height="48" rx="10" fill="${color}"/>
      <rect x="124" y="206" width="8" height="18" fill="${f}"/><rect x="268" y="206" width="8" height="18" fill="${f}"/>`,
    chair: `<rect x="150" y="70" width="100" height="90" rx="8" fill="${color}"/>
      <rect x="140" y="150" width="120" height="16" rx="5" fill="${d}"/>
      <rect x="146" y="166" width="8" height="64" fill="${d}"/><rect x="246" y="166" width="8" height="64" fill="${d}"/>
      <rect x="160" y="84" width="80" height="6" fill="${l}"/><rect x="160" y="104" width="80" height="6" fill="${l}"/>`,
    stool: `<ellipse cx="200" cy="112" rx="58" ry="14" fill="${color}"/><rect x="142" y="112" width="116" height="12" fill="${d}"/>
      <rect x="156" y="124" width="7" height="104" fill="${f}"/><rect x="237" y="124" width="7" height="104" fill="${f}"/>
      <rect x="160" y="180" width="80" height="5" fill="${f}"/>`,
    table: `<rect x="70" y="120" width="260" height="16" rx="4" fill="${color}"/>
      <rect x="70" y="136" width="260" height="6" fill="${d}"/>
      <rect x="86" y="142" width="12" height="86" fill="${d}"/><rect x="302" y="142" width="12" height="86" fill="${d}"/>
      <rect x="120" y="142" width="8" height="70" fill="${d}" opacity=".5"/><rect x="272" y="142" width="8" height="70" fill="${d}" opacity=".5"/>`,
    coffee: `<rect x="100" y="150" width="200" height="14" rx="5" fill="${color}"/>
      <rect x="100" y="164" width="200" height="5" fill="${shade(color,-40)}"/>
      <rect x="112" y="169" width="9" height="52" fill="${shade(color,-40)}"/><rect x="279" y="169" width="9" height="52" fill="${shade(color,-40)}"/>
      <rect x="160" y="130" width="40" height="20" rx="3" fill="#7d8f7a"/><circle cx="240" cy="142" r="8" fill="#b5624a"/>`,
    desk: `<rect x="70" y="130" width="260" height="12" rx="3" fill="${color}"/>
      <rect x="82" y="142" width="10" height="86" fill="${shade(color,-50)}"/><rect x="308" y="142" width="10" height="86" fill="${shade(color,-50)}"/>
      <rect x="236" y="142" width="72" height="62" rx="3" fill="${shade(color,-18)}"/><rect x="248" y="156" width="48" height="4" fill="${shade(color,-60)}"/><rect x="248" y="176" width="48" height="4" fill="${shade(color,-60)}"/>
      <rect x="130" y="98" width="72" height="32" rx="3" fill="#2b2a28"/>`,
    bed: `<rect x="70" y="90" width="260" height="70" rx="8" fill="${d}"/>
      <rect x="64" y="150" width="272" height="44" rx="8" fill="${wood}"/>
      <rect x="76" y="124" width="248" height="34" rx="10" fill="${color}"/>
      <rect x="88" y="108" width="70" height="26" rx="10" fill="${l}"/><rect x="170" y="108" width="70" height="26" rx="10" fill="${l}"/>
      <rect x="72" y="194" width="10" height="26" fill="${f}"/><rect x="318" y="194" width="10" height="26" fill="${f}"/>`,
    shelf: `<rect x="110" y="50" width="180" height="180" rx="3" fill="${color}"/>
      <rect x="120" y="60" width="160" height="38" fill="#00000014"/><rect x="120" y="106" width="160" height="38" fill="#00000014"/><rect x="120" y="152" width="160" height="38" fill="#00000014"/><rect x="120" y="198" width="160" height="26" fill="#00000014"/>
      <rect x="130" y="72" width="14" height="26" fill="#b5624a"/><rect x="148" y="66" width="12" height="32" fill="#7d8f7a"/><rect x="230" y="78" width="36" height="20" fill="#e8c872"/>
      <rect x="138" y="118" width="40" height="26" fill="#4a5560"/><rect x="220" y="124" width="22" height="20" rx="10" fill="#d8c3a5"/>
      <rect x="130" y="166" width="60" height="24" fill="#8a9aa6"/>`,
    wardrobe: `<rect x="110" y="46" width="180" height="184" rx="4" fill="${color}"/>
      <rect x="116" y="52" width="82" height="172" fill="${shade(color,-10)}"/><rect x="202" y="52" width="82" height="172" fill="${shade(color,-10)}"/>
      <rect x="186" y="130" width="5" height="26" rx="2" fill="${f}"/><rect x="208" y="130" width="5" height="26" rx="2" fill="${f}"/>`,
    bench: `<rect x="60" y="140" width="280" height="56" rx="5" fill="${color}"/>
      <rect x="68" y="148" width="86" height="40" fill="${shade(color,-18)}"/><rect x="160" y="148" width="86" height="40" fill="${shade(color,-18)}"/><rect x="252" y="148" width="80" height="40" fill="${shade(color,-18)}"/>
      <rect x="76" y="196" width="8" height="22" fill="${f}"/><rect x="316" y="196" width="8" height="22" fill="${f}"/>
      <rect x="140" y="80" width="120" height="60" rx="3" fill="#2b2a28"/>`,
    lamp: `<path d="M150 74 L250 74 L232 134 L168 134 Z" fill="${color}"/>
      <rect x="197" y="134" width="6" height="90" fill="${f}"/><ellipse cx="200" cy="228" rx="38" ry="7" fill="${f}"/>`,
    pendant: `<rect x="199" y="20" width="3" height="76" fill="${f}"/>
      <path d="M150 150 Q150 96 200 96 Q250 96 250 150 Z" fill="${color}"/><ellipse cx="200" cy="150" rx="50" ry="6" fill="${shade(color,40)}"/>`,
    rug: `<ellipse cx="200" cy="170" rx="150" ry="52" fill="${color}"/>
      <ellipse cx="200" cy="170" rx="118" ry="38" fill="none" stroke="${l}" stroke-width="5"/>
      <ellipse cx="200" cy="170" rx="80" ry="24" fill="none" stroke="${d}" stroke-width="4" stroke-dasharray="10 8"/>`
  };
  return `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="260" fill="${bg}"/>
    <ellipse cx="200" cy="232" rx="130" ry="9" fill="#00000014"/>
    ${shapes[kind] || ""}</svg>`;
}

function catTint(id) { return (CATEGORIES.find(c => c.id === id) || {}).tint || "#eee"; }
