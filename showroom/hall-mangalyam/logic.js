/* Holds and prices, with no page code, so it can be tested on its own. */
const Plan = (() => {
  const dishes = data => data.courses.flatMap(c => c.dishes.map(([id, name, price, nv]) => ({ id, name, price, nonveg: !!nv, course: c.id })));
  /* Veg dishes are counted for every guest; non-veg dishes only for the guests who eat them. */
  const quote = (data, { ids = [], guests = 0, nonvegGuests = 0 }) => {
    const chosen = dishes(data).filter(d => ids.includes(d.id));
    const g = Math.max(0, Math.floor(guests) || 0), nv = Math.min(g, Math.max(0, Math.floor(nonvegGuests) || 0));
    const sum = list => list.reduce((s, d) => s + d.price, 0);
    const vegPlate = chosen.length ? data.leaf + sum(chosen.filter(d => !d.nonveg)) : 0;
    const extra = sum(chosen.filter(d => d.nonveg));
    return { chosen, guests: g, nonvegGuests: nv, vegPlate, nonvegPlate: vegPlate + extra, food: vegPlate * g + extra * nv, sittings: Math.ceil(g / data.sitting) };
  };
  /* Which record holds this date and session. Cancelled records hold nothing. */
  const holder = (records, date, session, skipRef) => records.find(r => r.kind === "booking" && r.status !== "Cancelled" && r.ref !== skipRef && r.data.Date === date && r.data.Session === session);
  const day = (records, data, date) => data.sessions.map(s => ({ ...s, held: holder(records, date, s.id) }));
  return { dishes, quote, holder, day };
})();
if (typeof module !== "undefined") module.exports = Plan;
