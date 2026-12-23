Kit.init({ id: "maker-garments", name: "Noolvari Knits", statuses: ["New", "Replied", "Quoted", "Closed"] });
Kit.seed(SAMPLES);
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = Kit.esc, page = document.body.dataset.page, params = new URLSearchParams(location.search);
const byId = id => STYLES.find(s => s.id === id);
const code = s => s.id.toUpperCase();
const usd = n => "US$ " + n.toFixed(2);
const options = (map, sel) => Object.entries(map).map(([k, v]) => `<option value="${esc(k)}"${k === sel ? " selected" : ""}>${esc(Array.isArray(v) ? v[0] : v)}</option>`).join("");
const niceDay = d => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/* Flat drawings, one per garment shape. Body parts take the fabric colour. */
const SHAPES = {
  tee: ["M72 30 L42 40 L14 78 L40 96 L54 82 L54 190 L146 190 L146 82 L160 96 L186 78 L158 40 L128 30 C122 52 78 52 72 30 Z", "M78 33 C86 48 114 48 122 33 M54 182 H146 M22 70 L47 88 M178 70 L153 88"],
  long: ["M72 30 L44 40 L26 80 L12 176 L34 181 L54 96 L54 190 L146 190 L146 96 L166 181 L188 176 L174 80 L156 40 L128 30 C122 52 78 52 72 30 Z", "M78 33 C86 48 114 48 122 33 M54 182 H146 M14 167 L36 172 M186 167 L164 172"],
  tank: ["M68 26 L82 26 C82 66 118 66 118 26 L132 26 C132 62 140 74 152 82 L148 192 L52 192 L48 82 C60 74 68 62 68 26 Z", "M52 185 H148 M78 27 C78 72 122 72 122 27"],
  polo: ["M72 30 L42 40 L16 82 L42 98 L54 84 L54 190 L146 190 L146 84 L158 98 L184 82 L158 40 L128 30 L100 36 Z", "M72 30 L80 52 L100 36 L120 52 L128 30 M93 41 V84 H107 V41 M100 52 v1 M100 68 v1 M54 182 H146 M24 72 L49 89 M176 72 L151 89"],
  sweat: ["M72 30 L42 42 L24 84 L14 172 L38 178 L54 104 L56 190 L144 190 L146 104 L162 178 L186 172 L176 84 L158 42 L128 30 C122 50 78 50 72 30 Z", "M77 33 C86 46 114 46 123 33 M56 176 H144 M16 160 L41 166 M184 160 L159 166"],
  hoodie: ["M76 46 C68 6 132 6 124 46 L158 56 L176 96 L188 180 L164 186 L146 118 L144 196 L56 196 L54 118 L36 186 L12 180 L24 96 L42 56 Z", "M76 46 C82 76 118 76 124 46 M86 48 C90 24 110 24 114 48 M92 66 V98 M108 66 V98 M74 150 H126 L136 178 H64 Z M56 184 H144 M14 168 L39 174 M186 168 L161 174"],
  jogger: ["M60 22 H140 L150 118 L140 196 H114 L100 80 L86 196 H60 L50 118 Z", "M60 34 H140 M100 34 V80 M94 34 L90 62 M106 34 L110 62 M63 40 C68 58 62 66 54 70 M137 40 C132 58 138 66 146 70 M61 182 H87 M139 182 H113"],
  shorts: ["M54 48 H146 L162 158 L112 166 L100 108 L88 166 L38 158 Z", "M54 62 H146 M100 62 V108 M94 62 L91 88 M106 62 L109 88 M40 148 L90 156 M160 148 L110 156"],
  romper: ["M70 34 L44 46 L30 76 L54 86 L60 76 L60 150 C60 164 74 168 80 190 H120 C126 168 140 164 140 150 L140 76 L146 86 L170 76 L156 46 L130 34 C120 54 80 54 70 34 Z", "M76 36 C86 50 114 50 124 36 M84 182 H116 M92 186 v1 M100 186 v1 M108 186 v1"]
};
function flat(s, colour) {
  const [body, lines] = SHAPES[s.shape], [cname, hex] = COLOURS[colour];
  const dark = ["black", "navy", "forest", "rust"].includes(colour);
  return `<svg class="flat" viewBox="0 0 200 210" role="img" aria-label="Flat drawing of ${esc(s.name)} in ${esc(cname)}"><path d="${body}" fill="${hex}" stroke="#1d2421" stroke-width="1.6" stroke-linejoin="round"/><path d="${lines}" fill="none" stroke="${dark ? "#e9e6dd" : "#1d2421"}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/></svg>`;
}

