/* Price and drawing rules. Rates are samples in rupees per square foot: replace with the workshop's. */
const TYPES = {
  sliding:     { name: "Sliding window", rate: 520, w: [900, 3600], h: [600, 1800], mesh: true },
  casement:    { name: "Casement window", rate: 650, w: [450, 2400], h: [600, 1800], mesh: true },
  fixed:       { name: "Fixed glass", rate: 380, w: [300, 2400], h: [300, 2700] },
  louvre:      { name: "Louvred window", rate: 560, w: [450, 1800], h: [450, 1800] },
  ventilator:  { name: "Ventilator", rate: 620, w: [300, 1200], h: [300, 750], mesh: true },
  slidingdoor: { name: "Sliding door", rate: 680, w: [1500, 4800], h: [1950, 2700], mesh: true, door: true },
  french:      { name: "French door", rate: 780, w: [1000, 2100], h: [1950, 2700], mesh: true, door: true }
};
const MATERIALS = { "uPVC": 1, "Aluminium": 0.92 };
const COLOURS = { "White": { hex: "#f4f4f1", m: 1 }, "Dark grey": { hex: "#4b5358", m: 1.08 }, "Wood finish": { hex: "#8a5a35", m: 1.15 }, "Black": { hex: "#1d1f21", m: 1.08 } };
const GLASS = { "Clear 5 mm": { add: 0, fill: "#cfe4ec" }, "Toughened 6 mm": { add: 110, fill: "#c4e0e4" }, "Frosted": { add: 60, fill: "#e4e9e8" }, "Tinted": { add: 50, fill: "#8fa9a3" }, "Reflective": { add: 90, fill: "#8db1c9" } };
const MESH_RATE = 90, MIN_SQFT = 4, LOW = 0.9, HIGH = 1.15;

const sqft = o => (o.w / 304.8) * (o.h / 304.8);
/* returns a message, or "" when the size can be made */
function problem(o) {
  const t = TYPES[o.type];
  if (!t) return "Choose a type.";
  if (!(o.w >= t.w[0] && o.w <= t.w[1])) return `Width for a ${t.name.toLowerCase()} is ${t.w[0]} to ${t.w[1]} mm.`;
  if (!(o.h >= t.h[0] && o.h <= t.h[1])) return `Height for a ${t.name.toLowerCase()} is ${t.h[0]} to ${t.h[1]} mm.`;
  if (!(Number.isInteger(o.qty) && o.qty >= 1 && o.qty <= 50)) return "Quantity is 1 to 50.";
  return "";
}
function panels(o) {
  if (o.type === "sliding") return o.w <= 1800 ? 2 : o.w <= 2700 ? 3 : 4;
  if (o.type === "slidingdoor") return o.w <= 2400 ? 2 : o.w <= 3600 ? 3 : 4;
  if (o.type === "casement") return o.w <= 750 ? 1 : o.w <= 1600 ? 2 : 3;
  if (o.type === "french") return 2;
  return 1;
}
/* one opening times its quantity, before rounding */
function price(o) {
  const t = TYPES[o.type], area = Math.max(sqft(o), MIN_SQFT);
  const each = area * (t.rate * MATERIALS[o.material] * COLOURS[o.colour].m + GLASS[o.glass].add + (o.mesh && t.mesh ? MESH_RATE : 0));
  return each * o.qty;
}
function range(list) {
  const total = list.reduce((a, o) => a + price(o), 0);
  return { low: Math.round(total * LOW / 500) * 500, high: Math.round(total * HIGH / 500) * 500, area: list.reduce((a, o) => a + sqft(o) * o.qty, 0), units: list.reduce((a, o) => a + o.qty, 0) };
}
const advice = o => (TYPES[o.type].door || sqft(o) > 20) && o.glass !== "Toughened 6 mm" ? "We suggest toughened glass for doors and large panes." : "";

