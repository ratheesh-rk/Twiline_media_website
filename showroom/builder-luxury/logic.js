/* Sums, unit list and visit slots. No DOM, so it can be checked in node. */
(root => {
const SLOTS = ["10:00 am", "11:30 am", "3:00 pm", "4:30 pm"];

function units(P, STACKS, STATUS) {
  const out = [];
  for (let f = P.topFloor; f >= P.firstFloor; f--)
    Object.keys(STACKS).forEach((s, i) => out.push({ id: `${f}${s}`, floor: f, stack: s, ...STACKS[s], status: STATUS[f][i] }));
  return out;
}
const area = (plan, open) => plan.rooms.filter(r => !!r[5] === !!open).reduce((t, r) => t + r[3] * r[4], 0);

/* Price sheet for one home. */
function price(u, plan, P, R) {
  const carpet = area(plan), steps = u.floor - P.firstFloor;
  const lines = {
    base: carpet * R.base,
    floor: carpet * R.floorRise * steps,
    water: u.side === "water" ? carpet * R.water : 0,
    parking: plan.parking * R.parking,
    amenity: R.amenity
  };
  const agreement = Object.values(lines).reduce((a, b) => a + b, 0);
  const gst = Math.round(agreement * R.gst / 100);
  const duty = Math.round(agreement * (R.stamp + R.registration) / 100);
  return { ...lines, carpet, agreement, gst, payable: agreement + gst, duty, total: agreement + gst + duty };
}

/* Stage amounts that add up exactly to `amount`. */
function stages(amount, list) {
  let used = 0;
  return list.map(([name, pct, done], i) => {
    const value = i === list.length - 1 ? amount - used : Math.round(amount * pct / 100);
    used += value;
    return { name, pct, done, value };
  });
}

function emi(amount, rate, years) {
  const n = Math.round(years * 12), r = rate / 1200;
  if (!(amount > 0) || !(n > 0) || !(r >= 0) || years > 30 || rate > 20) return null;
  const monthly = r ? amount * r / (1 - Math.pow(1 + r, -n)) : amount / n;
  return { monthly, total: monthly * n, interest: monthly * n - amount };
}

const dayName = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
const closed = iso => dayName(iso).getDay() === 1;
function openDays(isoDay, count) {
  const out = [];
  for (let i = 1; out.length < count; i++) { const iso = isoDay(i); if (!closed(iso)) out.push(iso); }
  return out;
}
const taken = (records, date) => new Set(records.filter(r => r.status !== "Cancelled" && r.data.Date === date).map(r => r.data.Time));

const api = { SLOTS, units, area, price, stages, emi, dayName, closed, openDays, taken };
if (typeof module !== "undefined") module.exports = api; else root.Logic = api;
})(this);