/* Quote list kept in this browser */
let memory = null;
const getQuote = () => {
  let v = memory;
  if (!v) try { v = JSON.parse(localStorage.getItem("nv_quote")); } catch {}
  return (Array.isArray(v) ? v : []).filter(l => l && byId(l.id) && byId(l.id).colours.includes(l.colour)).map(l => ({ id: l.id, colour: l.colour, sizes: l.sizes || {} }));
};
const setQuote = list => { try { localStorage.setItem("nv_quote", JSON.stringify(list)); memory = null; } catch { memory = list; } count(); };
const count = () => $$("[data-count]").forEach(e => e.textContent = getQuote().length);
function addLine(id, colour) {
  const list = getQuote();
  if (!list.some(l => l.id === id && l.colour === colour)) setQuote([...list, { id, colour, sizes: {} }]);
}

/* Header and footer */
const nav = [["range", "Styles"], ["production", "Production and lead time"], ["sample", "Samples"], ["visit", "Factory visit"]];
const link = ([p, t]) => `<a href="${p}.html"${p === page ? ' aria-current="page"' : ""}>${t}</a>`;
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a class="logo" href="index.html"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 27V9a6 6 0 0 1 12 0v14a6 6 0 0 0 12 0V5" fill="none" stroke="currentColor" stroke-width="3.5"/></svg><span><b>Noolvari Knits</b><small>Knitwear export, Tiruppur</small></span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${nav.map(link).join("")}<a class="qlink" href="quote.html"${page === "quote" ? ' aria-current="page"' : ""}>Quote list <b data-count>0</b></a></nav></div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><div class="wrap"><div><b>Noolvari Knits</b><p>Avinashi Road area, Tiruppur, Tamil Nadu, India</p><p>Monday to Saturday, 9.00 to 18.00 IST</p></div>
<div><a href="tel:+910000000000">00000 00000</a><a href="mailto:export@noolvari.example">export@noolvari.example</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a></div>
<div>${nav.map(link).join("")}<a href="quote.html">Quote list</a></div>
<p class="demo">Demo website. Noolvari Knits is a made-up business: styles, prices, minimum quantities, measurements and durations are samples, and photographs are representative stock photos. <a href="owner.html">Owner view</a></p></div></footer>`);
const menu = $(".menu");
menu.onclick = () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", open); $("#nav").classList.toggle("open", open); };
addEventListener("keydown", e => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); } });
count();

const card = (s, colour = s.colours[0]) => `<article class="card"><a href="style.html?id=${s.id}&colour=${colour}"><div class="board">${flat(s, colour)}</div><p class="code">${code(s)}</p><h3>${esc(s.name)}</h3></a>
<dl><div><dt>Fabric</dt><dd>${esc(s.fabric)}, ${s.gsm} GSM</dd></div><div><dt>MOQ per colour</dt><dd>${s.moq} pcs</dd></div><div><dt>FOB from</dt><dd>${usd(unitPrice(s.price, 3000))}</dd></div></dl>
<p class="chips" aria-label="Colours: ${esc(s.colours.map(c => COLOURS[c][0]).join(", "))}">${s.colours.map(c => `<i style="background:${COLOURS[c][1]}" title="${esc(COLOURS[c][0])}"></i>`).join("")}</p></article>`;

if (page === "home") $("#picks").innerHTML = [["nv-101", "forest"], ["nv-201", "navy"], ["nv-302", "grey"], ["nv-502", "sky"]].map(([i, c]) => card(byId(i), c)).join("");

if (page === "range") {
  const form = $("#filters"), keys = ["q", "cat", "fabric", "gsm", "moq"];
  form.cat.insertAdjacentHTML("beforeend", options(CATS));
  form.fabric.insertAdjacentHTML("beforeend", [...new Set(STYLES.map(s => s.fabric))].map(f => `<option>${esc(f)}</option>`).join(""));
  const read = () => { const p = new URLSearchParams(location.search); keys.forEach(k => { form.elements[k].value = p.get(k) || ""; if (form.elements[k].selectedIndex === -1) form.elements[k].value = ""; }); };
  const draw = write => {
    const f = Object.fromEntries(keys.map(k => [k, form.elements[k].value]));
    if (write) { const p = new URLSearchParams(keys.filter(k => f[k]).map(k => [k, f[k]])).toString(); history.replaceState(null, "", p ? `?${p}` : location.pathname); }
    const list = filterStyles(STYLES, f);
    $("#found").textContent = `${list.length} of ${STYLES.length} styles`;
    $("#grid").innerHTML = list.map(s => card(s)).join("");
    $("#empty").hidden = list.length > 0;
  };
  form.addEventListener("input", () => draw(true));
  form.addEventListener("submit", e => e.preventDefault());
  $$("[data-clear]").forEach(b => b.onclick = () => { keys.forEach(k => form.elements[k].value = ""); draw(true); });
  addEventListener("popstate", () => { read(); draw(); });
  read(); draw();
}

if (page === "style") {
  const s = byId(params.get("id"));
  if (!s) { $("#style").innerHTML = `<div class="blank"><h1>Style not found</h1><p>This style code is not in the range.</p><p><a class="btn" href="range.html">See all styles</a></p></div>`; return; }
  let colour = s.colours.includes(params.get("colour")) ? params.get("colour") : s.colours[0];
  document.title = `${code(s)} ${s.name} | Noolvari Knits`;
  $("#style").innerHTML = `<p class="crumb"><a href="range.html">Styles</a> / <a href="range.html?cat=${s.cat}">${esc(CATS[s.cat])}</a> / ${code(s)}</p>
