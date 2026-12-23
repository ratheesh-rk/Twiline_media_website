(() => {
  const esc = Kit.esc, $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const page = document.body.dataset.page, params = new URLSearchParams(location.search);
  const rupee = n => Kit.inr(n);
  Kit.init({ id: "materials-tiles", name: SHOP.name, whatsapp: SHOP.whatsapp, statuses: ["New", "Quoted", "Booked", "Closed"] });
  const sample = (kind, data, status) => ({ kind, status, data: { Name: data[0], Phone: "00000 00000", ...data[1] } });
  Kit.seed([
    sample("quote", ["Sample: Anil Menon", { Items: "Chip terrazzo, 14 boxes", Message: "Hall and dining floor" }], "Quoted"),
    sample("sample", ["Sample: Divya R.", { Samples: "Sage square; White metro bevel", Collect: "At the showroom" }], "New"),
    sample("visit", ["Sample: Joseph K.", { Date: Kit.isoDay(3), Time: SHOP.slots[1], "Coming for": "Bathroom" }], "Booked")
  ]);

  /* ---- sample board ---- */
  const BKEY = "thara_board";
  let memory = [];
  const board = () => { try { const v = JSON.parse(localStorage.getItem(BKEY)); return Array.isArray(v) ? v.filter(i => find(i.id)) : memory; } catch { return memory; } };
  const setBoard = v => { memory = v; try { localStorage.setItem(BKEY, JSON.stringify(v)); } catch {} count(); };
  const find = id => TILES.find(t => t.id === id) || FITTINGS.find(f => f.id === id);
  const onBoard = id => board().some(i => i.id === id);
  const toggle = id => setBoard(onBoard(id) ? board().filter(i => i.id !== id) : [...board(), { id }]);
  const pin = id => `<button type="button" class="pin" data-pin="${id}" aria-pressed="${onBoard(id)}">${onBoard(id) ? "On your board" : "Add to board"}</button>`;
  const count = () => $$(".count").forEach(n => n.textContent = board().length);
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-pin]");
    if (!b) return;
    toggle(b.dataset.pin);
    b.setAttribute("aria-pressed", onBoard(b.dataset.pin));
    b.textContent = onBoard(b.dataset.pin) ? "On your board" : "Add to board";
  });

  /* ---- header and footer ---- */
  const links = [["tiles.html", "Tiles", ["tiles", "tile"]], ["fittings.html", "Bath fittings", ["fittings"]], ["visit.html", "Visit", ["visit"]]];
  $("#top").innerHTML = `<a class="mark" href="index.html">Thara<span>Tile and bath gallery</span></a>
    <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">${links.map(([h, t, p]) => `<a href="${h}"${p.includes(page) ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="boardlink" href="board.html"${page === "board" ? ' aria-current="page"' : ""}>Sample board <b class="count">0</b></a></nav>`;
  $(".menu").onclick = e => { const open = $("#top").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", open); };
  $("#foot").innerHTML = `<div class="cols"><div><p class="mark">Thara<span>Tile and bath gallery</span></p></div>
    <div><h2>Showroom</h2><p>${SHOP.area}<br>${SHOP.hours}</p></div>
    <div><h2>Contact</h2><p><a href="tel:${SHOP.phone}">${SHOP.phoneShown}</a><br><a href="${esc(Kit.waUrl(`Hello ${SHOP.name}, I want to ask about tiles.`))}" target="_blank" rel="noopener">WhatsApp us</a></p></div>
    <div><h2>Pages</h2><p><a href="tiles.html">Tiles</a><br><a href="fittings.html">Bath fittings</a><br><a href="board.html">Sample board</a><br><a href="visit.html">Book a visit</a><br><a href="owner.html">Owner view</a></p></div></div>
    <p class="fine">Demo site. The business, tile names, prices and contact details are samples. Photos are stock photos.</p>`;
  count();

  /* ---- laying preview: every piece is the face photo, positioned in percentages ---- */
  const PATTERNS = { straight: "Straight", brick: "Half offset", third: "Third offset", diagonal: "Diagonal", herringbone: "Herringbone" };
  const WASTE = { straight: 5, brick: 8, third: 8, diagonal: 12, herringbone: 12 };
  const patternsFor = t => {
    const n = Math.max(t.w, t.h) / Math.min(t.w, t.h);
    return Object.keys(PATTERNS).filter(k => k !== "herringbone" || (Number.isInteger(n) && n > 1));
  };
  function lay(el, t, pattern = "straight", { view, aspect = 1 } = {}) {
    const long = Math.max(t.w, t.h), short = Math.min(t.w, t.h);
    view = view || Math.max(1200, long * 3.2);
    const rotated = pattern === "diagonal" || pattern === "herringbone";
    const side = view * Math.hypot(1, 1 / aspect);
    const vw = rotated ? side : view, vh = rotated ? side : view / aspect;
    let html = "";
    const put = (x, y, w, h) => {
      if (x >= vw || y >= vh || x + w <= 0 || y + h <= 0) return;
      const turn = (w > h) !== (t.w > t.h) && t.w !== t.h;
      html += `<s style="left:${(x / vw * 100).toFixed(3)}%;top:${(y / vh * 100).toFixed(3)}%;width:${(w / vw * 100).toFixed(3)}%;height:${(h / vh * 100).toFixed(3)}%"><i><b${turn ? ` class="turn" style="width:${h / w * 100}%;height:${w / h * 100}%"` : ""}></b></i></s>`;
    };
    if (pattern === "herringbone") {
      const n = long / short, cells = Math.ceil(side / short);
      for (let y = -n; y <= cells; y++) for (let x = -n; x <= cells; x++) {
        const m = (((x - y) % (2 * n)) + 2 * n) % (2 * n);
        if (m === 0) put(x * short, y * short, long, short);
        if (m === 2 * n - 1) put(x * short, y * short, short, long);
      }
    } else {
      const step = pattern === "brick" ? .5 : pattern === "third" ? 1 / 3 : 0, per = pattern === "third" ? 3 : 2;
      for (let row = 0; row * t.h < vh; row++) for (let x = -t.w + (row % per) * step * t.w; x < vw; x += t.w) put(x, row * t.h, t.w, t.h);
    }
    el.style.setProperty("--face", `url("img/${t.id}.jpg")`);
    el.innerHTML = `<div class="floor${rotated ? " rot" : ""}" style="${rotated ? `width:${side / view * 100}%` : ""}">${html}</div>`;
  }
  const size = t => `${t.w} x ${t.h} mm`;
  const label = t => `<h3><a href="tile.html?id=${t.id}">${esc(t.name)}</a></h3><p>${size(t)}, ${t.finish.toLowerCase()}<br>${rupee(t.rate)} per sq ft</p>`;
  const card = t => `<li class="work"><a class="hang" href="tile.html?id=${t.id}" tabindex="-1" aria-hidden="true"><div class="lay" data-lay="${t.id}"></div></a>${label(t)}${pin(t.id)}</li>`;
  const layAll = root => $$("[data-lay]", root).forEach(el => { const t = find(el.dataset.lay); lay(el, t, el.dataset.pattern || "straight", { view: Math.max(600, Math.max(t.w, t.h) * 2), aspect: +el.dataset.aspect || 1 }); });
  const fitCard = f => `<li class="fit"><img src="../_materials/img/${f.img}.jpg" alt="${esc(f.name)}" style="object-position:${f.pos}" loading="lazy"><h3>${esc(f.name)}</h3><p>${esc(f.line)}<br>From ${rupee(f.price)}</p>${pin(f.id)}</li>`;

  /* ---- home ---- */
  if (page === "home") {
    const spaceTile = { "Living room": ["marble", "straight"], Bedroom: ["cream", "straight"], Kitchen: ["metro", "brick"], Bathroom: ["teal", "straight"], Outdoor: ["brick", "herringbone"] };
    $("#spaces").innerHTML = SPACES.map(s => `<li><a href="tiles.html?space=${encodeURIComponent(s)}"><div class="lay" data-lay="${spaceTile[s][0]}" data-pattern="${spaceTile[s][1]}" data-aspect="0.75"></div><span>${s}</span></a></li>`).join("");
    $("#picks").innerHTML = ["terrazzo", "sage", "azulejo", "marbled", "terracotta", "relief"].map(id => card(find(id))).join("");
    $("#fitpicks").innerHTML = ["oval-tub", "counter-basin", "vanity-wood"].map(id => fitCard(find(id))).join("");
    layAll(document);
  }

  /* ---- catalogue ---- */
  if (page === "tiles") {
    const form = $("#filters");
    const fill = (name, list) => form.elements[name].insertAdjacentHTML("beforeend", list.map(v => `<option>${esc(v)}</option>`).join(""));
    fill("space", SPACES);
    fill("size", [...TILES].sort((a, b) => a.w * a.h - b.w * b.h).map(size).filter((v, i, a) => a.indexOf(v) === i));
    fill("finish", [...new Set(TILES.map(t => t.finish))].sort());
    fill("colour", [...new Set(TILES.map(t => t.colour))].sort());
    [...form.elements].forEach(el => {
      if (!el.name || !params.has(el.name)) return;
      el.value = params.get(el.name);
      if (el.tagName === "SELECT" && el.selectedIndex < 0) el.selectedIndex = 0;
    });
    const draw = () => {
      const v = Object.fromEntries(new FormData(form));
      const q = v.q.trim().toLowerCase();
      const list = TILES.filter(t => (!v.space || t.spaces.includes(v.space)) && (!v.size || size(t) === v.size) && (!v.finish || t.finish === v.finish) && (!v.colour || t.colour === v.colour)
        && (!q || `${t.name} ${t.colour} ${t.finish} ${size(t)} ${t.note} ${t.spaces.join(" ")}`.toLowerCase().includes(q)));
      if (v.sort) list.sort((a, b) => v.sort === "low" ? a.rate - b.rate : b.rate - a.rate);
      $("#results").innerHTML = list.map(card).join("");
      layAll($("#results"));
      $("#none").hidden = list.length > 0;
      $("#howmany").textContent = `${list.length} of ${TILES.length} tiles`;
      const qs = new URLSearchParams(Object.entries(v).filter(([, x]) => x)).toString();
      history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
    };
    form.addEventListener("input", draw);
    form.addEventListener("submit", e => e.preventDefault());
    $$("[data-clear]").forEach(b => b.onclick = () => { [...form.elements].forEach(el => { if (el.name) el.value = ""; }); draw(); });
    draw();
  }

  /* ---- tile page ---- */
  if (page === "tile") {
    const t = TILES.find(x => x.id === params.get("id"));
    if (!t) { $("#tile").hidden = true; $("#missing").hidden = false; return; }
    document.title = `${t.name}, ${SHOP.name}`;
    const pats = patternsFor(t);
    let pattern = pats.includes(params.get("pattern")) ? params.get("pattern") : "straight";
    let grout = ["light", "grey", "dark"].includes(params.get("grout")) ? params.get("grout") : "light";
    $("#crumb").textContent = t.name;
    $("#name").textContent = t.name;
    $("#note").textContent = t.note;
    $("#spec").innerHTML = [["Size", size(t)], ["Finish", t.finish], ["Colour", t.colour], ["Use in", t.spaces.join(", ")], ["Box", `${t.perBox} pieces, ${(t.perBox * t.w * t.h / 92903).toFixed(1)} sq ft`], ["Rate", `${rupee(t.rate)} per sq ft`], ["Sample piece", `${rupee(t.sample)}, taken off your order`]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#pinhere").innerHTML = pin(t.id);
    $("#photo").src = `../_materials/img/${t.photo}.jpg`;
    $("#photo").alt = `Photo of ${t.name}`;
    $("#patterns").innerHTML = pats.map(p => `<label><input type="radio" name="pattern" value="${p}"${p === pattern ? " checked" : ""}><span>${PATTERNS[p]}</span></label>`).join("");
    $(`#grouts input[value="${grout}"]`).checked = true;

    const calc = $("#calc"), f = calc.elements;
    ["unit", "surface", "l", "w", "h", "open", "waste"].forEach(n => { if (params.has(n)) { f[n].value = params.get(n); if (f[n].tagName === "SELECT" && f[n].selectedIndex < 0) f[n].selectedIndex = 0; } });
    const preview = () => {
      const el = $("#preview");
      el.dataset.grout = grout;
      lay(el, t, pattern, { aspect: 4 / 3 });
      el.setAttribute("aria-label", `${t.name} laid ${PATTERNS[pattern].toLowerCase()} with ${grout} grout`);
    };
    let result = null;
    const work = () => {
      const unit = f.unit.value, wall = f.surface.value === "wall", k = unit === "ft" ? 0.3048 : 1;
      $$(".wallonly", calc).forEach(n => n.hidden = !wall);
      $$(".u", calc).forEach(n => n.textContent = unit === "ft" ? "ft" : "m");
      $$(".u2", calc).forEach(n => n.textContent = unit === "ft" ? "sq ft" : "sq m");
      const l = +f.l.value, w = +f.w.value, h = +f.h.value, open = wall ? +f.open.value || 0 : 0;
      const gross = wall ? 2 * (l + w) * h : l * w;
      const ok = l > 0 && w > 0 && (!wall || h > 0) && open >= 0 && open < gross && Math.max(l, w, wall ? h : 0) <= 300;
      const waste = f.waste.value === "auto" ? WASTE[pattern] : +f.waste.value;
      const qs = new URLSearchParams({ id: t.id, pattern, grout, unit, surface: f.surface.value, l: f.l.value, w: f.w.value });
      if (wall) { qs.set("h", f.h.value); qs.set("open", f.open.value); }
      if (f.waste.value !== "auto") qs.set("waste", f.waste.value);
      history.replaceState(null, "", `?${qs}`);
      $("#addcalc").disabled = !ok;
      if (!ok) { result = null; $("#out").innerHTML = `<p class="warn">Enter room sizes above zero${wall ? ", with door and window area smaller than the walls" : ""}.</p>`; return; }
      const area = (gross - open) * k * k, pieces = Math.ceil(area * (1 + waste / 100) / (t.w * t.h / 1e6) - 1e-9);
      const boxes = Math.ceil(pieces / t.perBox), bought = boxes * t.perBox * t.w * t.h / 92903, cost = Math.round(bought * t.rate);
      const sqft = area / 0.092903, bags = Math.ceil(area * 5 / 20);
      result = { boxes, cost, text: `${wall ? "Walls" : "Floor"} ${Math.round(sqft)} sq ft, ${PATTERNS[pattern].toLowerCase()}, ${waste}% wastage: ${boxes} boxes, about ${rupee(cost)}` };
      $("#out").innerHTML = `<p class="big"><b>${boxes}</b> ${boxes === 1 ? "box" : "boxes"}</p>
        <dl><div><dt>Area to cover</dt><dd>${Math.round(sqft)} sq ft (${area.toFixed(1)} sq m)</dd></div>
        <div><dt>Pieces with ${waste}% wastage</dt><dd>${pieces}</dd></div>
        <div><dt>You receive</dt><dd>${boxes * t.perBox} pieces, ${Math.round(bought)} sq ft</dd></div>
        <div><dt>Tile cost at sample rate</dt><dd>${rupee(cost)}</dd></div>
        <div><dt>Adhesive, rough guide</dt><dd>${bags} ${bags === 1 ? "bag" : "bags"} of 20 kg</dd></div></dl>
        <p class="small">Before GST, transport and laying. We confirm the count after checking your sizes.</p>`;
    };
    $("#patterns").onchange = e => { pattern = e.target.value; preview(); work(); $("#added").textContent = ""; };
    $("#grouts").onchange = e => { grout = e.target.value; preview(); work(); };
    calc.addEventListener("input", e => {
      if (e.target.name === "unit") ["l", "w", "h", "open"].forEach(n => {
        const k = e.target.value === "m" ? 0.3048 : 1 / 0.3048;
        if (f[n].value !== "") f[n].value = +(f[n].value * (n === "open" ? k * k : k)).toFixed(2);
      });
      $("#added").textContent = ""; work();
    });
    calc.addEventListener("submit", e => {
      e.preventDefault();
      if (!result) return;
      setBoard([...board().filter(i => i.id !== t.id), { id: t.id, calc: result.text }]);
      const b = $("#pinhere [data-pin]"); b.setAttribute("aria-pressed", "true"); b.textContent = "On your board";
      $("#added").innerHTML = `Saved to your board. <a href="board.html">Open the board</a>`;
    });
    preview(); work();
    const near = TILES.filter(x => x.id !== t.id && x.spaces.some(s => t.spaces.includes(s))).sort((a, b) => (b.colour === t.colour) - (a.colour === t.colour) || Math.abs(a.rate - t.rate) - Math.abs(b.rate - t.rate)).slice(0, 4);
    $("#near").innerHTML = near.map(card).join("");
    layAll($("#near"));
  }

  /* ---- fittings ---- */
  if (page === "fittings") {
    const types = [...new Set(FITTINGS.map(f => f.type))];
    let type = types.includes(params.get("type")) ? params.get("type") : "";
    const q = $("#fq");
    q.value = params.get("q") || "";
    const draw = () => {
      const term = q.value.trim().toLowerCase();
      const list = FITTINGS.filter(f => (!type || f.type === type) && (!term || `${f.name} ${f.type} ${f.line}`.toLowerCase().includes(term)));
      $("#types").innerHTML = ["", ...types].map(v => `<button type="button" data-type="${esc(v)}" aria-pressed="${v === type}">${esc(v || "All")}</button>`).join("");
      $("#fitlist").innerHTML = list.map(fitCard).join("");
      $("#none").hidden = list.length > 0;
      const qs = new URLSearchParams(Object.entries({ type, q: q.value.trim() }).filter(([, v]) => v)).toString();
      history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
    };
    $("#types").onclick = e => { const b = e.target.closest("[data-type]"); if (b) { type = b.dataset.type; draw(); $(`#types [aria-pressed="true"]`).focus(); } };
    q.oninput = draw;
    $("[data-clear]").onclick = () => { type = ""; q.value = ""; draw(); };
    draw();
  }

  /* ---- board and quote ---- */
  const trimmed = form => form.addEventListener("input", e => { if (e.target.matches("[name=who]")) e.target.setCustomValidity(e.target.value.trim().length < 2 ? "Enter your name" : ""); });
  if (page === "board") {
    const form = $("#quote"), f = form.elements;
    const items = () => board().map(i => ({ ...i, item: find(i.id) }));
    const tiles = () => items().filter(i => i.item.rate);
    const listText = () => items().map(i => i.item.name + (i.calc ? ` (${i.calc})` : "")).join("; ");
    const check = () => {
      const want = f.want.value, n = tiles().length;
      f.want.setCustomValidity(want !== "A quote" && !n ? "Add at least one tile to your board for samples." : want !== "A quote" && n > SHOP.maxSamples ? `We lend up to ${SHOP.maxSamples} samples. Remove ${n - SHOP.maxSamples}.` : "");
      f.message.required = !items().length;
      $("#wanterr").textContent = f.want.validationMessage;
    };
    const draw = () => {
      const list = items();
      $("#pieces").innerHTML = list.map(({ id, calc, item }) => `<li>${item.rate ? `<a class="hang" href="tile.html?id=${id}" tabindex="-1" aria-hidden="true"><div class="lay" data-lay="${id}"></div></a><h3><a href="tile.html?id=${id}">${esc(item.name)}</a></h3><p>${size(item)}, ${item.finish.toLowerCase()}<br>${calc ? esc(calc) : `<a href="tile.html?id=${id}">Work out the boxes</a>`}</p>` : `<img src="../_materials/img/${item.img}.jpg" alt="${esc(item.name)}" style="object-position:${item.pos}"><h3>${esc(item.name)}</h3><p>From ${rupee(item.price)}</p>`}<button type="button" class="drop" data-drop="${id}">Remove<span class="vh"> ${esc(item.name)}</span></button></li>`).join("");
      layAll($("#pieces"));
      $("#empty").hidden = list.length > 0;
      const n = tiles().length, fee = tiles().reduce((s, i) => s + i.item.sample, 0);
      $("#sum").textContent = list.length ? `${list.length} on the board, ${n} of them tiles.${n ? ` Sample pieces for the tiles: ${rupee(fee)}, taken off your order.` : ""}` : "";
      check();
    };
    $("#pieces").onclick = e => { const b = e.target.closest("[data-drop]"); if (!b) return; setBoard(board().filter(i => i.id !== b.dataset.drop)); draw(); };
    trimmed(form);
    form.addEventListener("change", check);
    form.addEventListener("submit", e => {
      e.preventDefault();
      check();
      if (!form.reportValidity()) return;
      const sampling = f.want.value !== "A quote";
      const record = Kit.save(f.want.value === "Sample pieces" ? "sample" : "quote", {
        Name: f.who.value.trim(), Phone: f.phone.value.trim(), Wants: f.want.value, Items: listText(),
        ...(sampling ? { Samples: tiles().map(i => i.item.name).join("; ") } : {}), Place: f.place.value.trim(), Message: f.message.value.trim()
      });
      Kit.confirm(form, record, { title: "Request saved", text: "We will reply by phone or WhatsApp within a working day.", again: "Send another" });
    });
    draw();
    addEventListener("storage", () => { draw(); count(); });
  }

  /* ---- visit ---- */
  if (page === "visit") {
    const form = $("#visitform"), f = form.elements;
    f.date.min = Kit.isoDay(1); f.date.max = Kit.isoDay(60);
    f.time.insertAdjacentHTML("beforeend", SHOP.slots.map(s => `<option>${s}</option>`).join(""));
    const day = () => {
      const msg = f.date.value && new Date(`${f.date.value}T12:00`).getDay() === 0 ? "We are closed on Sunday. Pick another day." : "";
      f.date.setCustomValidity(msg); $("#dateerr").textContent = msg;
    };
    f.date.addEventListener("input", day);
    trimmed(form);
    Kit.form(form, { kind: "visit", title: "Visit noted", text: "We will call to confirm the time. Bring your floor plan or room sizes if you have them.", again: "Book another" });
  }

  if (page === "owner") Kit.owner($("#owner"), { title: "Showroom requests" });
})();
