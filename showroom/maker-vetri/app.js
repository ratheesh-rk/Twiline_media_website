Kit.init({ id: "maker-vetri", name: "Vetri Flow Pumps", statuses: ["New", "Replied", "Quoted", "Closed"] });
Kit.seed(SAMPLES);
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = Kit.esc, page = document.body.dataset.page, params = new URLSearchParams(location.search);
const byId = id => MODELS.find(m => m.id === id);
const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : NaN; };
const m3h = q => (q * 0.06).toFixed(1);
const maxHead = m => m.curve[0][1], maxFlow = m => m.curve[m.curve.length - 1][0];
let fallback = {};
const get = k => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : fallback[k] || []; } catch { return fallback[k] || []; } };
const set = (k, v) => { fallback[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const quote = () => get("vf_quote").filter(i => byId(i.id));
const compare = () => get("vf_compare").filter(byId);

/* Header, footer and phone bar */
const nav = [["range", "Range"], ["selector", "Pump selector"], ["compare", "Compare"], ["dealers", "Dealers"], ["support", "Support"]];
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
<div class="strip"><div class="wrap"><span>Coimbatore, India. Supply within India and for export.</span><span><a href="tel:+910000000000">00000 00000</a> <a href="mailto:sales@vetriflow.example">sales@vetriflow.example</a></span></div></div>
<header class="top"><div class="wrap"><a class="logo" href="index.html"><b>VETRI</b><span>Flow Pumps</span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${nav.map(([p, t]) => `<a href="${p}.html"${p === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="qlink" href="quote.html"${page === "quote" ? ' aria-current="page"' : ""}>Quote list <b id="qcount">0</b></a></nav></div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><div class="wrap"><div><b>Vetri Flow Pumps</b><p>Industrial Estate area, Coimbatore</p><p><a href="tel:+910000000000">00000 00000</a><br><a href="mailto:sales@vetriflow.example">sales@vetriflow.example</a></p></div>
<div>${nav.map(([p, t]) => `<a href="${p}.html">${t}</a>`).join("")}<a href="quote.html">Quote list</a></div>
<p class="demo">Demo website. Vetri Flow Pumps is a made-up business; models, figures and dealers are samples and the photographs are representative stock photos. <a href="owner.html">Owner view</a></p></div></footer>
<div class="dock"><a href="tel:+910000000000">Call</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="quote.html">Quote list <b id="qcount2">0</b></a></div>
<div class="toast" role="status" aria-live="polite"></div>`);
const menu = $(".menu");
menu.onclick = () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", open); $("#nav").classList.toggle("open", open); };
$$("[data-conveyor]").forEach(a => a.href = CONVEYOR_DESIGNER);
const counts = () => { const n = quote().reduce((s, i) => s + i.qty, 0); $("#qcount").textContent = n; $("#qcount2").textContent = n; };
counts();
let timer;
const toast = html => { const t = $(".toast"); t.innerHTML = html; t.classList.add("on"); clearTimeout(timer); timer = setTimeout(() => t.classList.remove("on"), 4000); };

function addQuote(id, qty = 1) {
  const list = quote(), hit = list.find(i => i.id === id);
  if (hit) hit.qty = Math.min(999, hit.qty + qty); else list.push({ id, qty });
  set("vf_quote", list); counts(); toast(`${esc(byId(id).name)} added. <a href="quote.html">Open quote list</a>`);
}
function toggleCompare(id, on) {
  let list = compare().filter(x => x !== id);
  if (on) {
    if (list.length >= 3) { toast("You can compare three models at a time. Remove one first."); return false; }
    list.push(id);
  }
  set("vf_compare", list); tray(); return true;
}
function tray() {
  const el = $("#tray"); if (!el) return;
  const list = compare(); el.hidden = !list.length;
  el.innerHTML = `<span><b>${list.length} of 3</b> to compare: ${list.map(id => esc(byId(id).name)).join(", ")}</span><a class="btn" href="compare.html">Compare</a>`;
}
document.addEventListener("click", e => { const a = e.target.closest("[data-add]"); if (a) addQuote(a.dataset.add); });
document.addEventListener("change", e => { const c = e.target.closest("[data-cmp]"); if (c && !toggleCompare(c.dataset.cmp, c.checked)) c.checked = false; });
const cmpBox = m => `<label class="check"><input type="checkbox" data-cmp="${m.id}"${compare().includes(m.id) ? " checked" : ""}> Compare</label>`;

/* Curve chart drawn from the sample points */
const INK = ["#0b4f8a", "#c2500a", "#1d7a4c"], DASH = ["", "9 5", "2 4"];
const niceStep = max => { const raw = max / 5, p = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 2.5, 5, 10].find(k => k * p >= raw) * p; };
function chart(models, duty) {
  const W = 480, H = 340, L = 46, R = 14, T = 14, B = 46;
  const qTop = Math.max(...models.map(maxFlow), duty ? duty.q : 0), hTop = Math.max(...models.map(maxHead), duty ? duty.h : 0) * 1.05;
  const qs = niceStep(qTop), hs = niceStep(hTop), qm = Math.ceil(qTop / qs) * qs, hm = Math.ceil(hTop / hs) * hs;
  const x = q => +(L + q / qm * (W - L - R)).toFixed(1), y = h => +(H - B - h / hm * (H - T - B)).toFixed(1);
  let g = "";
  for (let q = 0; q <= qm + 1e-6; q += qs) g += `<line class="grid" x1="${x(q)}" x2="${x(q)}" y1="${T}" y2="${H - B}"/><text x="${x(q)}" y="${H - B + 17}" text-anchor="middle">${+q.toFixed(1)}</text>`;
  for (let h = 0; h <= hm + 1e-6; h += hs) g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(h)}" y2="${y(h)}"/><text x="${L - 7}" y="${y(h) + 4}" text-anchor="end">${+h.toFixed(1)}</text>`;
  models.forEach((m, i) => {
    g += `<polyline fill="none" stroke="${INK[i]}" stroke-width="3" stroke-dasharray="${DASH[i]}" points="${m.curve.map(([q, h]) => `${x(q)},${y(h)}`).join(" ")}"/>`;
    g += m.curve.map(([q, h]) => `<circle cx="${x(q)}" cy="${y(h)}" r="3.5" fill="${INK[i]}"><title>${esc(m.name)}: ${q} lpm, ${h} m</title></circle>`).join("");
  });
  if (duty) g += `<g class="duty"><line x1="${L}" x2="${x(duty.q)}" y1="${y(duty.h)}" y2="${y(duty.h)}"/><line x1="${x(duty.q)}" x2="${x(duty.q)}" y1="${y(duty.h)}" y2="${H - B}"/><circle cx="${x(duty.q)}" cy="${y(duty.h)}" r="7"/></g>`;
  const label = models.map(m => `${m.name}: ${m.curve.map(([q, h]) => `${h} m at ${q} lpm`).join(", ")}`).join(". ");
  return `<figure class="curve"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Head against flow. ${esc(label)}">${g}<text class="axis" x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle">Flow, litres per minute</text><text class="axis" transform="translate(12 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle">Total head, m</text></svg>
  <figcaption>${models.map((m, i) => `<span><i style="border-top:3px ${["solid", "dashed", "dotted"][i]} ${INK[i]}"></i>${esc(m.name)}</span>`).join("")}${duty ? "<span><i class='dot'></i>Your duty point</span>" : ""}<span>Sample curve, for illustration.</span></figcaption></figure>`;
}

const pages = {
  home() {
    $("#duty").addEventListener("submit", e => {
      e.preventDefault(); const f = e.target;
      location.href = `selector.html?h=${encodeURIComponent(f.h.value)}&q=${encodeURIComponent(f.q.value)}`;
    });
  },
  range() {
    const f = $("#filters");
    if (APPS[params.get("app")]) f.app.value = params.get("app");
    const draw = () => {
      const term = f.term.value.trim().toLowerCase();
      let list = MODELS.filter(m => (!f.app.value || m.app === f.app.value) && (!f.phase.value || m.phase === f.phase.value) && (!f.power.value || m.hp <= +f.power.value) && (!term || `${m.name} ${m.type} ${m.use}`.toLowerCase().includes(term)));
      const sort = f.sort.value;
      list = [...list].sort((a, b) => sort === "head" ? maxHead(b) - maxHead(a) : sort === "flow" ? maxFlow(b) - maxFlow(a) : a.hp - b.hp);
      $("#count").textContent = `${list.length} of ${MODELS.length} sample models`;
      $("#list").innerHTML = list.length ? list.map(m => `<li class="row"><a class="thumb" href="product.html?id=${m.id}" tabindex="-1" aria-hidden="true"><img src="images/${m.img}.jpg" alt="" loading="lazy"></a>
        <div class="who"><h2><a href="product.html?id=${m.id}">${esc(m.name)}</a></h2><p>${esc(APPS[m.app])} · ${esc(m.type)}</p></div>
        <dl class="figs"><div><dt>Power</dt><dd>${m.hp} HP</dd></div><div><dt>Max head</dt><dd>${maxHead(m)} m</dd></div><div><dt>Max flow</dt><dd>${maxFlow(m)} lpm</dd></div><div><dt>Phase</dt><dd>${m.phase}</dd></div></dl>
        <div class="acts">${cmpBox(m)}<button type="button" class="btn ghost" data-add="${m.id}">Add to quote</button></div></li>`).join("") : `<li class="empty">No sample model matches these filters.</li>`;
    };
    f.addEventListener("input", draw);
    f.addEventListener("submit", e => e.preventDefault());
    f.addEventListener("reset", () => setTimeout(draw));
    draw(); tray();
  },
  product() {
    const m = byId(params.get("id")), main = $("#sheet");
    if (!m) { main.innerHTML = `<div class="wrap pad"><h1>Model not found</h1><p><a class="btn" href="range.html">See the range</a></p></div>`; return; }
    document.title = `${m.name} | Vetri Flow Pumps`;
    const rows = [["Type", m.type], ["Motor", `${m.kw} kW / ${m.hp} HP`], ["Supply", m.phase === "Single" ? "Single phase, 230 V, 50 Hz" : "Three phase, 415 V, 50 Hz"], ["Suction × delivery", `${m.inlet} × ${m.outlet} mm`], ["Shut-off head", `${maxHead(m)} m`], ["Maximum flow", `${maxFlow(m)} lpm (${m3h(maxFlow(m))} m³/h)`], ["Impeller", m.app === "industry" ? "Bronze or stainless steel (sample)" : "Cast iron or bronze (sample)"], ["Casing", "Cast iron (sample)"], ["Sealing", "Mechanical seal (sample)"]];
    main.innerHTML = `<div class="wrap pad">
      <p class="crumb"><a href="range.html">Range</a> / <a href="range.html?app=${m.app}">${APPS[m.app]}</a></p>
      <div class="sheethead"><div><p class="printonly">Vetri Flow Pumps, Coimbatore. 00000 00000, sales@vetriflow.example. Sample data sheet.</p><h1>${esc(m.name)}</h1><p class="lead">${esc(m.use)}</p></div>
        <div class="acts noprint"><label>Quantity <input id="qty" type="number" min="1" max="999" value="1"></label><button type="button" class="btn" id="addq">Add to quote</button><button type="button" class="btn ghost" id="print">Print data sheet</button>${cmpBox(m)}</div></div>
      <div class="two"><figure class="photo"><img src="images/${m.img}.jpg" alt="Pump installation of the same family as ${esc(m.name)}" width="1000" height="750"><figcaption>Representative photograph, not this exact model.</figcaption></figure>
        <div><h2>Specification</h2><table class="spec"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table></div></div>
      <div class="two"><div><h2>Performance curve</h2><div id="plot"></div>
        <form class="duty noprint" id="check" novalidate><label>Your head (m)<input name="h" type="number" min="1" step="any" inputmode="decimal" required></label><label>Your flow (lpm)<input name="q" type="number" min="1" step="any" inputmode="decimal" required></label><button class="btn ghost">Check my duty</button></form><p id="verdict" role="status"></p></div>
        <div><h2>Curve points</h2><table class="spec nums"><thead><tr><th scope="col">Flow lpm</th><th scope="col">Flow m³/h</th><th scope="col">Head m</th></tr></thead><tbody>${m.curve.map(([q, h]) => `<tr><td>${q}</td><td>${m3h(q)}</td><td>${h}</td></tr>`).join("")}</tbody></table>
        <p class="small">All figures are samples. Replace with tested values before use.</p></div></div></div>`;
    let duty = null;
    const f = $("#check"), draw = () => $("#plot").innerHTML = chart([m], duty);
    const check = () => {
      const h = num(f.h.value), q = num(f.q.value), v = $("#verdict");
      if (!(h > 0 && q > 0)) { v.textContent = "Enter both head and flow, above zero."; v.className = "bad"; return; }
      duty = { h, q }; draw();
      const at = headAt(m.curve, q), ok = at !== null && at >= h;
      v.className = ok ? "good" : "bad";
      v.innerHTML = ok ? `Suitable: gives about ${at.toFixed(1)} m at ${q} lpm.` : `Not suitable: ${at === null ? `this pump does not reach ${q} lpm` : `only about ${at.toFixed(1)} m at ${q} lpm`}. <a href="selector.html?h=${h}&q=${q}">Find a model for this duty</a>`;
    };
    f.onsubmit = e => { e.preventDefault(); check(); };
    draw();
    if (params.get("h") && params.get("q")) { f.h.value = params.get("h"); f.q.value = params.get("q"); check(); }
    $("#addq").onclick = () => addQuote(m.id, Math.max(1, Math.min(999, Math.round(num($("#qty").value)) || 1)));
    $("#print").onclick = () => print();
  },
  selector() {
    const f = $("#sel"), out = $("#results");
    const run = () => {
      const unit = f.unit.value, h = num(f.h.value), qIn = num(f.q.value), q = unit === "m3h" ? qIn / 0.06 : qIn;
      if (!(h > 0 && qIn > 0)) { out.innerHTML = `<p class="bad" role="alert">Enter the head and the flow, both above zero.</p>`; return; }
      const hits = selectPumps(MODELS, h, q, f.phase.value), top = hits.slice(0, 3);
      const asked = `${h} m at ${Math.round(q)} lpm (${m3h(q)} m³/h)`;
      if (!hits.length) { out.innerHTML = `<h2>No sample model reaches ${asked}</h2><p>Try two pumps in parallel for more flow, or send us the duty and we will suggest one.</p><p><a class="btn" href="quote.html?duty=${encodeURIComponent(asked)}">Send this duty</a></p>`; return; }
      out.innerHTML = `<h2>${hits.length} model${hits.length > 1 ? "s" : ""} for ${asked}</h2>${chart(top.map(r => r.m), { h, q })}
        <div class="scroll"><table class="spec hits"><thead><tr><th scope="col">Model</th><th scope="col">Head at your flow</th><th scope="col">Power</th><th scope="col">Fit</th><th scope="col"><span class="sr">Actions</span></th></tr></thead><tbody>${hits.map((r, i) => `<tr><th scope="row"><a href="product.html?id=${r.m.id}&h=${h}&q=${Math.round(q)}">${esc(r.m.name)}</a></th><td>${r.at.toFixed(1)} m</td><td>${r.m.hp} HP, ${r.m.phase.toLowerCase()} phase</td><td>${i === 0 ? "<b>Closest fit</b>" : r.margin > 0.5 ? "Larger than needed" : `${Math.round(r.margin * 100)}% spare head`}</td><td><button type="button" class="btn ghost" data-add="${r.m.id}">Add to quote</button>${cmpBox(r.m)}</td></tr>`).join("")}</tbody></table></div>
        <p class="small">Chosen from sample curves on head and flow only. Suction lift, liquid and duty hours also matter; confirm before ordering.</p>`;
      tray();
    };
    f.onsubmit = e => { e.preventDefault(); run(); };
    $("#est").onsubmit = e => {
      e.preventDefault(); const g = e.target, [a, b, c] = [num(g.lift.value), num(g.rise.value), num(g.run.value)];
      if (![a, b, c].every(v => v >= 0)) { $("#estout").textContent = "Fill all three with zero or more."; return; }
      f.h.value = estimateHead(a, b, c); $("#estout").textContent = `About ${f.h.value} m. Entered in the head box above.`; if (f.q.value) run();
    };
    if (params.get("h") && params.get("q")) { f.h.value = params.get("h"); f.q.value = params.get("q"); run(); }
    tray();
  },
  compare() {
    const draw = () => {
      const list = compare().map(byId), out = $("#cmp");
      const rest = MODELS.filter(m => !list.includes(m));
      $("#adder").innerHTML = `<option value="">Choose a model</option>${rest.map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}`;
      $("#adder").disabled = list.length >= 3;
      if (!list.length) { out.innerHTML = `<p class="empty">Nothing to compare yet. Choose a model above or tick Compare in the <a href="range.html">range</a>.</p>`; return; }
      const rows = [["Application", m => APPS[m.app]], ["Type", m => m.type], ["Power", m => `${m.kw} kW / ${m.hp} HP`], ["Phase", m => m.phase], ["Suction × delivery", m => `${m.inlet} × ${m.outlet} mm`], ["Shut-off head", m => `${maxHead(m)} m`], ["Maximum flow", m => `${maxFlow(m)} lpm`]];
      out.innerHTML = `<div class="scroll"><table class="spec cmp"><thead><tr><td></td>${list.map(m => `<th scope="col"><a href="product.html?id=${m.id}">${esc(m.name)}</a><img src="images/${m.img}.jpg" alt="" loading="lazy"><button type="button" class="link" data-drop="${m.id}">Remove</button><button type="button" class="btn ghost" data-add="${m.id}">Add to quote</button></th>`).join("")}</tr></thead><tbody>${rows.map(([k, fn]) => `<tr><th scope="row">${k}</th>${list.map(m => `<td>${esc(fn(m))}</td>`).join("")}</tr>`).join("")}</tbody></table></div><h2>Curves together</h2>${chart(list)}`;
    };
    $("#adder").onchange = e => { if (e.target.value) { toggleCompare(e.target.value, true); draw(); } };
    $("#cmp").addEventListener("click", e => { const d = e.target.closest("[data-drop]"); if (d) { toggleCompare(d.dataset.drop, false); draw(); } });
    draw();
  },
  quote() {
    const f = $("#qform"), box = $("#items");
    const draw = () => {
      const list = quote();
      box.innerHTML = list.length ? `<ul class="qitems">${list.map(i => { const m = byId(i.id); return `<li><a href="product.html?id=${m.id}">${esc(m.name)}</a><span>${m.hp} HP, up to ${maxHead(m)} m</span><label>Qty <input type="number" min="1" max="999" value="${i.qty}" data-qty="${m.id}" aria-label="Quantity of ${esc(m.name)}"></label><button type="button" class="link noprint" data-rm="${m.id}">Remove</button></li>`; }).join("")}</ul><p class="noprint"><button type="button" class="btn ghost" id="plist">Print this list</button></p>` : `<p class="empty">Your list is empty. <a href="range.html">Add models from the range</a>, or describe what you need in the message.</p>`;
      const p = $("#plist"); if (p) p.onclick = () => print();
    };
    box.addEventListener("change", e => { const i = e.target.closest("[data-qty]"); if (!i) return; const v = Math.max(1, Math.min(999, Math.round(num(i.value)) || 1)); set("vf_quote", quote().map(x => x.id === i.dataset.qty ? { ...x, qty: v } : x)); counts(); draw(); });
    box.addEventListener("click", e => { const r = e.target.closest("[data-rm]"); if (r) { set("vf_quote", quote().filter(x => x.id !== r.dataset.rm)); counts(); draw(); } });
    if (params.get("duty")) f.message.value = `Duty needed: ${params.get("duty")}`;
    f.onsubmit = e => {
      e.preventDefault();
      const list = quote(), err = $("#qerr");
      if (!list.length && !f.message.value.trim()) { err.textContent = "Add at least one model, or describe what you need in the message."; return; }
      err.textContent = "";
      const data = {};
      [...f.elements].forEach(el => { if (el.name) data[el.dataset.label] = el.value.trim(); });
      data.Items = list.map(i => `${byId(i.id).name} x ${i.qty}`).join(", ");
      const rec = Kit.save("quote request", data);
      set("vf_quote", []); counts(); draw();
      Kit.confirm(f, rec, { title: "Quote request received", text: "We reply with prices and delivery time. Send it on WhatsApp to reach us sooner.", again: "New request" });
    };
    draw();
  },
  dealers() {
    const sel = $("#state"), out = $("#dealers");
    sel.innerHTML = `<option value="">All states</option>${[...new Set(DEALERS.map(d => d.state))].map(s => `<option>${s}</option>`).join("")}`;
    const draw = () => {
      const list = DEALERS.filter(d => !sel.value || d.state === sel.value);
      $("#dcount").textContent = `${list.length} sample dealer${list.length === 1 ? "" : "s"}`;
      out.innerHTML = list.map(d => `<tr><th scope="row">${esc(d.town)}<small>${esc(d.state)}</small></th><td>${esc(d.firm)}<small>${esc(d.does)}</small></td><td><a href="tel:+910000000000">00000 00000</a></td></tr>`).join("");
    };
    sel.onchange = draw; draw();
    Kit.form($("#dform"), { kind: "dealer enquiry", title: "Enquiry received", text: "Our sales desk will call you." });
  },
  support() {
    $("#smodel").insertAdjacentHTML("beforeend", MODELS.map(m => `<option>${esc(m.name)}</option>`).join(""));
    Kit.form($("#sform"), { kind: "service request", title: "Service request received", text: "We will call to arrange a visit or send the part." });
  },
  owner() {
    Kit.owner($("#owner"), { title: "Quote requests and enquiries", summary: list => `<div><b>${list.filter(r => r.kind === "quote request").length}</b><span>Quote requests</span></div>` });
  }
};
pages[page]?.();
})();
