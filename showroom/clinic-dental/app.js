/* Header, footer, shared pieces and every page except booking (book.js). */
(() => {
const { CLINIC: C, GROUPS, TREATMENTS, DENTISTS, GUIDE, FAQ, nice, iso, addDays, treatment, dentistsFor, nextFree, emi } = PD;
const { esc, inr } = Kit;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const params = () => new URLSearchParams(location.search);
const setParams = o => { const p = new URLSearchParams(Object.entries(o).filter(([, v]) => v !== "" && v != null)).toString(); history.replaceState(null, "", p ? `?${p}` : location.pathname); };
const when = d => d === iso(new Date()) ? "today" : d === iso(addDays(new Date(), 1)) ? "tomorrow" : nice(d);
const img = (name, alt, w, h, attrs = "") => `<img src="../_clinic/img/${name}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" ${attrs}>`;

const ICONS = {
  tooth: "", root: '<path d="M10 9v5M14 9v5"/>', fill: '<circle cx="12" cy="9" r="2.2"/>', crown: '<path d="M7.5 7.5 10 9l2-3 2 3 2.5-1.5"/>',
  pull: '<path d="M12 6v7M9.5 8.5 12 6l2.5 2.5"/>', search: '<circle cx="11.5" cy="9" r="2.5"/><path d="m13.4 10.9 2 2"/>', shine: '<path d="M12 6v6M9 9h6"/>',
  gum: '<path d="M5 12c2 1.6 4-.6 7 0s5 1.6 7 0"/>', implant: '<path d="M10 9h4M10.5 11.5h3M11 14h2M12 7v9"/>', bridge: '<path d="M7 9h10M9.5 7v4M14.5 7v4"/>',
  braces: '<path d="M5.5 9.5h13"/><path d="M10.5 8h3v3h-3z"/>', tray: '<path d="M7.5 8.5c2 3 7 3 9 0"/>', kid: '<path d="M9.5 8h.01M14.5 8h.01M9.5 11c1.5 1.3 3.5 1.3 5 0"/>'
};
const icon = k => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.6 3C5 3 3.5 5 3.7 7.9c.2 2.500 1.400 3.700 1.800 6.200.5 3.300 1 6.900 2.700 6.900 1.900 0 1.400-5 3.800-5s1.900 5 3.8 5c1.700 0 2.200-3.600 2.700-6.900.4-2.500 1.600-3.700 1.800-6.200C20.500 5 19 3 16.400 3c-1.700 0-2.700 1-4.4 1S9.300 3 7.600 3Z"/>${ICONS[k] || ""}</svg>`;
const card = t => `<li><a class="tcard" href="treatment.html?id=${t.id}">${icon(t.icon)}<h3>${esc(t.name)}</h3><p>${esc(t.short)}</p><span class="fee">From <b>${inr(t.fee)}</b></span></a></li>`;
const docCard = d => { const n = nextFree(d, Kit.list("appointment")); return `<li class="doc">${img(d.photo, d.name, 320, 360, `style="object-position:${d.pos}"`)}<div><h3>${esc(d.name)}</h3><p class="quals">${esc(d.quals)}</p><p>${esc(d.focus)}</p>${n ? `<p class="next">Next free ${esc(when(n.date))}, ${n.time}</p>` : ""}<a class="btn ghost" href="book.html?doctor=${d.id}">Book<span class="vh"> with ${esc(d.name)}</span></a></div></li>`; };

/* ---------- header and footer ---------- */
const page = document.body.dataset.page;
const NAV = [["treatments", "Treatments"], ["guide", "What hurts?"], ["dentists", "Dentists"], ["emi", "Instalments"], ["opinion", "Second opinion"]];
const wa = Kit.waUrl(`Hello ${C.name}, I would like to ask about an appointment.`);
$("#top").innerHTML = `<a class="skip" href="#main">Skip to content</a><div class="wrap bar">
  <a class="logo" href="index.html"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="14" fill="currentColor"/><path d="M10 17c2 8 6 11 10 11s8-3 10-11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg><span>Punchiri<small>Dental clinic</small></span></a>
  <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">${NAV.map(([p, t]) => `<a href="${p}.html"${p === page || (page === "treatment" && p === "treatments") ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  <a class="btn big head-book" href="book.html">Book appointment</a></div>`;
$(".menu").onclick = e => { const open = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", open); };
addEventListener("keydown", e => { if (e.key === "Escape" && $("#nav.open")) { $(".menu").click(); $(".menu").focus(); } });
$("#foot").innerHTML = `<div class="wrap cols">
  <div><h2>${C.name}</h2><p>${C.area}</p><p>Phone <a href="tel:${C.phone}">${C.phoneShown}</a></p><p><a href="${esc(wa)}" target="_blank" rel="noopener">Message on WhatsApp</a></p></div>
  <div><h2>Hours</h2><p>${C.hours}</p><p>For facial swelling with fever, or trouble breathing or swallowing, go to a hospital or call 108.</p></div>
  <div><h2>Pages</h2><ul><li><a href="book.html">Book appointment</a></li>${NAV.map(([p, t]) => `<li><a href="${p}.html">${t}</a></li>`).join("")}<li><a href="owner.html">Clinic desk (demo)</a></li></ul></div></div>
  <p class="wrap sample">Demo website. The clinic, dentists, qualifications, fees, prices and timings are samples. Photos are stock pictures of models, not real dentists or patients.</p>`;
if (page !== "book" && page !== "owner") document.body.insertAdjacentHTML("beforeend", `<div class="dock"><a class="btn" href="book.html">Book appointment</a><a class="btn ghost" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a></div>`);

/* ---------- forms saved through Kit ---------- */
const RULES = {
  Name: v => v.trim().length >= 2 ? "" : "Enter your name.",
  Patient: v => v.trim().length >= 2 ? "" : "Enter the patient's name.",
  Phone: v => /^(?:\+?91[\s-]?|0)?\d{5}[\s-]?\d{5}$/.test(v.trim()) ? "" : "Enter a 10 digit phone number.",
  Age: v => /^\d{1,3}$/.test(v.trim()) && +v <= 120 ? "" : "Enter the age in years, 0 to 120.",
  "Advised treatment": v => v ? "" : "Choose the treatment you were advised.",
  "What you were told": v => v.trim().length >= 10 ? "" : "Write a line or two about what you were told.",
  consent: (v, el) => el.checked ? "" : "Tick this so the clinic can contact you."
};
function check(el) {
  const msg = RULES[el.name]?.(el.value, el) || "", out = document.getElementById(`${el.id}-err`);
  el.setAttribute("aria-invalid", Boolean(msg));
  if (out) out.textContent = msg;
  return !msg;
}
/* true when every field passes; focuses the first bad one. */
function valid(form) {
  const bad = [...form.elements].filter(el => RULES[el.name] && !check(el));
  bad[0]?.focus();
  return !bad.length;
}
document.addEventListener("input", e => { if (e.target.getAttribute?.("aria-invalid") === "true") check(e.target); });
const values = form => Object.fromEntries([...form.elements].filter(el => el.name && el.name !== "consent" && el.type !== "submit" && (el.type !== "radio" || el.checked) && el.value.trim()).map(el => [el.name, el.value.trim()]));
function done(form, record, title, text) {
  const box = Kit.confirm(form, record, { title, text, again: "Send another" });
  box.tabIndex = -1; box.focus({ preventScroll: true });
}
window.UI = { $, $$, esc, inr, img, icon, when, params, setParams, valid, values };

/* ---------- pages ---------- */
const pages = {
  home() {
    $("#cards").innerHTML = ["checkup", "rct", "cleaning", "filling", "braces", "aligners", "implant", "kids"].map(id => card(treatment(id))).join("");
    $("#hurts").innerHTML = GUIDE.map(g => `<li><a href="guide.html?w=${g.id}">${esc(g.name)}</a></li>`).join("");
    $("#docs").innerHTML = DENTISTS.map(docCard).join("");
    $("#faq").innerHTML = FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
    const soon = DENTISTS.filter(d => d.does.includes("checkup")).map(d => ({ d, n: nextFree(d, Kit.list("appointment")) })).filter(x => x.n)
      .sort((a, b) => a.n.date.localeCompare(b.n.date) || a.n.min - b.n.min)[0];
    if (soon) {
      const a = $("#soon");
      a.href = `book.html?t=checkup&doctor=${soon.d.id}&date=${soon.n.date}&time=${encodeURIComponent(soon.n.time)}`;
      a.innerHTML = `<small>Earliest free check-up</small><b>${esc(when(soon.n.date))}, ${soon.n.time}</b><span>${esc(soon.d.name)}</span>`;
      a.hidden = false;
    }
  },

  treatments() {
    const q = $("#q"), chips = $("#chips");
    let group = GROUPS.some(g => g.id === params().get("g")) ? params().get("g") : "";
    q.value = params().get("q") || "";
    const draw = () => {
      const term = q.value.trim().toLowerCase();
      const list = TREATMENTS.filter(t => (!group || t.group === group) && (!term || [t.name, t.short, ...t.signs].join(" ").toLowerCase().includes(term)));
      chips.innerHTML = [{ id: "", name: "All" }, ...GROUPS].map(g => `<button type="button" data-g="${g.id}" aria-pressed="${g.id === group}">${esc(g.name)}</button>`).join("");
      $("#cards").innerHTML = list.map(card).join("");
      $("#count").textContent = `${list.length} ${list.length === 1 ? "treatment" : "treatments"}`;
      $("#empty").hidden = list.length > 0;
      setParams({ g: group, q: q.value.trim() });
    };
    chips.onclick = e => { const b = e.target.closest("button"); if (b) { group = b.dataset.g; draw(); $(`[data-g="${group}"]`, chips).focus(); } };
    q.oninput = draw;
    $("#search").onsubmit = e => e.preventDefault();
    $("#clear").onclick = () => { q.value = ""; group = ""; draw(); q.focus(); };
    draw();
  },

  treatment() {
    const t = treatment(params().get("id"));
    const root = $("#detail");
    if (!t) { root.innerHTML = `<div class="wrap empty"><h1>Treatment not found</h1><p>The link may be old.</p><a class="btn" href="treatments.html">See all treatments</a></div>`; return; }
    document.title = `${t.name} | ${C.name}`;
    const list = items => items.map(x => `<li>${esc(x)}</li>`).join("");
    const related = TREATMENTS.filter(x => x.group === t.group && x.id !== t.id);
    root.innerHTML = `<div class="band"><div class="wrap split">
      <div><p class="crumb"><a href="treatments.html">Treatments</a> / ${esc(GROUPS.find(g => g.id === t.group).name)}</p><h1>${esc(t.name)}</h1><p class="lead">${esc(t.short)}</p>
      <dl class="facts"><div><dt>Starting fee</dt><dd>${inr(t.fee)}</dd></div><div><dt>Visits</dt><dd>${esc(t.visits)}</dd></div></dl>
      <p class="row"><a class="btn big" href="book.html?t=${t.id}">Book appointment</a>${t.fee >= 10000 ? `<a class="btn ghost" href="emi.html?cost=${t.fee}">See instalments</a>` : ""}</p></div>
      ${img(t.photo, "Dental care at a clinic", 640, 480, 'class="shot"')}</div></div>
      <div class="wrap detail"><section><h2>You may need it if</h2><ul class="ticks">${list(t.signs)}</ul></section>
      <section><h2>What happens</h2><ol class="steps">${list(t.steps)}</ol></section>
      <section><h2>Afterwards</h2><p>${esc(t.after)}</p><h2>What changes the price</h2><p>${esc(t.price)}</p><p>The dentist gives you the estimate before starting. Already have one from elsewhere? <a href="opinion.html?t=${t.id}">Ask for a second opinion</a>.</p></section></div>
      <section class="wrap"><h2>Dentists for this</h2><ul class="docs">${dentistsFor(t.id).map(docCard).join("")}</ul></section>
      ${related.length ? `<section class="wrap"><h2>Related treatments</h2><ul class="cards">${related.map(card).join("")}</ul></section>` : ""}`;
    $$(".docs a.btn", root).forEach(a => a.href += `&t=${t.id}`);
  },

  guide() {
    const root = $("#finder");
    const draw = focus => {
      const p = params(), g = GUIDE.find(x => x.id === p.get("w")), a = g?.a.find(x => x.id === p.get("a"));
      let out = `<h2 class="step">1. What is the trouble?</h2><div class="opts">${GUIDE.map(x => `<button type="button" data-w="${x.id}" aria-pressed="${x === g}">${esc(x.name)}</button>`).join("")}</div>`;
      if (g) out += `<h2 class="step">2. ${esc(g.q)}</h2><div class="opts list">${g.a.map(x => `<button type="button" data-a="${x.id}" aria-pressed="${x === a}">${esc(x.t)}</button>`).join("")}</div>`;
      if (a) {
        const t = treatment(a.to), also = a.also && treatment(a.also);
        out += `<div class="result" id="result" tabindex="-1">${a.urgent ? `<p class="urgent">${g.id === "swell" && a.id === "yes" ? "Urgent: go to a hospital now or call 108." : `This should be seen soon. Call us on <a href="tel:${C.phone}">${C.phoneShown}</a>.`}</p>` : ""}
          <p class="crumb">This usually points to</p><h2>${esc(t.name)}</h2><p>${esc(a.why)}</p><p class="fee">From <b>${inr(t.fee)}</b>, ${esc(t.visits)}</p>
          <p class="row"><a class="btn big" href="book.html?t=${t.id}&why=${encodeURIComponent(`${g.name}: ${a.t}`)}">Book appointment</a><a class="btn ghost" href="treatment.html?id=${t.id}">About this treatment</a></p>
          ${also ? `<p>It may also be <a href="treatment.html?id=${also.id}">${esc(also.name.toLowerCase())}</a>.</p>` : ""}
          <p class="note">This is a guide, not a diagnosis. Only an examination can say what a tooth needs.</p></div>`;
      }
      root.innerHTML = out;
      if (focus) $(focus, root)?.focus();
    };
    root.onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.w) { setParams({ w: b.dataset.w }); draw(`[data-w="${b.dataset.w}"]`); }
      else { const w = params().get("w"); setParams({ w, a: b.dataset.a }); draw("#result"); $("#result").scrollIntoView({ block: "nearest" }); }
    };
    draw();
  },

  dentists() {
    const sel = $("#for");
    sel.innerHTML = `<option value="">Any treatment</option>${TREATMENTS.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join("")}`;
    sel.value = treatment(params().get("t")) ? params().get("t") : "";
    const draw = () => {
      $("#docs").innerHTML = (sel.value ? dentistsFor(sel.value) : DENTISTS).map(d => docCard(d).replace("</p><p>", `</p><p>${esc(d.about)}</p><p>`)).join("");
      if (sel.value) $$("#docs a.btn").forEach(a => a.href += `&t=${sel.value}`);
      setParams({ t: sel.value });
    };
    sel.onchange = draw;
    draw();
  },

  emi() {
    const RATE = 14, f = $("#calc"), cost = $("#cost"), down = $("#down"), months = $("#months"), pick = $("#pick"), ask = $("#ask");
    const costly = TREATMENTS.filter(t => t.fee >= 4000);
    pick.innerHTML = `<option value="">My own amount</option>${costly.map(t => `<option value="${t.id}">${esc(t.name)}, from ${inr(t.fee)}</option>`).join("")}`;
    const p = params();
    const num = (v, d) => v !== null && v !== "" && Number.isFinite(+v) ? Math.round(+v) : d;
    cost.value = Math.min(500000, Math.max(3000, num(p.get("cost"), 30000)));
    down.value = Math.max(0, num(p.get("down"), 5000));
    months.value = ["3", "6", "9", "12", "18"].includes(p.get("m")) ? p.get("m") : "6";
    pick.value = costly.find(t => t.fee === +cost.value)?.id || "";
    let current = null;
    const draw = () => {
      const c = +cost.value, d = +down.value || 0;
      const err = !(c >= 3000 && c <= 500000) ? "Enter a cost between ₹3,000 and ₹5,00,000." : d < 0 || d >= c ? "The first payment must be less than the cost." : "";
      $("#calc-err").textContent = err;
      $("#result").classList.toggle("off", Boolean(err));
      $("#send").disabled = Boolean(err);
      if (err) { current = null; $("#monthly").textContent = "–"; $("#lines").innerHTML = ""; return; }
      const r = emi(c - d, +months.value, RATE);
      current = { "Treatment cost": inr(c), "Paid at start": inr(d), Months: months.value, "Sample monthly amount": inr(r.monthly) };
      $("#monthly").textContent = inr(r.monthly);
      $("#lines").innerHTML = [["Amount on instalments", inr(c - d)], ["Sample interest, 14% a year", inr(r.total - (c - d))], ["Total you pay", inr(d + r.total)]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
      setParams({ cost: c, down: d, m: months.value });
    };
    pick.onchange = () => { if (pick.value) cost.value = treatment(pick.value).fee; draw(); };
    cost.oninput = () => { pick.value = costly.find(t => t.fee === +cost.value)?.id || ""; draw(); };
    down.oninput = months.onchange = draw;
    f.onsubmit = e => e.preventDefault();
    ask.onsubmit = e => {
      e.preventDefault();
      if (!current || !valid(ask)) return;
      done(ask, Kit.save("instalment", { ...values(ask), ...current }), "Request sent", "The desk will call to explain whether instalments are available and on what terms.");
    };
    draw();
  },

  opinion() {
    const f = $("#second"), sel = $("#advised");
    sel.innerHTML = `<option value="">Choose one</option>${TREATMENTS.filter(t => t.id !== "checkup").map(t => `<option>${esc(t.name)}</option>`).join("")}<option>Something else</option>`;
    const t = treatment(params().get("t"));
    if (t && t.id !== "checkup") sel.value = t.name;
    f.onsubmit = e => {
      e.preventDefault();
      if (!valid(f)) return;
      done(f, Kit.save("opinion", values(f)), "Second opinion requested", "We will call to fix a time. Bring your X-rays and the written plan or estimate you were given.");
    };
  },

  owner() {
    Kit.owner($("#owner"), { title: "Clinic desk", summary: list => `<div><b>${list.filter(r => r.kind === "appointment" && r.data.Date === iso(new Date()) && r.status !== "Cancelled").length}</b><span>Visits today</span></div>` });
  }
};
pages[page]?.();
})();
