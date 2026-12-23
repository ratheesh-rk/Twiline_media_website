/* Twiline demo kit: records, booking forms, owner view. Master copy: templates/_kit (copy into each site).
   Front end only: records live in this browser's localStorage. A live client site needs a server. */
(() => {
let cfg = { id: "site", name: "Site", whatsapp: "910000000000", statuses: ["New", "Confirmed", "Done", "Cancelled"] };
const key = () => `kit_${cfg.id}`;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const read = () => { try { const v = JSON.parse(localStorage.getItem(key())); return Array.isArray(v) ? v : []; } catch { return []; } };
let memory = null;
const all = () => memory || read();
const write = list => { try { localStorage.setItem(key(), JSON.stringify(list)); memory = null; } catch { memory = list; } };
const pad = n => String(n).padStart(2, "0");
const isoDay = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const inr = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
const day = v => /^\d{4}-\d\d-\d\d$/.test(v) ? v.split("-").reverse().join("/") : v;
const waUrl = msg => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(msg)}`;

const Kit = {
  esc, inr, day, isoDay, waUrl,
  init(options) { cfg = { ...cfg, ...options }; return Kit; },
  list: kind => all().filter(r => !kind || r.kind === kind),
  /* data: plain object of label -> value. Returns the saved record. */
  save(kind, data, status) {
    const list = all();
    const top = list.reduce((m, r) => Math.max(m, parseInt(String(r.ref).slice(1), 10) || 0), 1000);
    const ref = `${kind.slice(0, 1).toUpperCase()}${top + 1}`;
    const record = { ref, kind, data, status: status || cfg.statuses[0], at: Date.now() };
    write([...list, record]);
    return record;
  },
  update(ref, patch) { write(all().map(r => r.ref === ref ? { ...r, ...patch } : r)); },
  remove(ref) { write(all().filter(r => r.ref !== ref)); },
  /* Sample records so the owner view is not empty on a first visit. [{kind, data, status}] */
  seed(records) {
    try { if (localStorage.getItem(`${key()}_seeded`)) return; localStorage.setItem(`${key()}_seeded`, "1"); } catch { return; }
    records.forEach(r => Kit.save(r.kind, r.data, r.status));
    write(all().map(r => ({ ...r, sample: true })));
  },
  message: record => `Hello ${cfg.name}, ${record.kind} ${record.ref}\n${Object.entries(record.data).filter(([, v]) => v !== "" && v != null).map(([k, v]) => `${k}: ${day(v)}`).join("\n")}`,
  /* Shows a confirmation in place of `target`, with a WhatsApp button. */
  confirm(target, record, { title = "Request received", text = "We will confirm by phone or WhatsApp.", again } = {}) {
    const box = document.createElement("div");
    box.className = "kit-done"; box.setAttribute("role", "status");
    box.innerHTML = `<h3>${esc(title)}</h3><p class="kit-ref">Reference <b>${esc(record.ref)}</b></p><dl>${Object.entries(record.data).filter(([, v]) => v !== "" && v != null).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(day(v))}</dd></div>`).join("")}</dl><p>${esc(text)}</p><p class="kit-actions"><a class="kit-btn" href="${esc(waUrl(Kit.message(record)))}" target="_blank" rel="noopener">Send on WhatsApp</a><button type="button" class="kit-btn kit-line">${esc(again || "Make another")}</button></p>`;
    target.hidden = true; target.after(box);
    box.querySelector("button").onclick = () => { box.remove(); target.hidden = false; target.reset?.(); };
    box.scrollIntoView({ block: "nearest" });
    return box;
  },
  /* Wires a <form>: each field's data-label (or name) becomes a row. Options: kind, extra(), title, text, onSaved(record) */
  form(form, { kind, extra, onSaved, ...ui }) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = {};
      [...form.elements].forEach(el => {
        if (!el.name || el.type === "submit" || el.type === "button") return;
        if ((el.type === "radio" || el.type === "checkbox") && !el.checked) return;
        const label = el.dataset.label || el.name;
        data[label] = data[label] ? `${data[label]}, ${el.value}` : el.value;
      });
      const record = Kit.save(kind, { ...data, ...(extra ? extra() : {}) });
      onSaved?.(record);
      Kit.confirm(form, record, ui);
    });
  },
  /* Owner view: tabs by kind, status dropdown, search, CSV export. */
  owner(root, { title = "Owner view", summary } = {}) {
    let kind = "", term = "";
    const draw = () => {
      const list = all(), kinds = [...new Set(list.map(r => r.kind))];
      const shown = list.filter(r => (!kind || r.kind === kind) && (!term || JSON.stringify(r).toLowerCase().includes(term))).reverse();
      root.querySelector(".kit-stats").innerHTML = [["Total", list.length], ...cfg.statuses.map(s => [s, list.filter(r => r.status === s).length])].map(([k, v]) => `<div><b>${v}</b><span>${esc(k)}</span></div>`).join("") + (summary ? summary(list) : "");
      root.querySelector(".kit-tabs").innerHTML = ["", ...kinds].map(k => `<button type="button" data-kind="${esc(k)}" class="${k === kind ? "on" : ""}">${esc(k || "All")}</button>`).join("");
      root.querySelector("tbody").innerHTML = shown.length ? shown.map(r => `<tr><td><b>${esc(r.ref)}</b><small>${esc(r.kind)}${r.sample ? " · sample" : ""}</small></td><td>${Object.entries(r.data).filter(([, v]) => v !== "" && v != null).map(([k, v]) => `<span><i>${esc(k)}</i> ${esc(day(v))}</span>`).join("")}</td><td><select data-ref="${esc(r.ref)}" aria-label="Status of ${esc(r.ref)}">${cfg.statuses.map(s => `<option${s === r.status ? " selected" : ""}>${esc(s)}</option>`).join("")}</select></td><td><button type="button" class="kit-x" data-del="${esc(r.ref)}">Delete</button></td></tr>`).join("") : `<tr><td colspan="4">Nothing here yet.</td></tr>`;
    };
    root.innerHTML = `<div class="kit-owner"><h1>${esc(title)}</h1><p class="kit-note">Demo: this shows what was entered in this browser. A live site keeps records on a server behind a login.</p><div class="kit-stats"></div><div class="kit-bar"><div class="kit-tabs"></div><input type="search" placeholder="Search" aria-label="Search records"><button type="button" class="kit-btn kit-line" data-csv>Export CSV</button></div><div class="kit-scroll"><table><thead><tr><th>Ref</th><th>Details</th><th>Status</th><th></th></tr></thead><tbody></tbody></table></div></div>`;
    root.addEventListener("click", e => {
      const k = e.target.closest("[data-kind]"), d = e.target.closest("[data-del]");
      if (k) { kind = k.dataset.kind; draw(); }
      if (d) { Kit.remove(d.dataset.del); draw(); }
      if (e.target.closest("[data-csv]")) {
        const cell = v => { const s = String(v ?? ""); return `"${(/^[=+\-@]/.test(s) ? "'" + s : s).replace(/"/g, '""')}"`; };
        const rows = [["Ref", "Type", "Status", "Details"], ...all().map(r => [r.ref, r.kind, r.status, Object.entries(r.data).map(([a, b]) => `${a}: ${b}`).join("; ")])];
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(cell).join(",")).join("\n")], { type: "text/csv" }));
        a.download = `${cfg.id}-records.csv`; a.click(); URL.revokeObjectURL(a.href);
      }
    });
    root.addEventListener("change", e => { const s = e.target.closest("[data-ref]"); if (s) { Kit.update(s.dataset.ref, { status: s.value }); draw(); } });
    root.querySelector("input").oninput = e => { term = e.target.value.trim().toLowerCase(); draw(); };
    addEventListener("storage", draw);
    draw();
  }
};
window.Kit = Kit;
})();