<div class="sheet"><div class="sheet-art"><div class="board" id="art"></div><p class="note">Flat drawing, front. Colours on screen are approximate; approve shades from lab dips.</p></div>
<div><p class="code">${code(s)}</p><h1>${esc(s.name)}</h1>
<fieldset class="swatches"><legend>Colour: <span id="cname"></span></legend>${s.colours.map(c => `<label><input type="radio" name="colour" value="${c}"${c === colour ? " checked" : ""}><i style="background:${COLOURS[c][1]}"></i><span class="sr">${esc(COLOURS[c][0])}</span></label>`).join("")}</fieldset>
<table class="spec"><tbody>${[["Fabric", s.fabric], ["Composition", s.comp], ["Weight", `${s.gsm} GSM`], ["Construction", s.neck], ["Sizes", `${s.sizes[0]} to ${s.sizes[s.sizes.length - 1]}`], ["Minimum quantity", `${s.moq} pieces per colour`]].map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
<h2>Sample FOB price per piece</h2><table class="spec tiers"><tbody>${[[`Below 1,000 pcs`, s.moq], ["1,000 to 2,999 pcs", 1000], ["3,000 pcs and above", 3000]].map(([k, q]) => `<tr><th scope="row">${k}</th><td>${usd(unitPrice(s.price, q))}</td></tr>`).join("")}</tbody></table>
<p class="actions"><button type="button" class="btn" id="add">Add to quote list</button><a class="btn line" href="sample.html?style=${s.id}">Request a sample</a></p><p id="added" role="status"></p></div></div>
<h2>Measurements in cm</h2><p class="note">Sample chart, garment laid flat. The final chart follows your tech pack.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Measurement chart"><table class="grid"><thead><tr><th scope="col">Point</th>${s.sizes.map(z => `<th scope="col">${z}</th>`).join("")}</tr></thead><tbody>${s.chart.map(([n, b, step]) => `<tr><th scope="row">${n}</th>${s.sizes.map((z, i) => `<td>${Math.round((b + step * i) * 10) / 10}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const paint = () => { $("#art").innerHTML = flat(s, colour); $("#cname").textContent = COLOURS[colour][0]; $("#added").textContent = ""; };
  $(".swatches").onchange = e => { colour = e.target.value; history.replaceState(null, "", `?id=${s.id}&colour=${colour}`); paint(); };
  $("#add").onclick = () => { addLine(s.id, colour); $("#added").innerHTML = `${code(s)} in ${esc(COLOURS[colour][0])} is on your list. <a href="quote.html">Enter quantities by size</a>`; };
  paint();
}

