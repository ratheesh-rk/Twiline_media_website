(() => {
const KEY = "kanakku_v1", $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const today = () => K.isoDate(new Date()), thisMonth = () => today().slice(0, 7);

/* ---------- storage ---------- */
let state, warning = "";
function load() {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch { warning = "This browser is blocking storage, so changes are lost when the page closes."; }
  if (raw) {
    try { const v = JSON.parse(raw); if (K.valid(v)) return v; } catch {}
    try { localStorage.setItem(KEY + "_unreadable", raw); } catch {}
    warning = "The saved data could not be read. A copy was kept and sample data is shown.";
  }
  return K.sample(today());
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch { warning = "Could not save: the browser storage is full or blocked. Export your lists now."; }
  render();
}

/* ---------- view state ---------- */
let view = "month", month = thisMonth(), filter = "all", batch = "", term = "";
const toast = text => { const t = $("#toast"); t.textContent = text; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 3500); };
const batches = () => [...new Set(state.students.map(s => s.batch))].sort();
const matches = s => (!batch || s.batch === batch) && (!term || `${s.name} ${s.parent} ${s.phone}`.toLowerCase().includes(term));

function render() {
  $("#centre").textContent = state.centre.name;
  $("#warn").hidden = !warning; $("#warn").textContent = warning;
  $("#sample").hidden = !state.sample;
  $$("[data-view]").forEach(b => b.setAttribute("aria-current", b.dataset.view === view ? "page" : "false"));
  $$("[data-panel]").forEach(p => p.hidden = p.dataset.panel !== view);
  if (!batches().includes(batch)) batch = "";
  $$("select[data-batch]").forEach(sel => { sel.innerHTML = `<option value="">All batches</option>` + batches().map(b => `<option${b === batch ? " selected" : ""}>${esc(b)}</option>`).join(""); });
  ({ month: drawMonth, students: drawStudents, receipts: drawReceipts, settings: drawSettings })[view]();
}

function drawMonth() {
  $("#month-name").textContent = K.monthName(month);
  const months = [...new Set([...Array.from({ length: 15 }, (_, i) => K.addMonths(thisMonth(), i - 12)), month])].sort();
  $("#month-pick").innerHTML = months.map(m => `<option value="${m}"${m === month ? " selected" : ""}>${K.monthName(m)}</option>`).join("");
  const t = K.totals(state, month);
  $("#totals").innerHTML = `<div class="got"><span>Collected</span><b>${K.rupees(t.collected)}</b><small>${t.paidCount} of ${t.students} paid in full</small></div><div class="owe"><span>Pending</span><b>${K.rupees(t.pending)}</b><small>${t.dueCount} ${t.dueCount === 1 ? "student" : "students"}</small></div><div><span>Expected</span><b>${K.rupees(t.expected)}</b><small>${t.students} students this month</small></div>`;
  $$("[data-filter]").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === filter));
  const rows = K.monthRows(state, month).filter(r => matches(r.student) && (filter === "all" || (filter === "paid" ? r.due === 0 : r.due > 0)));
  const receiptsFor = id => state.payments.filter(p => p.studentId === id && p.month === month && !p.void);
  $("#month-rows").innerHTML = rows.map(r => {
    const s = r.student, label = r.status === "paid" ? "Paid" : r.status === "part" ? `Part paid, ${K.rupees(r.due)} left` : "Not paid";
    return `<tr><td class="who"><b>${esc(s.name)}</b><small>${esc(s.parent)}${s.parent ? " · " : ""}+${esc(s.phone)}</small></td><td data-th="Batch">${esc(s.batch)}</td><td class="num" data-th="Fee">${K.rupees(r.fee)}</td>
    <td data-th="Status"><span class="tag ${r.status}">${label}</span>${r.reminded && r.due ? `<small>Reminder opened ${K.showDate(r.reminded)}</small>` : ""}</td>
    <td class="acts">${r.due ? `<button type="button" class="btn" data-pay="${s.id}">Mark paid</button><a class="btn line" data-remind="${s.id}" href="${esc(K.waLink(s.phone, K.reminderText(state.centre, r, month)))}" target="_blank" rel="noopener">Remind</a>` : ""}${receiptsFor(s.id).map(p => `<button type="button" class="link" data-receipt="${p.no}">${p.no}</button>`).join("")}</td></tr>`;
  }).join("") || `<tr><td colspan="5" class="empty">${state.students.length ? "Nobody matches this filter." : "No students yet. Add them under Students."}</td></tr>`;
}

