/* Estimate maths. No DOM here, so it can be tested in node. All results are estimates. */
/* dayShare: % of electricity used while the sun is up. workDays: days a week the site draws that load. */
const LOADS = {
  shift1: { label: "One day shift, 6 days a week", dayShare: 80, workDays: 6 },
  shift2: { label: "Two shifts, 6 days a week", dayShare: 55, workDays: 6 },
  always: { label: "Round the clock, every day", dayShare: 45, workDays: 7 },
  campus: { label: "Daytime campus, 5 to 6 days with vacations", dayShare: 80, workDays: 5 }
};
const DEFAULTS = {
  bill: 500000, tariff: 8.5, area: 40000, load: "shift1",
  fixed: 12, yield: 110, spk: 90, costkw: 45000, om: 1, rise: 3, fade: 0.6, exp: 3, inv: 4000, years: 25,
  down: 25, rate: 10.5, term: 7, ppa: 5.5, pparise: 0
};
/* [key, label, min, max, note] */
const ASSUMPTIONS = [
  ["fixed", "Part of the bill solar cannot reduce (%)", 0, 80, "Demand, fixed and other charges."],
  ["yield", "Units per kW a month", 60, 160, "Yearly average. Varies with location, tilt, shade and cleaning."],
  ["spk", "Roof area per kW (sq ft)", 50, 200, "Walkways and setbacks included. Flat concrete roofs often need more."],
  ["costkw", "Installed cost per kW (₹, before tax)", 20000, 100000, "A sample figure. A real price comes after a survey."],
  ["om", "Upkeep per year (% of cost)", 0, 5, "Cleaning, checks and small repairs."],
  ["inv", "Inverter replacement in year 12 (₹ per kW)", 0, 20000, ""],
  ["rise", "Grid tariff rise per year (%)", 0, 10, "Nobody can promise this. Try 0 to see the flat case."],
  ["fade", "Panel output loss per year (%)", 0, 3, "Check the warranty sheet of the panel chosen."],
  ["exp", "Credit for exported unit (₹)", 0, 15, "Depends on your state and connection. Set 0 if export is not paid."],
  ["years", "Years to show", 10, 30, ""]
];
function emi(principal, yearlyRate, months) {
  if (!(principal > 0 && months > 0)) return 0;
  const r = yearlyRate / 1200;
  return r ? principal * r * (1 + r) ** months / ((1 + r) ** months - 1) : principal / months;
}
/* Sizes the plant to the smaller of daytime use and roof space, then splits output into used and exported. */
function size(o) {
  const load = LOADS[o.load] || LOADS.shift1;
  const units = o.bill * (1 - o.fixed / 100) / o.tariff;
  const dayUnits = units * load.dayShare / 100;
  const byLoad = dayUnits / o.yield, byRoof = o.area / o.spk;
  const kw = Math.floor(Math.min(byLoad, byRoof) + 1e-9);
  const made = kw * o.yield * 12;
  /* Output on days off has less to feed, so only part of it is used on site. */
  const onSite = load.workDays / 7 + (1 - load.workDays / 7) * 0.2;
  const used = Math.min(made * onSite, dayUnits * 12);
  return { load, units, dayUnits, byLoad, byRoof, kw, limit: byRoof < byLoad ? "roof" : "load", made, used, sent: made - used, cost: kw * o.costkw };
}
/* Year by year for the three ways to pay. mode figures are running totals of money saved minus money paid. */
function project(o) {
  const s = size(o);
  const down = s.cost * o.down / 100, month = emi(s.cost - down, o.rate, o.term * 12);
  let buy = -s.cost, loan = -down, third = 0;
  const rows = [];
  for (let y = 1; y <= o.years; y++) {
    const output = (1 - o.fade / 100) ** (y - 1);
    const saving = (s.used * o.tariff * (1 + o.rise / 100) ** (y - 1) + s.sent * o.exp) * output;
    const upkeep = s.cost * o.om / 100 + (y === 12 ? s.kw * o.inv : 0);
    const paid = y <= o.term ? month * 12 : 0;
    const supplier = s.made * output * o.ppa * (1 + o.pparise / 100) ** (y - 1);
    buy += saving - upkeep;
    loan += saving - upkeep - paid;
    third += saving - supplier;
    rows.push({ year: y, made: s.made * output, saving, upkeep, paid, supplier, buy, loan, third });
  }
  return { ...s, down, emi: month, interest: month * o.term * 12 - (s.cost - down), rows };
}
/* Years until the running total turns positive for good; null if it never does. */
function payback(rows, start, key) {
  let at = -1;
  rows.forEach((r, i) => { if (r[key] < 0) at = i; });
  if (at === rows.length - 1) return null;
  if (at === -1 && start >= 0) return 0;
  const before = at === -1 ? start : rows[at][key], after = rows[at + 1][key];
  return (at === -1 ? 0 : rows[at].year) + -before / (after - before);
}
if (typeof module !== "undefined") module.exports = { LOADS, DEFAULTS, ASSUMPTIONS, emi, size, project, payback };
