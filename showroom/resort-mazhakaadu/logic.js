/* Dates and prices, with no page code, so it can be tested on its own. Dates are local "YYYY-MM-DD" strings.
   A stay holds the nights from check-in up to, but not including, check-out. */
const Stay = (() => {
  const pad = n => String(n).padStart(2, "0");
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const valid = s => /^\d{4}-\d\d-\d\d$/.test(s || "") && iso(parse(s)) === s;
  const add = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const nights = (a, b) => { const out = []; if (!valid(a) || !valid(b)) return out; for (let d = a; d < b && out.length < 90; d = add(d, 1)) out.push(d); return out; };
  /* records: kit records. Returns { "YYYY-MM-DD": ref } for one room. */
  const booked = (records, room, skipRef) => {
    const map = {};
    records.forEach(r => {
      if (r.kind !== "booking" || r.status === "Cancelled" || r.ref === skipRef || r.data.Room !== room) return;
      nights(r.data["Check in"], r.data["Check out"]).forEach(d => { map[d] = r.ref; });
    });
    return map;
  };
  const free = (records, room, a, b, skipRef) => { const map = booked(records, room, skipRef), n = nights(a, b); return n.length > 0 && !n.some(d => map[d]); };
  /* Calendar click: returns the new { in, out } after picking day d. */
  const pick = (sel, d, map, today) => {
    if (d < today) return sel;
    if (sel.in && !sel.out && d > sel.in && nights(sel.in, d).length === Math.round((parse(d) - parse(sel.in)) / 864e5) && !nights(sel.in, d).some(n => map[n])) return { in: sel.in, out: d };
    return map[d] ? sel : { in: d, out: "" };
  };
  const price = (data, { room, from, to, guests = 2, pkg = "bb", extras = [] }) => {
    const r = data.rooms.find(x => x.id === room), p = data.packages.find(x => x.id === pkg) || data.packages[0];
    const list = nights(from, to), n = list.length, lines = [];
    if (!r || !n) return { nights: 0, lines, total: 0 };
    lines.push([`${r.name}, ${n} night${n > 1 ? "s" : ""}`, r.rate * n]);
    const peak = list.filter(d => data.peakMonths.includes(+d.slice(5, 7))).length;
    if (peak) lines.push([`Peak season, ${peak} night${peak > 1 ? "s" : ""} (+${data.peakRate * 100}%)`, Math.round(r.rate * data.peakRate * peak)]);
    if (p.perPerson) lines.push([`${p.name}, ${guests} × ${n}`, p.perPerson * guests * n]);
    data.extras.filter(e => extras.includes(e.id)).forEach(e => {
      if (e.id === "meals" && p.meals) return;
      const qty = e.unit === "once" ? 1 : e.unit === "night" ? n : e.unit === "person" ? guests : guests * n;
      lines.push([e.name + (qty > 1 ? ` × ${qty}` : ""), e.price * qty]);
    });
    return { nights: n, lines, total: lines.reduce((s, l) => s + l[1], 0) };
  };
  return { parse, iso, valid, add, nights, booked, free, pick, price };
})();
if (typeof module !== "undefined") module.exports = Stay;