function drawStudents() {
  const list = state.students.filter(matches).sort((a, b) => a.name.localeCompare(b.name));
  $("#student-count").textContent = `${state.students.length} students`;
  $("#student-rows").innerHTML = list.map(s => `<tr><td class="who"><b>${esc(s.name)}</b><small>${esc(s.parent)}${s.parent ? " · " : ""}+${esc(s.phone)}</small></td><td data-th="Batch">${esc(s.batch)}</td><td class="num" data-th="Monthly fee">${K.rupees(s.fees[s.fees.length - 1].amount)}</td><td data-th="Fees from">${K.monthName(s.joined)}</td><td class="acts"><button type="button" class="btn line" data-edit="${s.id}">Edit</button><button type="button" class="link danger" data-remove="${s.id}">Delete</button></td></tr>`).join("") || `<tr><td colspan="5" class="empty">${state.students.length ? "Nobody matches the search." : "No students yet. Add one or paste a list."}</td></tr>`;
}

function drawReceipts() {
  const list = [...state.payments].reverse().filter(p => !term || `${p.no} ${p.name} ${p.batch}`.toLowerCase().includes(term));
  $("#receipt-rows").innerHTML = list.map(p => `<tr class="${p.void ? "void" : ""}"><td class="who"><b>${p.no}</b><small>${K.showDate(p.date)}</small></td><td data-th="Student">${esc(p.name)}</td><td data-th="For">${K.monthName(p.month)}</td><td class="num" data-th="Amount">${K.rupees(p.amount)}</td><td data-th="Mode">${p.void ? "Cancelled" : esc(p.mode)}</td><td class="acts"><button type="button" class="btn line" data-receipt="${p.no}">Open</button></td></tr>`).join("") || `<tr><td colspan="6" class="empty">No receipts yet.</td></tr>`;
}

function drawSettings() {
  const f = $("#centre-form").elements;
  for (const k of ["name", "place", "phone"]) if (document.activeElement !== f[k]) f[k].value = state.centre[k];
}

/* ---------- dialogs ---------- */
const open = id => { const d = $(id); $$("dialog[open]").forEach(x => x.close()); d.showModal(); return d; };
function ask(title, text, yes, run) {
  const d = open("#ask");
  $("#ask-title").textContent = title; $("#ask-text").textContent = text; $("#ask-yes").textContent = yes;
  $("#ask-yes").onclick = () => { d.close(); run(); };
}

function payDialog(id) {
  const row = K.monthRows(state, month).find(r => r.student.id === id);
  if (!row) return;
  const d = open("#pay"), f = $("#pay-form").elements;
  $("#pay-form").reset();
  $("#pay-who").textContent = `${row.student.name}, ${K.monthName(month)}. Pending ${K.rupees(row.due)}.`;
  f.amount.value = row.due; f.date.value = today(); f.date.max = today(); $("#pay-err").textContent = "";
  $("#pay-form").onsubmit = e => {
    e.preventDefault();
    try {
      if (f.date.value > today()) throw new Error("The payment date cannot be in the future.");
      const receipt = K.pay(state, { studentId: id, month, amount: K.money(f.amount.value) ?? NaN, mode: f.mode.value, date: f.date.value });
      d.close(); save(); showReceipt(receipt.no);
    } catch (err) { $("#pay-err").textContent = err.message; }
  };
}

