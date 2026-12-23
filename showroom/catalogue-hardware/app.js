const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = Kit.esc, page = document.body.dataset.page, params = new URLSearchParams(location.search);
const byId = id => PRODUCTS.find(p => p.id === id);
const catOf = p => CATS.find(c => c.id === p.cat);
const KEY = "nila_list";

/* ---- enquiry list: {items:{id:qty}, notes:[text]} ---- */
let list = { items: {}, notes: [] };
const load = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    list = { items: Object.fromEntries(Object.entries(v?.items || {}).filter(([k, q]) => byId(k) && q > 0)), notes: (v?.notes || []).filter(n => typeof n === "string") };
  } catch {}
};
load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} drawList(); };
const listText = () => Object.entries(list.items).map(([id, q]) => `${byId(id).name} x ${q}`).join("; ");

/* ---- header, drawer, footer, phone bar ---- */
const NAV = [["products.html", "Products", "products"], ["calculators.html", "Calculators", "calculators"], ["index.html#design", "Design tools", ""], ["index.html#visit", "Visit", ""]];
$("#top").innerHTML = `<a class="logo" href="index.html">${SHOP.name}<small>Palakkad</small></a>
  <nav id="nav">${NAV.map(([h, t, id]) => `<a href="${h}"${id === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  <button type="button" class="listbtn" data-open>Enquiry list <b class="n">0</b></button>
  <button type="button" class="menu" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>`;
$("#foot").innerHTML = `<div><b>${SHOP.name}</b><br>${SHOP.address}<br>${SHOP.hours}</div>
  <div><a href="tel:${SHOP.phone}">${SHOP.phoneShown}</a><br><a href="mailto:${SHOP.email}">${SHOP.email}</a></div>
  <div><a href="enquiry.html">Send an enquiry</a><br><a href="owner.html">Owner view</a></div>
  <p>Demo site. The business, people and brand names are made up. Photos are representative stock photos, not this shop's stock or staff.</p>`;
if (page !== "owner") document.body.insertAdjacentHTML("beforeend", `<div class="dock"><a href="tel:${SHOP.phone}">Call</a><a href="${esc(Kit.waUrl(`Hello ${SHOP.name}, I want to ask about a product.`))}" target="_blank" rel="noopener">WhatsApp</a><button type="button" data-open>Enquiry list <b class="n">0</b></button></div>
  <div class="shade" id="shade"></div>
  <aside class="drawer" id="drawer" aria-label="Enquiry list"><div class="dh"><h2>Enquiry list</h2><button type="button" id="close" aria-label="Close">&times;</button></div><div id="items"></div><a class="btn wide" href="enquiry.html">Ask the price</a></aside>`);

const rows = () => {
  const items = Object.entries(list.items);
  if (!items.length && !list.notes.length) return `<p class="none">Nothing added yet. <a href="products.html">See products</a></p>`;
  return items.map(([id, q]) => `<div class="it"><a href="product.html?id=${id}">${byId(id).name}</a><div><button type="button" data-q="${id}" data-d="-1" aria-label="Fewer ${esc(byId(id).name)}">&minus;</button><b>${q}</b><button type="button" data-q="${id}" data-d="1" aria-label="More ${esc(byId(id).name)}">+</button></div></div>`).join("")
    + list.notes.map((n, i) => `<div class="it note"><span>${esc(n)}</span><div><button type="button" data-note="${i}" aria-label="Remove calculation">&times;</button></div></div>`).join("");
};
function drawList() {
  $$(".n").forEach(e => e.textContent = Object.keys(list.items).length + list.notes.length);
  $$("#items, #enqitems").forEach(e => e.innerHTML = rows());
  $$("[data-add]").forEach(b => { const on = !!list.items[b.dataset.add]; b.classList.toggle("on", on); b.textContent = on ? "Added" : "Add"; b.setAttribute("aria-pressed", on); });
}
const toggle = open => { document.body.classList.toggle("open", open); if (open) $("#close")?.focus(); };
const menu = open => { document.body.classList.toggle("menu-open", open); $("#menu").setAttribute("aria-expanded", open); };
$("#menu").onclick = () => menu(!document.body.classList.contains("menu-open"));
$("#nav").addEventListener("click", () => menu(false));
addEventListener("keydown", e => { if (e.key === "Escape") { toggle(false); menu(false); } });
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]"), q = e.target.closest("[data-q]"), note = e.target.closest("[data-note]");
  if (e.target.closest("[data-open]")) toggle(true);
  if (e.target.closest("#close, #shade")) toggle(false);
  if (add) { const id = add.dataset.add; list.items[id] ? delete list.items[id] : (list.items[id] = 1); save(); }
  if (q) { const id = q.dataset.q; list.items[id] = (list.items[id] || 0) + Number(q.dataset.d); if (list.items[id] < 1) delete list.items[id]; save(); }
  if (note) { list.notes.splice(+note.dataset.note, 1); save(); }
});
addEventListener("storage", () => { load(); drawList(); });

