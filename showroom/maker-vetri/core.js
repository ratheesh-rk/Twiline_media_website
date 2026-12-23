/* Pump curve maths. No DOM here, so it can be tested in node. */
function headAt(curve, q) {
  if (!(q >= curve[0][0]) || q > curve[curve.length - 1][0]) return null;
  for (let i = 1; i < curve.length; i++) {
    const [q0, h0] = curve[i - 1], [q1, h1] = curve[i];
    if (q <= q1) return h0 + (h1 - h0) * (q - q0) / (q1 - q0);
  }
  return null;
}
/* Models whose curve gives at least the required head at the required flow, closest fit first. */
function selectPumps(models, head, flow, phase) {
  if (!(head > 0 && flow > 0)) return [];
  return models.filter(m => !phase || m.phase === phase)
    .map(m => ({ m, at: headAt(m.curve, flow) }))
    .filter(r => r.at !== null && r.at >= head)
    .map(r => ({ ...r, margin: r.at / head - 1 }))
    .sort((a, b) => a.margin - b.margin || a.m.kw - b.m.kw);
}
/* Rough total head: height from water level to delivery point plus 10% of the pipe run for friction. */
const estimateHead = (lift, rise, run) => Math.round((lift + rise + run * 0.1) * 10) / 10;
if (typeof module !== "undefined") module.exports = { headAt, selectPumps, estimateHead };