function receiptHTML(p) {
  const c = state.centre;
  return `<div class="slip${p.void ? " cancelled" : ""}"><header><b>${esc(c.name)}</b><span>${esc([c.place, c.phone].filter(Boolean).join(" · "))}</span></header>
  <h3>Fee receipt ${p.no}${p.void ? " (cancelled)" : ""}</h3>
  <dl><div><dt>Date</dt><dd>${K.showDate(p.date)}</dd></div><div><dt>Student</dt><dd>${esc(p.name)}</dd></div>${p.parent ? `<div><dt>Parent</dt><dd>${esc(p.parent)}</dd></div>` : ""}<div><dt>Batch</dt><dd>${esc(p.batch)}</dd></div><div><dt>Fee for</dt><dd>${K.monthName(p.month)}</dd></div><div><dt>Paid by</dt><dd>${esc(p.mode)}</dd></div><div class="amt"><dt>Amount received</dt><dd>${K.rupees(p.amount)}</dd></div><div><dt>Balance for the month</dt><dd>${K.rupees(p.balance)}</dd></div></dl>
  <p class="sign">Received by</p></div>`;
}
function showReceipt(no) {
  const p = state.payments.find(x => x.no === no);
  if (!p) return;
  open("#receipt");
  $("#receipt-body").innerHTML = $("#print").innerHTML = receiptHTML(p);
  const s = state.students.find(x => x.id === p.studentId), wa = $("#receipt-wa");
  wa.hidden = !s || p.void;
  if (s) wa.href = K.waLink(s.phone, K.receiptText(state.centre, p));
  const cancel = $("#receipt-cancel");
  cancel.hidden = p.void;
  cancel.onclick = () => ask(`Cancel receipt ${p.no}?`, `${K.rupees(p.amount)} will show as pending again. The number is kept and marked cancelled.`, "Cancel receipt", () => { p.void = true; save(); toast(`Receipt ${p.no} cancelled.`); });
}

function studentDialog(id) {
  const s = state.students.find(x => x.id === id), d = open("#student"), form = $("#student-form"), f = form.elements;
  form.reset(); $("#student-err").textContent = "";
  $("#student-title").textContent = s ? "Edit student" : "Add student";
  $("#batch-list").innerHTML = batches().map(b => `<option value="${esc(b)}">`).join("");
  $("#fee-note").textContent = s ? `A changed fee applies from ${K.monthName(thisMonth())}. Earlier months keep the old fee.` : "";
  f.joined.value = s ? s.joined : month;
  f.joined.disabled = !!s;
  if (s) { f.name.value = s.name; f.parent.value = s.parent; f.phone.value = s.phone; f.batch.value = s.batch; f.fee.value = s.fees[s.fees.length - 1].amount; }
  form.onsubmit = e => {
    e.preventDefault();
    const name = f.name.value.trim(), ph = K.phone(f.phone.value), b = f.batch.value.trim(), fee = K.money(f.fee.value), joined = f.joined.value.trim();
    const error = !name ? "Enter the student's name." : !ph ? "Enter a 10-digit mobile number." : !b ? "Enter the batch." : !fee ? "Enter the monthly fee in rupees." : !/^\d{4}-(0[1-9]|1[0-2])$/.test(joined) ? "Enter the first fee month as year-month, for example 2027-01." : "";
    if (error) { $("#student-err").textContent = error; return; }
    const values = { name, parent: f.parent.value.trim(), phone: ph, batch: b };
    if (s) { Object.assign(s, values); K.setFee(s, fee, thisMonth()); }
    else state.students.push({ id: "s" + state.next++, ...values, joined, fees: [{ from: joined, amount: fee }] });
    d.close(); save(); toast(s ? "Student updated." : "Student added.");
  };
}

function importDialog() {
  const d = open("#import"), text = $("#import-text"), go = $("#import-go"), out = $("#import-preview");
  text.value = ""; go.disabled = true; out.innerHTML = "";
  let result = { ok: [], bad: [] };
  text.oninput = () => {
    result = K.parseStudents(text.value, state.students);
    go.disabled = !result.ok.length; go.textContent = result.ok.length ? `Add ${result.ok.length} student${result.ok.length === 1 ? "" : "s"}` : "Add students";
    out.innerHTML = (result.ok.length ? `<p class="good">${result.ok.length} ready to add.</p>` : "") + (result.bad.length ? `<p class="bad">${result.bad.length} skipped:</p><ul>${result.bad.slice(0, 8).map(b => `<li>Line ${b.line}: ${esc(b.reason)}</li>`).join("")}</ul>` : "");
  };
  go.onclick = () => {
    result.ok.forEach(({ fee, ...s }) => state.students.push({ id: "s" + state.next++, ...s, joined: month, fees: [{ from: month, amount: fee }] }));
    d.close(); save(); toast(`${result.ok.length} student${result.ok.length === 1 ? "" : "s"} added, fees from ${K.monthName(month)}.`);
  };
}