if (page === "quote") {
  const box = $("#lines"), pick = $("#pick"), form = $("#enquiry"), err = $("#qerr");
  pick.elements.style.innerHTML = STYLES.map(s => `<option value="${s.id}">${code(s)} ${esc(s.name)}</option>`).join("");
  const colours = () => pick.elements.colour.innerHTML = byId(pick.elements.style.value).colours.map(c => `<option value="${c}">${esc(COLOURS[c][0])}</option>`).join("");
  pick.elements.style.onchange = colours; colours();
  const styleTotal = (list, id) => list.filter(l => l.id === id).reduce((a, l) => a + pieces(l.sizes), 0);
  const totals = () => {
    const list = getQuote(); let qty = 0, value = 0;
    list.forEach((l, i) => {
      const s = byId(l.id), n = pieces(l.sizes), unit = unitPrice(s.price, styleTotal(list, l.id)), el = $(`[data-line="${i}"]`, box);
      qty += n; value += n * unit;
      $(".sum", el).innerHTML = `<b>${n}</b> pcs at ${usd(unit)} = <b>${usd(n * unit)}</b>`;
      const moq = $(".moq", el); moq.textContent = n >= s.moq ? "Meets minimum" : `Add ${s.moq - n} to reach the minimum of ${s.moq}`; moq.classList.toggle("ok", n >= s.moq);
    });
    $("#total").innerHTML = `<div><dt>Lines</dt><dd>${list.length}</dd></div><div><dt>Pieces</dt><dd>${qty.toLocaleString("en-US")}</dd></div><div><dt>Indicative FOB value</dt><dd>${usd(value)}</dd></div>`;
    return { list, qty, value };
  };
  const draw = () => {
    const list = getQuote();
    box.innerHTML = list.map((l, i) => { const s = byId(l.id); return `<div class="qline" data-line="${i}"><div class="thumb">${flat(s, l.colour)}</div><div class="qbody"><h3><a href="style.html?id=${s.id}&colour=${l.colour}">${code(s)} ${esc(s.name)}</a></h3><p>${esc(COLOURS[l.colour][0])}, ${esc(s.fabric)}, ${s.gsm} GSM</p>
<fieldset class="sizes"><legend class="sr">Pieces per size for ${code(s)} ${esc(COLOURS[l.colour][0])}</legend>${s.sizes.map(z => `<label>${z}<input type="number" min="0" max="100000" step="1" inputmode="numeric" data-size="${z}" value="${esc(l.sizes[z] || "")}"></label>`).join("")}</fieldset>
<p class="sum"></p><p class="moq"></p><button type="button" class="text" data-remove="${i}">Remove line</button></div></div>`; }).join("") || `<div class="blank"><p>Your quote list is empty. Add a style above or <a href="range.html">browse the range</a>.</p></div>`;
    totals();
  };
  pick.onsubmit = e => { e.preventDefault(); addLine(pick.elements.style.value, pick.elements.colour.value); err.textContent = ""; draw(); };
  box.oninput = e => {
    const z = e.target.dataset.size; if (!z) return;
    const list = getQuote(), i = +e.target.closest("[data-line]").dataset.line;
    list[i].sizes[z] = Math.min(100000, Math.max(0, Math.floor(+e.target.value || 0))); setQuote(list); totals();
  };
  box.onclick = e => { const b = e.target.closest("[data-remove]"); if (!b) return; const list = getQuote(); list.splice(+b.dataset.remove, 1); setQuote(list); err.textContent = ""; draw(); };
  form.date.min = Kit.isoDay(30);
  form.onsubmit = e => {
    e.preventDefault();
    const { list, qty, value } = totals();
    const short = list.find(l => pieces(l.sizes) < byId(l.id).moq);
    err.textContent = !list.length ? "Add at least one style to the list before sending." : short ? `${code(byId(short.id))} ${COLOURS[short.colour][0]} is below its minimum of ${byId(short.id).moq} pieces.` : "";
    if (err.textContent) return err.scrollIntoView({ block: "center" });
    const data = {};
    [...form.elements].forEach(el => { if (el.name) data[el.dataset.label] = el.value.trim(); });
    data.Styles = list.map(l => `${code(byId(l.id))} ${byId(l.id).name}, ${COLOURS[l.colour][0]}: ${byId(l.id).sizes.filter(z => l.sizes[z] > 0).map(z => `${z} ${l.sizes[z]}`).join(", ")} (${pieces(l.sizes)} pcs)`).join("; ");
    data["Total pieces"] = String(qty);
    data["Indicative FOB value (sample prices)"] = usd(value);
    const record = Kit.save("enquiry", data);
    setQuote([]); form.reset();
    const done = Kit.confirm($("#builder"), record, { title: "Enquiry saved", text: "We will reply with a confirmed price, lead time and sample plan.", again: "Start a new list" });
    $("button", done).onclick = () => { done.remove(); $("#builder").hidden = false; draw(); };
  };
  draw();
}

