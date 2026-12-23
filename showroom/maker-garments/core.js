/* Pricing, filtering and date maths. No DOM, so it can be checked in node. */
const TIERS = [[0, 1], [1000, .94], [3000, .9]];
const unitPrice = (base, qty) => Math.round(base * TIERS.filter(t => qty >= t[0]).pop()[1] * 100) / 100;
const pieces = sizes => Object.values(sizes || {}).reduce((a, n) => a + (Number(n) > 0 ? Math.floor(Number(n)) : 0), 0);
const gsmBand = g => g < 190 ? "light" : g < 260 ? "mid" : "heavy";
function filterStyles(list, f) {
  const q = (f.q || "").trim().toLowerCase();
  return list.filter(s => (!f.cat || s.cat === f.cat) && (!f.fabric || s.fabric === f.fabric) && (!f.gsm || gsmBand(s.gsm) === f.gsm)
    && (!f.moq || s.moq <= Number(f.moq)) && (!q || `${s.id} ${s.name} ${s.fabric} ${s.comp}`.toLowerCase().includes(q)));
}
const bulkDays = qty => qty <= 1000 ? 8 : qty <= 5000 ? 14 : qty <= 15000 ? 22 : null;
/* stages: [[name, days]]. Returns null when the quantity needs a manual plan. */
function leadStages({ qty, sample, dye, decor, ship }) {
  const sew = bulkDays(qty);
  if (!(qty > 0) || sew === null) return null;
  return [["Sampling and approval", sample], ["Yarn and knitting", qty > 5000 ? 14 : 10], ["Dyeing and finishing", dye], ["Cutting", 3],
    ["Print or embroidery", decor], ["Stitching", sew], ["Inspection and packing", 4], ["Transit", ship]].filter(s => s[1] > 0);
}
if (typeof module !== "undefined") module.exports = { unitPrice, pieces, gsmBand, filterStyles, leadStages };