function download(name, rows) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + K.toCSV(rows)], { type: "text/csv;charset=utf-8" }));
  a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const exports_ = {
  month: () => download(`kanakku-${month}.csv`, [["Student", "Parent", "Phone", "Batch", "Month", "Fee", "Paid", "Pending", "Receipts"], ...K.monthRows(state, month).map(r => [r.student.name, r.student.parent, r.student.phone, r.student.batch, K.monthName(month), r.fee, r.paid, r.due, state.payments.filter(p => p.studentId === r.student.id && p.month === month && !p.void).map(p => p.no).join(" ")])]),
  students: () => download("kanakku-students.csv", [["name", "parent", "phone", "batch", "monthly fee"], ...state.students.map(s => [s.name, s.parent, s.phone, s.batch, s.fees[s.fees.length - 1].amount])]),
  receipts: () => download("kanakku-receipts.csv", [["Receipt", "Date", "Student", "Batch", "Fee month", "Amount", "Mode", "Status"], ...state.payments.map(p => [p.no, p.date, p.name, p.batch, p.month, p.amount, p.mode, p.void ? "Cancelled" : "Received"])])
};

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button, a");
  if (!t) return;
  const d = t.dataset;
  if (d.view) { view = d.view; term = ""; $$("[data-search]").forEach(i => i.value = ""); render(); scrollTo(0, 0); }
  else if (d.step) { month = K.addMonths(month, +d.step); render(); }
  else if (d.filter) { filter = d.filter; render(); }
  else if (d.pay) payDialog(d.pay);
  else if (d.remind) { state.reminded[`${d.remind}|${month}`] = today(); setTimeout(save); }
  else if (d.receipt) showReceipt(d.receipt);
  else if (d.edit) studentDialog(d.edit);
  else if (d.remove) {
    const s = state.students.find(x => x.id === d.remove);
    ask(`Delete ${s.name}?`, "The student leaves every month's list, including any pending fee. Receipts already given are kept.", "Delete", () => { state.students = state.students.filter(x => x !== s); save(); toast("Student deleted."); });
  }
  else if (d.export) exports_[d.export]();
  else if (d.close !== undefined) t.closest("dialog").close();
  else if (t.id === "add") studentDialog();
  else if (t.id === "paste") importDialog();
  else if (t.id === "print-btn") print();
  else if (t.id === "reset") ask("Restore the sample data?", "Everything you entered in this browser is replaced. Export first if you need it.", "Restore sample", () => { state = K.sample(today()); month = thisMonth(); warning = ""; save(); toast("Sample data restored."); });
  else if (t.id === "empty") ask("Start with an empty list?", "All students, payments and receipts in this browser are removed. Export first if you need them.", "Remove everything", () => { state = { v: 1, sample: false, centre: { ...state.centre }, students: [], payments: [], seq: 0, next: 1, reminded: {} }; view = "students"; month = thisMonth(); save(); toast("Ready. Add your students."); });
});
document.addEventListener("input", e => { if (e.target.matches("[data-search]")) { term = e.target.value.trim().toLowerCase(); render(); } });
document.addEventListener("change", e => {
  if (e.target.matches("[data-batch]")) { batch = e.target.value; render(); }
  if (e.target.id === "month-pick") { month = e.target.value; render(); }
});
$("#centre-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target.elements;
  if (!f.name.value.trim()) { f.name.focus(); toast("Enter the centre's name."); return; }
  state.centre = { name: f.name.value.trim(), place: f.place.value.trim(), phone: f.phone.value.trim() };
  save(); toast("Saved. New reminders and receipts use these details.");
});
addEventListener("storage", e => { if (e.key === KEY) { state = load(); render(); } });

state = load();
try { if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
render();
})();