/* Shared: validated request form saved through Kit */
function request(form, kind, ui, check) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const err = $(".err", form);
    err.textContent = check ? check() : "";
    if (err.textContent) return;
    const data = {};
    [...form.elements].forEach(el => {
      if (!el.name || (el.type === "checkbox" && !el.checked)) return;
      const k = el.dataset.label, v = el.value.trim();
      data[k] = data[k] ? `${data[k]}, ${v}` : v;
    });
    Kit.confirm(form, Kit.save(kind, data), ui);
  });
}

if (page === "sample") {
  const form = $("#sample");
  $("#choices").innerHTML = STYLES.map(s => `<label class="tick"><input type="checkbox" name="style" data-label="Styles" value="${code(s)} ${esc(s.name)}"${params.get("style") === s.id ? " checked" : ""}><span><b>${code(s)}</b> ${esc(s.name)}</span></label>`).join("");
  request(form, "sample request", { title: "Sample request saved", text: "We will confirm sample charges, courier and dispatch date by email." },
    () => { const n = $$("#choices input:checked").length; return n < 1 ? "Choose at least one style." : n > 5 ? "Choose up to five styles in one request." : ""; });
}

if (page === "visit") {
  const form = $("#visit");
  form.date.min = Kit.isoDay(2); form.date.max = Kit.isoDay(180);
  form.addEventListener("reset", () => setTimeout(() => $(".err", form).textContent = ""));
  request(form, "visit request", { title: "Visit request saved", text: "We will confirm the date by email or WhatsApp." },
    () => new Date(form.date.value + "T12:00").getDay() === 0 ? "The factory is closed on Sundays. Choose another date." : "");
}

if (page === "production") {
  const form = $("#lead"), keys = ["qty", "sample", "dye", "decor", "ship", "start"];
  form.sample.innerHTML = options(SAMPLE_STAGE); form.dye.innerHTML = options(DYE); form.decor.innerHTML = options(DECOR); form.ship.innerHTML = options(SHIP);
  form.qty.value = params.get("qty") || 3000;
  ["sample", "dye", "decor", "ship"].forEach(k => { if ([...form[k].options].some(o => o.value === params.get(k))) form[k].value = params.get(k); });
  form.start.min = Kit.isoDay();
  form.start.value = /^\d{4}-\d\d-\d\d$/.test(params.get("start")) ? params.get("start") : Kit.isoDay(7);
  const draw = write => {
    if (write) history.replaceState(null, "", "?" + new URLSearchParams(keys.map(k => [k, form.elements[k].value])));
    const qty = Math.floor(+form.qty.value), out = $("#result");
    const stages = leadStages({ qty, sample: SAMPLE_STAGE[form.sample.value][1], dye: DYE[form.dye.value][1], decor: DECOR[form.decor.value][1], ship: SHIP[form.ship.value][1] });
    const start = new Date(form.start.value + "T12:00");
    if (!stages || isNaN(start)) {
      out.innerHTML = `<p class="blank">${qty > 15000 ? "Orders above 15,000 pieces are planned one by one. Send a quote list and we will reply with a schedule." : "Enter a quantity of 1 or more and an order date."}</p>`; return;
    }
    const total = stages.reduce((a, s) => a + s[1], 0);
    let used = 0;
    const rows = stages.map(([name, days]) => {
      const from = used; used += days;
      const end = new Date(start); end.setDate(end.getDate() + used);
      return `<li><div><b>${name}</b><span>${days} days, ends ${niceDay(end)}</span></div><i aria-hidden="true"><u style="margin-left:${from / total * 100}%;width:${days / total * 100}%"></u></i></li>`;
    }).join("");
    out.innerHTML = `<p class="big"><b>${total} days</b> ${form.ship.value === "none" ? "to ex-factory" : "to arrival at port or airport"}</p><ol class="gantt">${rows}</ol><p class="note">Sample durations in calendar days, run one after another. Holidays, approvals and vessel space change real dates. Customs clearance is not included.</p>`;
  };
  form.addEventListener("input", () => draw(true));
  form.addEventListener("submit", e => e.preventDefault());
  draw();
}
})();