const img = (name, alt, eager) => `<img src="images/${name}.jpg" alt="${esc(alt)}"${eager ? "" : ' loading="lazy"'}>`;
const row = p => `<li><a href="product.html?id=${p.id}">${img(p.id === "baskets" || p.id === "crockery" ? "baskets" : catOf(p).img, p.name)}<span><h3>${p.name}</h3><small>${p.brand} · ${catOf(p).name}</small></span></a><button type="button" data-add="${p.id}">Add</button></li>`;

/* ---- home ---- */
if (page === "home") {
  $("#depts").innerHTML = CATS.map(c => `<a href="products.html?cat=${c.id}">${img(c.img, c.name)}<span>${c.name}</span></a>`).join("");
  $("#staff").innerHTML = STAFF.map(s => `<figure>${img(s.img, `${s.name}, ${s.role}`)}<figcaption><h3>${s.name}</h3><p class="role">${s.role}</p><p>${s.does}</p></figcaption></figure>`).join("");
  $("#tools").innerHTML = TOOLS.map(([p, t, d]) => `<a href="${SHOP.configurator}?p=${p}&quote=1" target="_blank" rel="noopener"><h3>${t}</h3><p>${d}</p><span>Open designer</span></a>`).join("");
  $("#addr").textContent = SHOP.address;
  $("#hours").textContent = `${SHOP.hours}. Phone ${SHOP.phoneShown}.`;
  $("#map").href = SHOP.map;
  $("#homesearch").onsubmit = e => { e.preventDefault(); location.href = `products.html?q=${encodeURIComponent(e.target.q.value.trim())}`; };
}

/* ---- product list ---- */
if (page === "products") {
  const groups = { cat: CATS.map(c => [c.id, c.name]), brand: [...new Set(PRODUCTS.map(p => p.brand))].sort().map(b => [b, b]), use: [...new Set(PRODUCTS.flatMap(p => p.uses))].sort().map(u => [u, u]) };
  const titles = { cat: "Department", brand: "Brand", use: "Used for" };
  const has = (p, key, v) => key === "use" ? p.uses.includes(v) : p[key] === v;
  $("#facets").innerHTML = Object.entries(groups).map(([key, opts]) => `<fieldset><legend>${titles[key]}</legend>${opts.map(([v, t]) => `<label><input type="checkbox" name="${key}" value="${esc(v)}"${params.getAll(key).includes(v) ? " checked" : ""}><span>${t}</span><i>${PRODUCTS.filter(p => has(p, key, v)).length}</i></label>`).join("")}</fieldset>`).join("") + `<button type="button" class="btn line" id="clear">Clear filters</button>`;
  const q = $("#q");
  q.value = params.get("q") || "";
  const draw = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const chosen = Object.keys(groups).map(k => [k, $$(`#facets input[name="${k}"]:checked`).map(i => i.value)]);
    const shown = PRODUCTS.filter(p => chosen.every(([k, v]) => !v.length || v.some(x => has(p, k, x))) && words.every(w => `${p.name} ${p.desc} ${p.brand} ${catOf(p).name} ${p.uses.join(" ")}`.toLowerCase().includes(w)));
    $("#count").textContent = `${shown.length} ${shown.length === 1 ? "product" : "products"}`;
    $("#list").innerHTML = shown.length ? CATS.filter(c => shown.some(p => p.cat === c.id)).map(c => `<section><h2>${c.name}</h2><ul class="plist">${shown.filter(p => p.cat === c.id).map(row).join("")}</ul></section>`).join("") : `<p class="none">Nothing matches. <a href="tel:${SHOP.phone}">Call us</a>, we may still have it.</p>`;
    drawList();
  };
  q.oninput = draw;
  $("#facets").onchange = draw;
  $("#clear").onclick = () => { $$("#facets input").forEach(i => i.checked = false); q.value = ""; draw(); };
  $("#filterbtn").onclick = e => e.target.setAttribute("aria-expanded", $("#facets").classList.toggle("open"));
  draw();
}

