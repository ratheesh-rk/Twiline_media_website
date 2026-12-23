/* Sizes, sample price sums and booking slots. Pure, checked in node. */
(root => {
const SLOTS = ["10:30 am", "12:00 noon", "2:30 pm", "4:00 pm", "5:30 pm"];
/* Indian ring size = inner circumference in mm, less 40. */
const ringDiameter = size => (size + 40) / Math.PI;
function ringSize(mm, by) {
  const circ = by === "diameter" ? mm * Math.PI : mm, size = Math.round(circ - 40);
  return Number.isFinite(size) && size >= 1 && size <= 36 ? size : null;
}
/* Indian bangle size 2.6 means 2 and 6/16 inches across, inside. */
const bangleMm = s => { const [i, six] = s.split(".").map(Number); return (i + six / 16) * 25.4; };
function goldEstimate(grams, rate, makingPct) {
  if (!(grams > 0) || !(rate > 0) || !(makingPct >= 0)) return null;
  const gold = grams * rate, making = gold * makingPct / 100, gst = (gold + making) * 0.03;
  return { gold, making, gst, total: gold + making + gst };
}
/* A time is taken for one kind of booking unless that booking was cancelled. */
const taken = (records, date, type) => new Set(records.filter(r => r.status !== "Cancelled" && r.data.Date === date && r.data.Type === type).map(r => r.data.Time));
const api = { SLOTS, ringDiameter, ringSize, bangleMm, goldEstimate, taken };
if (typeof module !== "undefined") module.exports = api; else root.Logic = api;
})(this);
