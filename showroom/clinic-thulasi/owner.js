/* Front desk view: today's and coming appointments, then every record from the shared kit. */
(() => {
const { CLINIC: C, DOCTORS, iso, nice, mins } = TC;
const { $, esc } = UI;
const list = () => Kit.list("appointment");
const today = iso(new Date());
let tab = "today", doc = "", notice = "";

const minutes = r => { const m = /(\d+):(\d+) (am|pm)/.exec(r.data.Time || ""); return m ? (Number(m[1]) % 12 + (m[3] === "pm" ? 12 : 0)) * 60 + Number(m[2]) : 0; };
const order = (a, b) => a.data.Date.localeCompare(b.data.Date) || minutes(a) - minutes(b);
const clash = r => list().some(o => o.ref !== r.ref && o.status !== "Cancelled" && o.data.Doctor === r.data.Doctor && o.data.Date === r.data.Date && o.data.Time === r.data.Time);
const waPatient = r => {
  const digits = (r.data.Phone || "").replace(/\D/g, "").slice(-10);
  const text = `${C.name}: ${r.status === "Cancelled" ? "your appointment has been cancelled" : "your appointment is confirmed"}. ${r.data.Doctor}, ${nice(r.data.Date)}, ${r.data.Time}, token ${r.data.Token}.`;
  return `https://wa.me/91${digits}?text=${encodeURIComponent(text)}`;
};

const row = r => `<li class="appt s-${r.status.toLowerCase()}">
  <p class="a-time"><b>${esc(r.data.Time)}</b><span>Token ${esc(r.data.Token)}</span></p>
  <div class="a-who"><h3>${esc(r.data.Patient)}<small>${r.data.Age ? `, ${esc(r.data.Age)}` : ""}</small></h3>
    <p>${esc(r.data.Doctor)}${r.data.Reason ? ` · ${esc(r.data.Reason)}` : ""}</p>
    <p><a href="tel:${esc((r.data.Phone || "").replace(/[^\d+]/g, ""))}">${esc(r.data.Phone)}</a> · ${esc(r.ref)}${r.sample ? " · sample" : ""}</p></div>
  <p class="a-status">${esc(r.status)}</p>
  <p class="a-do">${r.status === "Requested" ? `<button type="button" class="btn" data-set="Confirmed" data-ref="${esc(r.ref)}">Confirm</button>` : ""}
    ${r.status === "Confirmed" && r.data.Date <= today ? `<button type="button" class="btn" data-set="Seen" data-ref="${esc(r.ref)}">Mark seen</button>` : ""}
    ${r.status === "Requested" || r.status === "Confirmed" ? `<button type="button" class="btn ghost" data-set="Cancelled" data-ref="${esc(r.ref)}">Cancel</button>` : ""}
    ${r.status === "Cancelled" && r.data.Date >= today ? `<button type="button" class="btn ghost" data-set="Requested" data-ref="${esc(r.ref)}">Restore</button>` : ""}
    ${r.status === "Confirmed" || r.status === "Cancelled" ? `<a class="btn ghost" href="${esc(waPatient(r))}" target="_blank" rel="noopener">Tell patient</a>` : ""}</p></li>`;

function draw() {
  const all = list(), active = all.filter(r => r.status !== "Cancelled");
  const counts = [["Today", active.filter(r => r.data.Date === today).length], ["Coming days", active.filter(r => r.data.Date > today).length], ["To confirm", all.filter(r => r.status === "Requested" && r.data.Date >= today).length]];
  $("#counts").innerHTML = counts.map(([t, n]) => `<div><b>${n}</b><span>${t}</span></div>`).join("");
  $("#alert").textContent = notice;
  $("#alert").hidden = !notice;
  document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === tab));
  const shown = all.filter(r => (tab === "today" ? r.data.Date === today : r.data.Date > today) && (!doc || r.data.Doctor === doc)).sort(order);
  const days = [...new Set(shown.map(r => r.data.Date))];
  $("#appts").innerHTML = days.length ? days.map(d => `<h2>${d === today ? "Today, " : ""}${nice(d)}</h2><ul>${shown.filter(r => r.data.Date === d).map(row).join("")}</ul>`).join("")
    : `<p class="empty">No ${tab === "today" ? "appointments today" : "coming appointments"}${doc ? ` for ${esc(doc)}` : ""}.</p>`;
}

/* Keep the schedule and the record table in step. */
const refresh = () => dispatchEvent(new Event("storage"));
function setStatus(ref, status) {
  const r = list().find(x => x.ref === ref);
  if (!r) return false;
  if (status !== "Cancelled" && r.status === "Cancelled" && clash(r)) {
    notice = `${r.data.Time} on ${nice(r.data.Date)} has since been booked by someone else, so ${r.ref} cannot be restored.`;
    return false;
  }
  notice = "";
  Kit.update(ref, { status });
  return true;
}

$("#doc-filter").innerHTML = `<option value="">All doctors</option>${DOCTORS.map(d => `<option>${esc(d.name)}</option>`).join("")}`;
$("#doc-filter").onchange = e => { doc = e.target.value; draw(); };
$("#schedule").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.tab) { tab = b.dataset.tab; draw(); }
  if (b.dataset.set) { setStatus(b.dataset.ref, b.dataset.set); refresh(); $("#alert").hidden || $("#alert").focus(); }
});
/* The kit table has its own status menu: stop a cancelled booking from doubling up a slot. */
addEventListener("change", e => {
  const s = e.target.closest("#records select[data-ref]");
  if (!s) return;
  e.stopPropagation();
  setStatus(s.dataset.ref, s.value);
  refresh();
}, true);

Kit.owner($("#records"), { title: "All records" });
addEventListener("storage", draw);
draw();
})();