/* front view as seen from inside, drawn to the proportions entered */
function drawing(o, { dims = true } = {}) {
  const BW = 360, BH = 300, m = dims ? 44 : 6;
  const s = Math.min((BW - m * 2) / o.w, (BH - m * 2) / o.h);
  const W = o.w * s, H = o.h * s, X = (BW - W) / 2, Y = (BH - H) / 2;
  const n = v => Math.round(v * 10) / 10;
  const col = COLOURS[o.colour].hex, fill = GLASS[o.glass].fill, f = Math.max(4, Math.min(W, H) * 0.06);
  const rect = (x, y, w, h, c, extra = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${c}"${extra}/>`;
  const edge = ' stroke="#102a33" stroke-width="1"';
  const path = (d, cls) => `<path d="${d}" fill="none" stroke="#102a33" stroke-width="1.2"${cls === "dash" ? ' stroke-dasharray="5 4"' : ""}/>`;
  const count = panels(o), ix = X + f, iy = Y + f, iw = W - f * 2, ih = H - f * 2, pw = iw / count;
  let body = rect(X, Y, W, H, col, edge);
  for (let i = 0; i < count; i++) {
    const x = ix + i * pw, sf = f * 0.75;
    const gx = x + sf, gy = iy + sf, gw = Math.max(1, pw - sf * 2), gh = Math.max(1, ih - sf * 2);
    body += rect(x, iy, pw, ih, col, edge) + rect(gx, gy, gw, gh, o.type === "louvre" ? "#39454a" : fill, edge);
    if (o.glass === "Frosted" && o.type !== "louvre") for (let k = 1; k < 8; k++) body += path(`M${n(gx + gw * k / 8)} ${n(gy + 4)}v${n(gh - 8)}`, "dash");
    if (o.type === "louvre") {
      const slats = Math.max(3, Math.round(gh / 16));
      for (let k = 0; k < slats; k++) body += rect(gx, gy + gh * k / slats + 2, gw, Math.max(2, gh / slats - 4), col, edge);
    }
    const cx = gx + gw / 2, cy = gy + gh / 2;
    if (o.type === "sliding" || o.type === "slidingdoor") {
      const fixedPane = count > 2 && i > 0 && i < count - 1;
      if (!fixedPane) { const d = i < count / 2 ? 1 : -1, a = Math.min(18, gw / 3); body += path(`M${n(cx - d * a)} ${n(cy)}h${n(2 * d * a)}m${n(-6 * d)} -5l${n(6 * d)} 5l${n(-6 * d)} 5`); }
    }
    if (o.type === "casement" || o.type === "french") {
      const middle = count === 3 && i === 1;
      if (!middle) { const left = count === 1 || i === 0; body += path(left ? `M${n(gx + gw)} ${n(gy)}L${n(gx)} ${n(cy)}L${n(gx + gw)} ${n(gy + gh)}` : `M${n(gx)} ${n(gy)}L${n(gx + gw)} ${n(cy)}L${n(gx)} ${n(gy + gh)}`, "dash"); }
    }
    if (o.type === "ventilator") body += path(`M${n(gx)} ${n(gy + gh)}L${n(cx)} ${n(gy)}L${n(gx + gw)} ${n(gy + gh)}`, "dash");
    if (TYPES[o.type].door) body += rect(i === 0 ? x + pw - sf - 2 : x + 2, iy + ih * 0.48, 4, Math.min(24, ih / 6), "#b98a2e", edge);
  }
  if (o.mesh && TYPES[o.type].mesh) body += `<text x="${n(X + W - 4)}" y="${n(Y + H - 4)}" text-anchor="end" font-size="11" fill="#102a33" stroke="#fff" stroke-width="3" paint-order="stroke">+ mesh</text>`;
  if (dims) {
    const dy = Y + H + 18, dx = X - 18;
    body += path(`M${n(X)} ${n(dy)}h${n(W)}M${n(X)} ${n(dy - 5)}v10M${n(X + W)} ${n(dy - 5)}v10`) + path(`M${n(dx)} ${n(Y)}v${n(H)}M${n(dx - 5)} ${n(Y)}h10M${n(dx - 5)} ${n(Y + H)}h10`)
      + `<text x="${BW / 2}" y="${n(dy + 17)}" text-anchor="middle" font-size="13" fill="#102a33">${o.w} mm</text><text x="${n(dx - 8)}" y="${BH / 2}" text-anchor="middle" font-size="13" fill="#102a33" transform="rotate(-90 ${n(dx - 8)} ${BH / 2})">${o.h} mm</text>`;
  }
  return `<svg viewBox="0 0 ${BW} ${BH}" role="img" aria-label="${TYPES[o.type].name}, ${o.w} by ${o.h} millimetres, ${o.colour} frame, ${o.glass} glass">${body}</svg>`;
}
const describe = o => `${o.room ? o.room + ": " : ""}${TYPES[o.type].name} ${o.w} x ${o.h} mm, ${o.material}, ${o.colour}, ${o.glass}${o.mesh && TYPES[o.type].mesh ? ", with mesh" : ""}, qty ${o.qty}`;
if (typeof module !== "undefined") module.exports = { TYPES, MATERIALS, COLOURS, GLASS, sqft, problem, panels, price, range, advice, drawing, describe };
