/* Shared base catalogue for the home-essentials templates.
   Each template renames, re-prices and re-categorises these slots in its own voice via Catalog.build(). */
const Catalog = (() => {
  // [image, code, type, priceUSD, wasUSD, rating, reviews, tag]
  const B = [
    ["f1-01","furn","Sofa",1299,1599,4.6,312,"Bestseller"],["f1-03","furn","Armchair",599,0,4.7,421,"New"],["f1-06","furn","Dining table",899,1099,4.6,265,""],["f1-04","furn","Dining chair",149,0,4.5,976,""],
    ["f1-07","furn","Coffee table",349,0,4.3,207,""],["f1-09","furn","Bed",1099,1349,4.6,349,""],["f1-11","storage","Bookcase",279,0,4.7,803,"Bestseller"],["f1-08","furn","Desk",399,499,4.5,530,""],
    ["f1-13","storage","Media console",499,0,4.4,198,""],["f2-10","furn","Console table",699,0,4.4,88,""],["f1-14","light","Floor lamp",129,0,4.5,612,"New"],["f1-15","light","Pendant light",99,0,4.2,301,""],
    ["f2-12","light","Table lamp",79,99,4.2,187,""],["f1-16","rug","Rug",249,329,4.4,233,""],["f2-08","rug","Wool rug",449,0,4.5,77,""],["f2-04","decor","Vase set",39,0,4.6,412,""],
    ["f2-05","decor","Mirror",159,0,4.3,144,""],["k-pots2","kitchen","Cookware set",189,249,4.7,1288,"Bestseller"],["k-skillet","kitchen","Skillet set",59,0,4.5,640,""],["k-coffee","kitchen","Espresso machine",399,0,4.6,521,"New"],
    ["k-board","kitchen","Serving board",49,0,4.4,166,""],["k-tray","kitchen","Cutting board",35,0,4.6,902,""],["d-plates","table","Dinner plates",89,0,4.5,288,""],["d-set","table","Dinnerware set",129,169,4.6,455,"Bestseller"],
    ["g-two","table","Wine glasses",36,0,4.7,730,""],["m-mugs","table","Stoneware mugs",32,0,4.6,319,""],["m-mug","table","Everyday mug",12,0,4.4,1500,""],["b-towels","bath","Bath towels",38,0,4.7,1120,"Bestseller"],
    ["b-green","bath","Bath towel set",34,45,4.5,402,""],["b-stack","bath","Hand towels",29,0,4.4,288,""],["bed-2","bed","Duvet cover set",169,219,4.7,860,"Bestseller"],["bed-1","bed","Sheet set",119,0,4.6,934,""],
    ["throw","bed","Throw blanket",59,0,4.6,377,""],["pil-2","bed","Cushion set",45,0,4.4,265,""],["can-1","candle","Scented candle",28,0,4.7,1400,""],["can-2","candle","Wood-wick candle set",34,0,4.6,512,"New"],
    ["can-3","candle","Glass candle duo",24,0,4.5,330,""],["bas-3","storage","Laundry hamper",59,0,4.3,210,""],["pl-1","decor","Planter",35,0,4.4,190,""],["pl-3","decor","Ceramic planter",29,0,4.3,142,""],
    ["cur-1","decor","Linen curtains",79,0,4.5,260,""]
  ];
  const OPT = {
    furn: [{ label: "Finish", values: ["Natural", "Walnut", "Black"] }],
    storage: [{ label: "Finish", values: ["Oak", "White"] }],
    light: [{ label: "Finish", values: ["Brass", "Black", "White"] }],
    rug: [{ label: "Size", values: ["5 × 8 ft", "8 × 10 ft", "9 × 12 ft"] }],
    decor: [{ label: "Colour", values: ["Stone", "Sand", "Charcoal"] }],
    kitchen: [{ label: "Size", values: ["Standard", "Large"] }],
    table: [{ label: "Set", values: ["Set of 4", "Set of 6", "Set of 8"] }],
    bath: [{ label: "Colour", values: ["Chalk", "Sage", "Slate"], sw: ["#f1eee8", "#a8b8a2", "#69737e"] }],
    bed: [{ label: "Size", values: ["Single", "Double", "King"] }],
    candle: [{ label: "Scent", values: ["Amber", "Cedar", "Fig"] }]
  };
  /* cfg: names[], catMap{code:id}, price(usd,slot)->number, brands?{code:[..]}, blurb(typeLabel,name)->text, pick? (indexes to include) */
  function build(cfg) {
    const idx = cfg.pick || B.map((_, i) => i);
    return idx.map((bi, n) => {
      const b = B[bi], p = {
        id: n + 1, slot: bi, img: cfg.imgPrefix ? cfg.imgPrefix + String(n + 1).padStart(2, "0") : b[0], code: b[1], type: b[2],
        name: cfg.names[bi], cat: cfg.catMap[b[1]], price: cfg.price(b[3], b), was: b[4] ? cfg.price(b[4], b) : 0, r: b[5], rv: b[6], tag: b[7] || "",
        opts: cfg.opts ? cfg.opts(b[1], b) : OPT[b[1]]
      };
      const br = cfg.brands && cfg.brands[b[1]]; if (br) p.brand = br[bi % br.length];
      p.blurb = cfg.blurb ? cfg.blurb(p, b) : "";
      return p;
    });
  }
  return { B, OPT, build };
})();
