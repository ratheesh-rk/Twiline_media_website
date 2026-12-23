/* Savings, loan and slot maths. No DOM here, so it can be tested in node. */
function emi(principal, yearlyRate, months) {
  if (!(principal > 0 && months > 0)) return 0;
  const r = yearlyRate / 1200;
  return r ? principal * r * (1 + r) ** months / ((1 + r) ** months - 1) : principal / months;
}
/* System size to the next half kW, at least 1 kW. */
const sizeFor = (bill, tariff, gen) => Math.max(1, Math.ceil(bill / tariff / gen * 2 - 1e-9) / 2);
/* o: kw, cost, units (used a month), tariff, gen (units per kW a month), rise, fade, upkeep (% of cost a year),
   inverter (replacement cost in year 12), years, down (%), rate (% a year), term (years). Rates are percentages. */
function project(o) {
  const down = o.cost * o.down / 100, month = emi(o.cost - down, o.rate, o.term * 12);
  let cash = -o.cost, loan = -down;
  const rows = [];
  for (let y = 1; y <= o.years; y++) {
    const made = o.kw * o.gen * 12 * (1 - o.fade / 100) ** (y - 1);
    const saving = Math.min(made, o.units * 12) * o.tariff * (1 + o.rise / 100) ** (y - 1);
    const spend = o.cost * o.upkeep / 100 + (y === 12 ? o.inverter : 0);
    const paid = y <= o.term ? month * 12 : 0;
    cash += saving - spend; loan += saving - spend - paid;
    rows.push({ year: y, made, saving, spend, paid, cash, loan });
  }
  return { rows, down, emi: month, interest: month * o.term * 12 - (o.cost - down) };
}
/* Years after which the running total stays at or above zero; null if it never does. */
function payback(rows, start, key) {
  let at = -1;
  rows.forEach((r, i) => { if (r[key] < 0) at = i; });
  if (at === rows.length - 1) return null;
  if (at === -1 && start >= 0) return 0;
  const before = at === -1 ? start : rows[at][key], after = rows[at + 1][key];
  return rows[at].year + (at === -1 ? -1 : 0) + -before / (after - before);
}
/* A slot is taken when a booking that is not cancelled holds the same date and time. */
const freeSlots = (date, slots, records) => slots.filter(s => !records.some(r => r.status !== "Cancelled" && r.data.Date === date && r.data.Time === s));
if (typeof module !== "undefined") module.exports = { emi, sizeFor, project, payback, freeSlots };
