/* Pure sums and slot rules, shared by the pages and checked in node. */
(root => {
const SLOTS = ["10:00 am", "11:30 am", "2:00 pm", "4:00 pm"];

/* Home loan: price and down payment in rupees, rate in % a year. */
function loan(price, down, rate, years) {
  const amount = price - down, n = Math.round(years * 12), r = rate / 1200;
  if (!(price > 0) || !(down >= 0) || !(amount > 0) || !(n > 0) || !(r >= 0)) return null;
  const monthly = r ? (amount * r) / (1 - Math.pow(1 + r, -n)) : amount / n;
  return { amount, monthly, total: monthly * n, interest: monthly * n - amount };
}

/* Yearly balance left, for the table under the calculator. */
function schedule(amount, rate, years, monthly) {
  const r = rate / 1200, out = [];
  let left = amount;
  for (let y = 1; y <= Math.ceil(years); y++) {
    let interest = 0, principal = 0;
    for (let m = 0; m < 12 && left > 0.5; m++) { const i = left * r, p = Math.min(monthly - i, left); interest += i; principal += p; left -= p; }
    out.push({ year: y, principal, interest, left: Math.max(0, left) });
  }
  return out;
}

const dayName = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
/* The next `count` visit days from tomorrow. The office is closed on Mondays. */
function openDays(isoDay, count) {
  const out = [];
  for (let i = 1; out.length < count; i++) { const iso = isoDay(i); if (dayName(iso).getDay() !== 1) out.push(iso); }
  return out;
}
/* Times already taken on a date: any visit record that is not cancelled. */
const taken = (records, date) => new Set(records.filter(r => r.status !== "Cancelled" && r.data.Date === date).map(r => r.data.Time));

const api = { SLOTS, loan, schedule, openDays, taken, dayName };
if (typeof module !== "undefined") module.exports = api; else root.Logic = api;
})(this);
