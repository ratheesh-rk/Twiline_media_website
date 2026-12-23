/* Prices, distances and free dates, with no page code. */
const Calc = (() => {
  const data = typeof BIZ !== "undefined" ? BIZ : require("./data.js");
  const whole = v => Math.max(0, Math.floor(+v) || 0);
  const factor = guests => data.tiers.reduce((f, [from, x]) => guests >= from ? x : f, data.tiers[0][1]);
  /* Vegetarian dishes are counted for every guest, non-veg dishes only for the guests who eat them. */
  const quote = (ids, guests, nonveg) => {
    const chosen = data.dishes.filter(d => ids.includes(d.id));
    const g = whole(guests), nv = Math.min(g, whole(nonveg)), f = factor(g);
    const sum = l => l.reduce((s, d) => s + d.price, 0);
    const vegPlate = chosen.length ? Math.round((data.service + sum(chosen.filter(d => !d.nonveg))) * f) : 0;
    const extra = Math.round(sum(chosen.filter(d => d.nonveg)) * f);
    return { chosen, guests: g, nonvegGuests: extra ? nv : 0, factor: f, vegPlate, nonvegPlate: vegPlate + extra, total: vegPlate * g + extra * nv };
  };
  const hasNonveg = ids => data.dishes.some(d => d.nonveg && ids.includes(d.id));
  const findPlace = text => {
    const t = String(text || "").trim().toLowerCase();
    if (!t) return null;
    const name = Object.keys(data.places).find(p => p.toLowerCase() === t) || (Object.hasOwn(data.alias, t) ? data.alias[t] : null);
    if (!name) return { name: String(text).trim(), known: false };
    const km = data.places[name];
    return { name, known: true, km, zone: data.zones.find(z => km <= z.to) || null };
  };
  /* What is left for one meal on one date. Cancelled bookings hold nothing. */
  const meal = (records, date, id) => {
    const held = records.filter(r => r.kind === "booking" && r.status !== "Cancelled" && r.data.Date === date && r.data.Meal === id);
    const seats = Math.max(0, data.guestsPerMeal - held.reduce((s, r) => s + whole(r.data.Guests), 0));
    const full = held.length >= data.eventsPerMeal || seats < data.minGuests;
    return { events: held.length, seats: full ? 0 : seats, full };
  };
  return { factor, quote, hasNonveg, findPlace, meal };
})();
if (typeof module !== "undefined") module.exports = Calc;
