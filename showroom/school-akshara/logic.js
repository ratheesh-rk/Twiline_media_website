/* Rules with no page code, so they can be tested on their own. Dates are "yyyy-mm-dd" strings. */
(() => {
  const pad = n => String(n).padStart(2, "0");
  const parts = s => {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || "");
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? { y: +m[1], m: +m[2], d: +m[3], date: d } : null;
  };
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  /* Sample rule: completed age on 1 June of the joining year. 3 = Pre-KG ... 15 = Class 10. */
  function classFor(dob, year, classes) {
    const b = parts(dob);
    if (!b) return { ok: false, reason: "Enter the date of birth." };
    const age = year - b.y - (b.m > 6 || (b.m === 6 && b.d > 1) ? 1 : 0);
    if (age < 3) return { ok: false, age: Math.max(0, age), reason: `Pre-KG starts at 3 years on 1 June ${year}.` };
    if (age > 15) return { ok: false, age, reason: "Above the usual age for Class 10. Please ask the office." };
    return { ok: true, age, index: age - 3, label: classes[age - 3] };
  }

  const stageOf = (index, stages) => stages.find(s => index >= s.from && index <= s.to);

  function documentsFor(index) {
    const docs = [["birth", "Birth certificate"], ["address", "Address proof"], ["photos", "Two passport photos of the child"], ["parentid", "Parent's ID proof"]];
    if (index <= 2) docs.push(["vaccine", "Vaccination record"]);
    if (index >= 4) docs.push(["report", "Last report card"], ["tc", "Transfer certificate (can follow by 15 May)"]);
    return docs;
  }

  function estimate({ stage, bus, fresh }, school) {
    const f = school.fees[stage], b = school.buses.find(x => x.id === bus) || school.buses[0];
    if (!f) return null;
    const lines = [...(fresh ? [["Admission fee (once)", f.admission]] : []), ["Tuition for the year", f.tuition], ["Books and uniform", f.books], ...(b.fee ? [[`School bus, ${b.label.toLowerCase()}`, b.fee]] : [])];
    const total = lines.reduce((s, l) => s + l[1], 0);
    const third = Math.floor((f.tuition + b.fee) / 3);
    const later = third, first = total - 2 * third;
    return { lines, total, terms: [["June", first], ["September", later], ["January", later]] };
  }

  /* Weekdays, plus the second and fourth Saturday; no Sundays or listed holidays. Starts tomorrow. */
  function openDays(fromIso, count, holidays) {
    const start = parts(fromIso).date, out = [];
    for (let i = 1; out.length < count && i < 200; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), dow = d.getDay(), week = Math.ceil(d.getDate() / 7);
      if (dow === 0 || holidays.includes(iso(d)) || (dow === 6 && week !== 2 && week !== 4)) continue;
      out.push({ iso: iso(d), saturday: dow === 6 });
    }
    return out;
  }

  /* visits: saved records. A Closed visit frees its place. */
  function slotsLeft(date, time, visits, perSlot) {
    const taken = visits.filter(r => r.status !== "Closed" && r.data["Visit date"] === date && r.data.Time === time).length;
    return Math.max(0, perSlot - taken);
  }

  const daysBetween = (a, b) => Math.round((parts(b).date - parts(a).date) / 864e5);

  const api = { parts, classFor, stageOf, documentsFor, estimate, openDays, slotsLeft, daysBetween };
  if (typeof module !== "undefined") module.exports = api; else window.Rules = api;
})();
