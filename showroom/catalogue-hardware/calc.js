/* Quantity sums for tiles, paint and roofing. Lengths in feet unless noted. Pure, checked in node. */
(root => {
const pos = (...v) => v.every(n => Number.isFinite(n) && n > 0);
const up = n => Math.ceil(n - 1e-9);

/* tile sides in mm, waste in %, perBox = tiles in one box */
function tiles({ length, width, tileW, tileH, waste, perBox }) {
  if (!pos(length, width, tileW, tileH, perBox) || !(waste >= 0)) return null;
  const area = length * width, tile = (tileW / 304.8) * (tileH / 304.8);
  const count = up(area * (1 + waste / 100) / tile), boxes = up(count / perBox);
  return { area, count, boxes, supplied: boxes * perBox, adhesive: up(area * 0.092903 * 5 / 20) };
}

/* Fewest litres over the need, then fewest cans, from the pack sizes. */
function packs(litres, sizes = [20, 10, 4, 1]) {
  const need = up(litres);
  if (need <= 0) return {};
  const best = [{ n: 0, use: [] }];
  for (let v = 1; v <= need + sizes[0]; v++) for (const s of sizes) {
    const prev = best[v - s];
    if (prev && (!best[v] || prev.n + 1 < best[v].n)) best[v] = { n: prev.n + 1, use: [...prev.use, s] };
  }
  const found = best.slice(need).find(Boolean);
  return found.use.reduce((o, s) => ({ ...o, [s]: (o[s] || 0) + 1 }), {});
}

/* coverage = sq ft covered by one litre in one coat (check the tin). Doors 21 sq ft, windows 16 sq ft. */
function paint({ length, width, height, doors, windows, coats, coverage, ceiling }) {
  if (!pos(length, width, height, coats, coverage) || !(doors >= 0) || !(windows >= 0)) return null;
  const area = 2 * (length + width) * height - doors * 21 - windows * 16 + (ceiling ? length * width : 0);
  if (area <= 0) return null;
  const litres = area * coats / coverage, primer = area / coverage;
  return { area, litres, packs: packs(litres), primer, primerPacks: packs(primer) };
}

/* Simple two-slope (gable) roof. length/width of the building, overhang on every side, cover = sheet cover width in metres. */
function roof({ length, width, pitch, overhang, cover }) {
  if (!pos(length, width, cover) || !(pitch >= 0 && pitch <= 60) || !(overhang >= 0)) return null;
  const run = length + 2 * overhang, slope = (width / 2 + overhang) / Math.cos(pitch * Math.PI / 180);
  const perSide = up(run * 0.3048 / cover), sheets = perSide * 2;
  return { slope, run, perSide, sheets, area: 2 * slope * run, ridge: up(run * 0.3048 / 1.8), screws: sheets * (up(slope * 0.3048) + 1) * 3 };
}

const api = { tiles, paint, roof, packs };
if (typeof module !== "undefined") module.exports = api; else root.Calc = api;
})(this);