/* ---- product detail ---- */
if (page === "product") {
  const p = byId(params.get("id")) || PRODUCTS[0], c = catOf(p);
  const photos = [...new Set([c.img, ...p.photos])];
  document.title = `${p.name}, ${SHOP.name}`;
  $("#product").innerHTML = `<p class="crumbs"><a href="products.html">Products</a> / <a href="products.html?cat=${c.id}">${c.name}</a></p>
    <div class="pdp"><div><figure class="main"><img id="big" src="images/${photos[0]}.jpg" alt="${esc(p.name)}, representative photo"></figure>
      ${photos.length > 1 ? `<div class="thumbs">${photos.map((n, i) => `<button type="button" data-photo="${n}" aria-label="Photo ${i + 1}" aria-pressed="${!i}"><img src="images/${n}.jpg" alt=""></button>`).join("")}</div>` : ""}<p class="small">Representative photos. Ask to see the actual item at the shop.</p></div>
    <div><h1>${p.name}</h1><p class="lead">${p.desc}</p>
      <dl class="spec"><div><dt>Brand (sample)</dt><dd>${p.brand}</dd></div><div><dt>Department</dt><dd>${c.name}</dd></div><div><dt>Used for</dt><dd>${p.uses.join(", ")}</dd></div><div><dt>Price</dt><dd>Sent on enquiry</dd></div></dl>
      <h2>Tell us</h2><ul class="ask">${p.ask.map(a => `<li>${a}</li>`).join("")}</ul>
      <form class="add" id="add"><label>Quantity<input name="qty" type="number" min="1" max="999" value="${list.items[p.id] || 1}" inputmode="numeric" required></label><button class="btn">Add to enquiry list</button></form>
      <p class="said" id="said" role="status"></p>
      <p class="act">${p.calc ? `<a class="btn line" href="calculators.html#${p.calc}">Work out the quantity</a>` : ""}<a class="btn line" href="${esc(Kit.waUrl(`Hello ${SHOP.name}, please send me the price for ${p.name}.`))}" target="_blank" rel="noopener">Ask on WhatsApp</a></p></div></div>
    <section class="related"><h2>Often asked with this</h2><ul class="plist">${PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).concat(PRODUCTS.filter(x => x.cat !== p.cat && x.uses.includes(p.uses[0]))).slice(0, 4).map(row).join("")}</ul></section>`;
  $("#add").onsubmit = e => { e.preventDefault(); list.items[p.id] = Math.max(1, Math.round(+e.target.qty.value) || 1); save(); $("#said").textContent = `${p.name} is on your enquiry list.`; toggle(true); };
  $$("[data-photo]").forEach(b => b.onclick = () => { $("#big").src = `images/${b.dataset.photo}.jpg`; $$("[data-photo]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
}

/* ---- calculators ---- */
if (page === "calculators") {
  const packText = o => Object.entries(o).sort((a, b) => b[0] - a[0]).map(([s, n]) => `${n} × ${s} L`).join(" + ");
  const num = (f, n) => f[n].value === "" ? NaN : +f[n].value;
  const calcs = {
    tiles(f) {
      const [tileW, tileH, perBox] = f.size.value.split("x").map(Number);
      const r = Calc.tiles({ length: num(f, "len"), width: num(f, "width"), tileW, tileH, perBox, waste: num(f, "waste") });
      return r && { rows: [["Area", `${Math.round(r.area)} sq ft`], ["Tiles with waste", r.count], ["Boxes of " + perBox, r.boxes], ["Adhesive, 20 kg bags (about)", r.adhesive]], note: `Tiles: ${f.len.value} x ${f.width.value} ft, ${tileW} x ${tileH} mm, ${r.boxes} boxes, ${r.adhesive} bags adhesive`, ids: ["floor-tile", "adhesive"] };
    },
    paint(f) {
      const r = Calc.paint({ length: num(f, "len"), width: num(f, "width"), height: num(f, "height"), doors: num(f, "doors"), windows: num(f, "windows"), coats: num(f, "coats"), coverage: num(f, "coverage"), ceiling: f.ceiling.checked });
      return r && { rows: [["Area to paint", `${Math.round(r.area)} sq ft`], ["Paint needed", `${r.litres.toFixed(1)} L`], ["Buy", packText(r.packs)], ["Primer, one coat", packText(r.primerPacks)]], note: `Paint: room ${f.len.value} x ${f.width.value} x ${f.height.value} ft, ${f.coats.value} coats, ${packText(r.packs)}; primer ${packText(r.primerPacks)}`, ids: ["emulsion", "primer"] };
    },
    roof(f) {
      const r = Calc.roof({ length: num(f, "len"), width: num(f, "width"), pitch: num(f, "pitch"), overhang: num(f, "overhang"), cover: num(f, "cover") });
      return r && { rows: [["Roof area", `${Math.round(r.area)} sq ft`], ["Sheet length, each side", `${r.slope.toFixed(1)} ft`], ["Sheets", `${r.sheets} (${r.perSide} a side)`], ["Ridge caps, 1.8 m", r.ridge], ["Screws (about)", r.screws]], note: `Roofing: ${f.len.value} x ${f.width.value} ft, ${f.pitch.value}° slope, ${r.sheets} sheets of ${r.slope.toFixed(1)} ft, ${r.ridge} ridge caps`, ids: ["metal-sheet", "ridge", "screws"] };
    }
  };
  Object.entries(calcs).forEach(([name, run]) => {
    const f = $(`#${name} form`), out = $(`#${name} .result`);
    let result;
    const draw = () => {
      result = f.checkValidity() ? run(f) : null;
      out.innerHTML = result ? `<dl class="spec">${result.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl><button type="button" class="btn">Add to enquiry list</button><p class="said" role="status"></p>` : `<p class="err">Fill every box with a sensible figure.</p>`;
    };
    out.onclick = e => {
      if (!e.target.closest("button") || !result) return;
      list.notes = list.notes.filter(n => n.split(":")[0] !== result.note.split(":")[0]).concat(result.note);
      result.ids.forEach(id => list.items[id] ||= 1);
      save(); out.querySelector(".said").textContent = "Added with these figures.";
    };
    f.oninput = draw; f.onchange = draw; f.onsubmit = e => e.preventDefault(); draw();
  });
}

/* ---- enquiry ---- */
if (page === "enquiry") {
  const f = $("#enq");
  f.onsubmit = e => {
    e.preventDefault();
    const note = f.details.value.trim();
    if (!listText() && !list.notes.length && !note) { $("#err").textContent = "Add a product, or tell us what you need in the details box."; f.details.focus(); return; }
    $("#err").textContent = "";
    const record = Kit.save("enquiry", { Name: f.who.value.trim(), Phone: f.phone.value.trim(), Items: listText(), Calculations: list.notes.join("; "), Details: note, Collect: f.collect.value, Place: f.place.value.trim() });
    list = { items: {}, notes: [] }; save();
    $("#yours").hidden = true;
    const box = Kit.confirm(f, record, { title: "Enquiry saved", text: "Send it on WhatsApp too, and we will reply with the price.", again: "Start another enquiry" });
    box.querySelector("button").addEventListener("click", () => $("#yours").hidden = false);
  };
}

if (page === "owner") Kit.owner($("#owner"), { title: "Enquiries", summary: l => `<div><b>${l.filter(r => r.data.Collect === "Delivery" && r.status !== "Closed").length}</b><span>Open deliveries</span></div>` });

drawList();
