/* Kanakku rules: no page code here, so they can be tested on their own.
   Months are "yyyy-mm", dates "yyyy-mm-dd", money is whole rupees. */
(() => {
const pad = (n, w = 2) => String(n).padStart(w, "0");
const isoDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addMonths = (m, n) => { const [y, mo] = m.split("-").map(Number); const d = new Date(y, mo - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
const monthName = m => { const [y, mo] = m.split("-").map(Number); return new Date(y, mo - 1, 1).toLocaleString("en-IN", { month: "long", year: "numeric" }); };
const showDate = d => d.split("-").reverse().join("/");
const rupees = n => "₹" + new Intl.NumberFormat("en-IN").format(n);

/* 10 digits, 0 + 10 digits or 91 + 10 digits become 91XXXXXXXXXX; anything else is refused. */
function phone(s) {
  if (/[^\d\s+()-]/.test(String(s))) return null;
  const d = String(s).replace(/\D/g, "");
  if (d.length === 10) return "91" + d;
  if (d.length === 11 && d[0] === "0") return "91" + d.slice(1);
  if (d.length === 12 && d.startsWith("91")) return d;
  return null;
}
const money = s => { const t = String(s).replace(/(₹|rs\.?|,|\s|\/-)/gi, ""); return /^\d{1,7}$/.test(t) ? +t : null; };

const feeFor = (student, month) => {
  if (month < student.joined) return null;
  const hit = student.fees.filter(f => f.from <= month).sort((a, b) => a.from.localeCompare(b.from)).pop();
  return (hit || student.fees[0]).amount;
};
/* A new fee applies from the given month; earlier months keep the old one. */
function setFee(student, amount, month) {
  if (feeFor(student, month < student.joined ? student.joined : month) === amount) return;
  const from = month < student.joined ? student.joined : month;
  student.fees = [...student.fees.filter(f => f.from < from), { from, amount }];
}
const live = (state, month) => state.payments.filter(p => !p.void && p.month === month);

function monthRows(state, month) {
  const paidBy = {};
  live(state, month).forEach(p => paidBy[p.studentId] = (paidBy[p.studentId] || 0) + p.amount);
  return state.students.filter(s => month >= s.joined).map(s => {
    const fee = feeFor(s, month), paid = paidBy[s.id] || 0, due = Math.max(0, fee - paid);
    return { student: s, fee, paid, due, status: due === 0 ? "paid" : paid > 0 ? "part" : "due", reminded: state.reminded[`${s.id}|${month}`] || "" };
  }).sort((a, b) => a.student.batch.localeCompare(b.student.batch) || a.student.name.localeCompare(b.student.name));
}
function totals(state, month) {
  const rows = monthRows(state, month);
  /* expected is collected + pending, so the three figures still agree after a student is deleted */
  const collected = live(state, month).reduce((s, p) => s + p.amount, 0), pending = rows.reduce((s, r) => s + r.due, 0);
  return {
    students: rows.length,
    expected: collected + pending,
    collected,
    pending,
    paidCount: rows.filter(r => r.due === 0).length,
    dueCount: rows.filter(r => r.due > 0).length
  };
}

function pay(state, { studentId, month, amount, mode, date }) {
  const s = state.students.find(x => x.id === studentId);
  if (!s) throw new Error("This student is no longer in the list.");
  const row = monthRows(state, month).find(r => r.student.id === studentId);
  if (!row) throw new Error(`${s.name} had not joined in ${monthName(month)}.`);
  if (!Number.isInteger(amount) || amount <= 0) throw new Error("Enter the amount received in whole rupees.");
  if (amount > row.due) throw new Error(`Only ${rupees(row.due)} is pending for ${monthName(month)}. Record any advance under the next month.`);
  if (!/^\d{4}-\d\d-\d\d$/.test(date)) throw new Error("Enter the date of payment.");
  state.seq += 1;
  const receipt = { no: "R-" + pad(state.seq, 4), studentId, name: s.name, parent: s.parent, batch: s.batch, month, amount, mode, date, balance: row.due - amount, void: false };
  state.payments.push(receipt);
  return receipt;
}

/* Comma, or tab when pasted from a spreadsheet. Handles "quoted, cells". */
function parseCSV(text) {
  const sep = text.split("\n")[0].includes("\t") ? "\t" : ",";
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
    else if (c === '"' && !cell.trim()) { q = true; cell = ""; }
    else if (c === sep) { row.push(cell.trim()); cell = ""; }
    else if (c === "\n") { row.push(cell.trim()); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  row.push(cell.trim()); rows.push(row);
  return rows;
}
/* Columns: name, parent, phone, batch, monthly fee. A header row is skipped. */
function parseStudents(text, existing = []) {
  const ok = [], bad = [], seen = new Set(existing.map(s => `${s.name.toLowerCase()}|${s.phone}`));
  parseCSV(text).forEach((r, i) => {
    if (r.every(c => !c)) return;
    if (i === 0 && /^(student|name|student name)$/i.test(r[0])) return;
    const [name = "", parent = "", ph = "", batch = "", fee = ""] = r, p = phone(ph), f = money(fee);
    const reason = r.length > 5 && r.slice(5).some(Boolean) ? "more than five columns (put quotes around a value that has a comma)" : !name ? "no name" : !p ? `phone "${ph}" is not a 10-digit number` : !batch ? "no batch" : f === null || f === 0 ? `fee "${fee}" is not a number` : seen.has(`${name.toLowerCase()}|${p}`) ? "already in the list" : "";
    if (reason) bad.push({ line: i + 1, reason });
    else { seen.add(`${name.toLowerCase()}|${p}`); ok.push({ name, parent, phone: p, batch, fee: f }); }
  });
  return { ok, bad };
}

const toCSV = rows => rows.map(r => r.map(v => { const s = String(v ?? ""); return `"${(/^[=+\-@\t\r]/.test(s) ? "'" + s : s).replace(/"/g, '""')}"`; }).join(",")).join("\r\n");

const reminderText = (centre, row, month) => `Hello${row.student.parent ? " " + row.student.parent : ""}, this is a reminder from ${centre.name}. The fee for ${monthName(month)} for ${row.student.name} (${row.student.batch}) is pending: ${rupees(row.due)}. If you have already paid, please tell us. Thank you.`;
const receiptText = (centre, p) => `${centre.name}\nReceipt ${p.no}, ${showDate(p.date)}\nReceived ${rupees(p.amount)} by ${p.mode} for ${p.name} (${p.batch}), fee for ${monthName(p.month)}.\n${p.balance ? `Balance pending: ${rupees(p.balance)}.` : "Paid in full."} Thank you.`;
const waLink = (ph, text) => `https://wa.me/${ph}?text=${encodeURIComponent(text)}`;

/* Sample centre: two earlier months mostly paid, this month partly collected. */
function sample(today) {
  const now = today.slice(0, 7), dayNow = +today.slice(8);
  const list = [
    ["Anagha S.", "Suresh", "Class 10 Maths", 1500], ["Abhinav R.", "Rekha", "Class 10 Maths", 1500], ["Fathima N.", "Naseer", "Class 10 Maths", 1500], ["Gokul M.", "Mohan", "Class 10 Maths", 1500], ["Hiba K.", "Kabeer", "Class 10 Maths", 1500],
    ["Devika P.", "Prakash", "Plus One Science", 2200], ["Jithin T.", "Thomas", "Plus One Science", 2200], ["Meera V.", "Vinod", "Plus One Science", 2200], ["Nihal A.", "Ashraf", "Plus One Science", 2200], ["Sreya B.", "Bindu", "Plus One Science", 2200],
    ["Adil F.", "Firoz", "Class 8 Evening", 900], ["Keerthana G.", "Girija", "Class 8 Evening", 900], ["Rohan J.", "Joseph", "Class 8 Evening", 900], ["Vaishnavi D.", "Deepa", "Class 8 Evening", 900]
  ];
  const state = { v: 1, sample: true, centre: { name: "Sample Tuition Centre", place: "Ottapalam", phone: "00000 00000" }, students: [], payments: [], seq: 0, next: list.length + 1, reminded: {} };
  state.students = list.map(([name, parent, batch, fee], i) => ({ id: "s" + (i + 1), name, parent, phone: "910000000000", batch, joined: addMonths(now, -2), fees: [{ from: addMonths(now, -2), amount: fee }] }));
  const modes = ["UPI", "Cash", "UPI", "Bank transfer"];
  [-2, -1, 0].forEach(off => {
    const month = addMonths(now, off);
    state.students.forEach((s, i) => {
      if (off === -1 && i === 8) return;
      if (off === 0 && ![0, 2, 3, 5, 7, 10, 12].includes(i)) return;
      const day = off === 0 ? Math.max(1, dayNow - (i % 6)) : 3 + (i % 9);
      pay(state, { studentId: s.id, month, amount: off === 0 && i === 7 ? 1000 : feeFor(s, month), mode: modes[i % 4], date: `${month}-${pad(day)}` });
    });
  });
  return state;
}

const valid = s => !!s && s.v === 1 && Array.isArray(s.students) && Array.isArray(s.payments) && !!s.centre && !!s.reminded && Number.isInteger(s.seq) && s.students.every(x => x && x.name && Array.isArray(x.fees) && x.fees.length);

const api = { pad, isoDate, addMonths, monthName, showDate, rupees, phone, money, feeFor, setFee, monthRows, totals, pay, parseCSV, parseStudents, toCSV, reminderText, receiptText, waLink, sample, valid };
if (typeof module !== "undefined") module.exports = api; else window.K = api;
})();
