/* Store extras shared by the furniture and home demo stores: PIN delivery check, zoom, wishlist, compare,
   checkout (order request), order status, visit booking, help and owner pages.
   Each site supplies window.SHOP in js/store.js. Load order: kit.js, site scripts, store.js, store-extras.js.
   Front end only: records and the cart live in this browser. */
(() => {
const S = window.SHOP;
const q = (s, e = document) => e.querySelector(s), qa = (s, e = document) => [...e.querySelectorAll(s)];
const esc = v => Kit.esc(v), inr = n => Kit.inr(n);
const params = new URLSearchParams(typeof location !== "undefined" ? location.search : "");
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

const STATUSES = ["New", "Confirmed", "Dispatched", "Completed", "Cancelled"];
const SLOTS = ["9 am to 12 noon", "12 noon to 3 pm", "3 pm to 6 pm"];
const VISIT_TIMES = ["10:30", "12:00", "14:00", "15:30", "17:00", "18:30"];
const SLOT_CAP = 2;

/* ---------- pure logic (also tested in node) ---------- */
const ZONES = [
  { from: 560, to: 562, key: "local", place: "Bengaluru", days: 3 },
  { from: 600, to: 643, key: "region", place: "Tamil Nadu", days: 5 },
  { from: 670, to: 695, key: "region", place: "Kerala", days: 5 },
  { from: 500, to: 599, key: "far", place: "rest of Karnataka, Telangana and Andhra Pradesh", days: 8 }
];
const logic = {
  pin(value, rates, subtotal = 0) {
    const pin = String(value ?? "").replace(/\s/g, "");
    if (!/^[1-9]\d{5}$/.test(pin)) return { ok: false, valid: false, msg: "Enter a 6-digit PIN code." };
    const z = ZONES.find(z => +pin.slice(0, 3) >= z.from && +pin.slice(0, 3) <= z.to);
    if (!z) return { ok: false, valid: true, msg: `We do not deliver to ${pin} yet. You can collect from a showroom.` };
    const free = z.key !== "far" && rates.free > 0 && subtotal >= rates.free;
    const fee = free ? 0 : rates[z.key];
    return { ok: true, valid: true, pin, zone: z.key, place: z.place, days: z.days, fee,
      msg: `Delivers to ${pin} (${z.place}) in about ${z.days} days. ${fee ? `Delivery ${inr(fee)}` : "Free delivery"}${fee && z.key !== "far" && rates.free ? `, free above ${inr(rates.free)}` : ""}.` };
  },
  phone(v) { const d = String(v ?? "").replace(/[\s\-+()]/g, ""); const t = d.length === 12 && d.startsWith("91") ? d.slice(2) : d.length === 11 && d.startsWith("0") ? d.slice(1) : d; return /^\d{10}$/.test(t) ? t : ""; },
  taken: (records, dateKey, timeKey, date, time, extra) => records.filter(r => r.status !== "Cancelled" && r.data[dateKey] === date && r.data[timeKey] === time && (!extra || Object.entries(extra).every(([k, v]) => r.data[k] === v))).length,
  find(records, ref, phone) {
    const p = logic.phone(phone), r = String(ref ?? "").trim().toUpperCase();
    return p && r ? records.find(x => x.ref === r && logic.phone(x.data.Phone) === p) || null : null;
  },
  total: (lines, byId) => lines.reduce((s, l) => s + (byId(l.id)?.price || 0) * l.q, 0),
  size(name) {
    const n = name.toLowerCase();
    const table = [[/2[- ]seat|2 seater/, "150 × 85 × 82 cm"], [/sofa/, "210 × 92 × 84 cm"], [/armchair|accent chair|lounge chair/, "78 × 80 × 84 cm"], [/stool/, "40 × 40 × 75 cm"], [/dining chair|chair/, "46 × 52 × 88 cm"],
      [/dining table/, "180 × 90 × 75 cm"], [/coffee table/, "100 × 60 × 40 cm"], [/nesting|side table/, "55 × 55 × 50 cm"], [/desk|study table/, "120 × 60 × 75 cm"], [/console/, "140 × 40 × 78 cm"], [/single bed/, "200 × 100 × 90 cm"], [/bed frame|queen|platform bed|upholstered bed/, "215 × 165 × 100 cm"],
      [/bookcase|bookshelf|shelf/, "90 × 35 × 180 cm"], [/wardrobe/, "100 × 55 × 200 cm"], [/tv|media/, "150 × 40 × 50 cm"], [/floor lamp/, "40 × 40 × 160 cm"], [/table lamp/, "30 × 30 × 48 cm"], [/pendant/, "35 cm across"], [/mirror/, "60 × 90 cm"]];
    return (table.find(([re]) => re.test(n)) || [, ""])[1];
  }
};

/* ---------- products and cart ---------- */
const products = () => S.products();
const byId = id => products().find(p => p.id === +id);
const rawCart = () => read(S.cartKey, []).filter(l => byId(l.id));
const lines = () => rawCart().map(l => ({ id: l.id, q: l.q ?? l.qty ?? 1, variant: S.variant ? S.variant(l, byId(l.id)) : "" }));
const wishIds = () => read(S.wishKey, []).filter(byId);
const cmpKey = S.id + "_compare";
const cmpIds = () => read(cmpKey, []).filter(byId);
const imgTag = (p, extra = "") => `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy" ${extra}>`;
const url = p => `product.html?id=${p.id}`;

let toastTimer;
function toast(msg) {
  let t = q("#sx-toast");
  if (!t) { t = document.createElement("div"); t.id = "sx-toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------- seed ---------- */
function seed() {
  const st = S.staff, room = S.showrooms;
  const d = n => Kit.isoDay(n);
  Kit.seed([
    { kind: "order", status: "Confirmed", data: { Items: S.sample[0], Total: inr(S.sample[1]), Name: "Anjali Menon", Phone: "00000 00001", Method: "Home delivery", Address: "Edappally, Kochi", "PIN code": "682024", "Delivery date": d(4), "Delivery slot": SLOTS[0], Payment: "Pay on delivery" } },
    { kind: "visit", status: "New", data: { Type: "Design consultation at showroom", Showroom: room[0].name, With: st[0].name, "Visit date": d(2), "Visit time": "12:00", Room: "Living room", Name: "Arun Kumar", Phone: "00000 00002" } },
    { kind: "order", status: "New", data: { Items: S.sample[2], Total: inr(S.sample[3]), Name: "Farah Sheikh", Phone: "00000 00003", Method: "Collect from showroom", Showroom: room[0].name, "Delivery date": d(3), "Delivery slot": SLOTS[1], Payment: "Pay at showroom" } },
    { kind: "visit", status: "Confirmed", data: { Type: "Showroom visit", Showroom: room[1].name, With: st[1].name, "Visit date": d(1), "Visit time": "15:30", Room: "Bedroom", Name: "Deepak Raj", Phone: "00000 00004" } },
    { kind: "order", status: "Completed", data: { Items: S.sample[4], Total: inr(S.sample[5]), Name: "Latha Iyer", Phone: "00000 00005", Method: "Home delivery", Address: "R S Puram, Coimbatore", "PIN code": "641002", "Delivery date": d(-6), "Delivery slot": SLOTS[2], Payment: "Pay on delivery" } }
  ]);
}

/* ---------- zoom ---------- */
const VIEWS = [{ o: "50% 50%", s: 1, label: "Full view" }, { o: "35% 40%", s: 1.7, label: "Detail, left" }, { o: "70% 75%", s: 1.7, label: "Detail, right" }];
function zoom(src, alt, start = 0) {
  let i = start, on = false;
  const box = document.createElement("div");
  box.className = "sx-zoom"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Image viewer");
  box.innerHTML = `<div class="sx-zbar"><span></span><button type="button" data-z="x">Close</button></div><div class="sx-stage"><img src="${src}" alt="${esc(alt)}" draggable="false"></div><div class="sx-zbar"><button type="button" data-z="p">Previous</button><button type="button" data-z="t">Zoom in</button><button type="button" data-z="n">Next</button></div>`;
  const back = document.activeElement, img = q("img", box), stage = q(".sx-stage", box);
  const paint = () => {
    const v = VIEWS[i];
    img.style.transformOrigin = v.o; img.style.transform = `scale(${on ? v.s * 2.2 : v.s})`;
    q("span", box).textContent = `${v.label}, ${i + 1} of ${VIEWS.length}`;
    q('[data-z="t"]', box).textContent = on ? "Zoom out" : "Zoom in";
    stage.classList.toggle("in", on);
  };
  const close = () => { box.remove(); document.removeEventListener("keydown", key); document.body.style.overflow = ""; back?.focus?.(); };
  const step = d => { i = (i + d + VIEWS.length) % VIEWS.length; on = false; paint(); };
  const key = e => {
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "Tab") { const b = qa("button", box); const k = b.indexOf(document.activeElement); e.preventDefault(); b[(k + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); }
  };
  const pan = e => { if (!on) return; const r = stage.getBoundingClientRect(); const x = Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100)), y = Math.min(100, Math.max(0, (e.clientY - r.top) / r.height * 100)); img.style.transformOrigin = `${x}% ${y}%`; };
  box.onclick = e => { const z = e.target.closest("[data-z]")?.dataset.z; if (z === "x") close(); if (z === "p") step(-1); if (z === "n") step(1); if (z === "t") { on = !on; paint(); } };
  stage.onclick = e => { on = !on; paint(); pan(e); };
  stage.onpointermove = pan;
  document.addEventListener("keydown", key); document.body.style.overflow = "hidden"; document.body.append(box); paint(); q('[data-z="x"]', box).focus();
}

/* ---------- product page ---------- */
function productPage() {
  const p = byId(params.get("id")) || products()[0];
  const info = q(S.pdp.info);
  if (!info || !p) return;
  qa(S.pdp.gallery).forEach(g => { g.classList.add("sx-zoomable"); g.addEventListener("click", e => { const fig = e.target.closest(".g") || g; const all = fig.parentElement === g ? qa(".g", g) : []; zoom(p.img, p.name, Math.max(0, Math.min(2, all.indexOf(fig)))); }); });
  const zb = document.createElement("button");
  zb.type = "button"; zb.className = "sx-zoombtn"; zb.textContent = "Zoom photos"; zb.onclick = () => zoom(p.img, p.name);
  const specs = [["Category", p.catName], ["Brand", p.brand], ["Material", p.material], ["Size (W × D × H)", logic.size(p.name)], ["Choices", p.choices]].filter(r => r[1]);
  const block = document.createElement("div");
  block.className = "sx-pdp";
  block.innerHTML = `<form class="sx-pin" novalidate><label for="sx-pin">Check delivery to your PIN code</label><div><input id="sx-pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" value="${esc(read("sx_pin", ""))}" placeholder="e.g. 560038"><button>Check</button></div><p role="status"></p></form>
    <dl class="sx-specs">${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <p class="sx-note">Sizes and specifications are sample figures for this demo.</p>
    <div class="sx-row">${S.compare ? `<button type="button" class="sx-btn sx-line" data-sxcmp="${p.id}" aria-pressed="false">Compare</button>` : ""}<a class="sx-btn sx-line" href="visit.html?product=${p.id}">See it in a showroom</a></div>`;
  info.append(block);
  block.prepend(zb);
  const form = q("form", block);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const r = logic.pin(q("input", form).value, S.delivery, p.price), out = q("p", form);
    out.textContent = r.msg; out.dataset.ok = r.ok ? "1" : "0";
    if (r.ok) write("sx_pin", r.pin);
  });
}

/* ---------- compare ---------- */
function toggleCompare(id) {
  let ids = cmpIds();
  if (ids.includes(id)) ids = ids.filter(x => x !== id);
  else if (ids.length >= 3) return toast("Compare holds 3 items. Remove one first.");
  else ids = [...ids, id];
  write(cmpKey, ids); paintCompare();
  if (document.body.dataset.page === "compare") pages.compare();
}
function paintCompare() {
  const ids = cmpIds();
  qa("[data-sxcmp]").forEach(b => { const on = ids.includes(+b.dataset.sxcmp); b.setAttribute("aria-pressed", String(on)); if (!b.dataset.fixed) b.textContent = on ? "Comparing" : "Compare"; });
  let tray = q("#sx-tray");
  if (!ids.length || document.body.dataset.page === "compare") { tray?.remove(); document.body.classList.remove("sx-has-tray"); return; }
  if (!tray) { tray = document.createElement("div"); tray.id = "sx-tray"; document.body.append(tray); }
  document.body.classList.add("sx-has-tray");
  tray.innerHTML = `<span>${ids.length} of 3 to compare</span><a class="sx-btn" href="compare.html">Compare now</a><button type="button" class="sx-link" data-sxclear>Clear</button>`;
}
function cardButtons() {
  if (!S.compare) return;
  const host = q("#plist"); if (!host) return;
  const add = () => {
    qa(".card", host).forEach(c => {
      if (q("[data-sxcmp]", c)) return;
      const id = +new URLSearchParams((q('a[href*="product.html?id="]', c)?.getAttribute("href") || "").split("?")[1]).get("id");
      if (!id) return;
      const b = document.createElement("button");
      b.type = "button"; b.className = "sx-cmp"; b.dataset.sxcmp = id; b.textContent = "Compare"; c.append(b);
    });
    paintCompare();
  };
  new MutationObserver(add).observe(host, { childList: true }); add();
}

/* ---------- pages ---------- */
const root = () => q("#sx");
const head = (title, text) => `<header class="sx-head"><h1>${esc(title)}</h1>${text ? `<p>${esc(text)}</p>` : ""}</header>`;
const empty = (msg, href = "shop.html", cta = "Browse the shop") => `<div class="sx-empty"><p>${esc(msg)}</p><a class="sx-btn" href="${href}">${esc(cta)}</a></div>`;
const field = (name, label, attrs = "", value = "") => `<label class="sx-field"><span>${esc(label)}</span><input name="${name}" ${attrs} value="${esc(value)}"></label>`;

const pages = {
  wishlist() {
    const list = wishIds().map(byId);
    root().innerHTML = head("Your wishlist", "Saved on this device. Send it to us on WhatsApp and we will keep the pieces ready for your visit.") +
      (list.length ? `<div class="sx-list">${list.map(p => `<article><a href="${url(p)}">${imgTag(p)}</a><div><a href="${url(p)}"><h2>${esc(p.name)}</h2></a><p>${esc(p.catName)}</p><b>${inr(p.price)}</b><div class="sx-row"><button type="button" class="sx-btn" data-add="${p.id}">Add to cart</button><button type="button" class="sx-btn sx-line" data-unwish="${p.id}">Remove</button></div></div></article>`).join("")}</div>
      <div class="sx-row"><a class="sx-btn sx-line" target="_blank" rel="noopener" href="${esc(Kit.waUrl(`Hello ${S.name}, my list:\n${list.map(p => `${p.name} (${inr(p.price)})`).join("\n")}`))}">Send list on WhatsApp</a><a class="sx-btn" href="visit.html">Book a showroom visit</a></div>` : empty("Nothing saved yet. Tap the heart on any piece to keep it here."));
  },
  compare() {
    const list = cmpIds().map(byId);
    const rows = [["Price", p => inr(p.price)], ["Saving", p => p.was ? inr(p.was - p.price) : "None"], ["Category", p => p.catName], ["Brand", p => p.brand], ["Material", p => p.material], ["Size (sample)", p => logic.size(p.name)], ["Choices", p => p.choices], ["About", p => p.desc]]
      .filter(([, f]) => list.some(p => f(p)));
    root().innerHTML = head("Compare", "Up to three pieces side by side.") + (list.length ? `<div class="sx-scroll"><table class="sx-compare"><thead><tr><th></th>${list.map(p => `<th><a href="${url(p)}">${imgTag(p)}<span>${esc(p.name)}</span></a><button type="button" class="sx-link" data-sxcmp="${p.id}" data-fixed="1">Remove</button></th>`).join("")}</tr></thead><tbody>${rows.map(([k, f]) => `<tr><th scope="row">${k}</th>${list.map(p => `<td>${esc(f(p) || "Not listed")}</td>`).join("")}</tr>`).join("")}<tr><th scope="row">Buy</th>${list.map(p => `<td><button type="button" class="sx-btn" data-add="${p.id}">Add to cart</button></td>`).join("")}</tr></tbody></table></div>` : empty("Choose Compare on up to three products, then come back here."));
  },
  checkout() {
    const host = root();
    if (!lines().length) { host.innerHTML = head("Checkout") + empty("Your cart is empty."); return; }
    let step = 0;
    const data = { method: "delivery", pin: read("sx_pin", ""), pay: "" };
    const names = ["Cart", "Details", "Slot", "Confirm"];
    const sub = () => logic.total(lines(), byId);
    const rate = () => data.method === "delivery" ? logic.pin(data.pin, S.delivery, sub()) : null;
    const lead = () => data.method === "delivery" ? (rate().days || 5) : 2;
    const fee = () => data.method === "delivery" ? rate().fee || 0 : 0;
    const summary = () => `<aside class="sx-summary"><h2>Order summary</h2><ul>${lines().map(l => { const p = byId(l.id); return `<li>${imgTag(p)}<span>${esc(p.name)}<small>${esc([l.variant, `Qty ${l.q}`].filter(Boolean).join(" · "))}</small></span><b>${inr(p.price * l.q)}</b></li>`; }).join("")}</ul>
      <dl><div><dt>Subtotal</dt><dd>${inr(sub())}</dd></div><div><dt>Delivery</dt><dd>${data.method === "pickup" ? "Collect, no charge" : rate().ok ? (fee() ? inr(fee()) : "Free") : "Enter PIN code"}</dd></div><div class="sx-total"><dt>Total</dt><dd>${inr(sub() + fee())}</dd></div></dl>
      <p class="sx-note">No online payment. Nothing is charged here.</p></aside>`;
    const steps = [
      () => `<h2>Your cart</h2><ul class="sx-cart">${rawCart().map((l, i) => { const p = byId(l.id), n = l.q ?? l.qty; return `<li>${imgTag(p)}<div><a href="${url(p)}">${esc(p.name)}</a><small>${esc(lines()[i].variant)}</small><div class="sx-qty"><button type="button" data-qty="${i}" data-d="-1" aria-label="One less ${esc(p.name)}">−</button><span>${n}</span><button type="button" data-qty="${i}" data-d="1" aria-label="One more ${esc(p.name)}">+</button><button type="button" class="sx-link" data-qty="${i}" data-d="-99">Remove</button></div></div><b>${inr(p.price * n)}</b></li>`; }).join("")}</ul>`,
      () => `<h2>Where should it go?</h2>
        <fieldset class="sx-choice"><legend>Method</legend><label><input type="radio" name="method" value="delivery" ${data.method === "delivery" ? "checked" : ""}> Home delivery</label><label><input type="radio" name="method" value="pickup" ${data.method === "pickup" ? "checked" : ""}> Collect from showroom</label></fieldset>
        <div class="sx-grid">${field("name", "Full name", 'required autocomplete="name"', data.name)}${field("phone", "Mobile number", 'required type="tel" autocomplete="tel" inputmode="tel"', data.phone)}</div>
        ${data.method === "delivery" ? `${field("address", "House, street and area", 'required autocomplete="street-address"', data.address)}<div class="sx-grid">${field("town", "Town", 'required autocomplete="address-level2"', data.town)}${field("pin", "PIN code", 'required inputmode="numeric" maxlength="6" autocomplete="postal-code"', data.pin)}</div>
          <label class="sx-field"><span>Access</span><select name="access">${["Ground floor", "Upper floor with lift", "Upper floor, stairs only"].map(o => `<option${data.access === o ? " selected" : ""}>${o}</option>`).join("")}</select></label>`
          : `<label class="sx-field"><span>Showroom</span><select name="showroom">${S.showrooms.map(r => `<option${data.showroom === r.name ? " selected" : ""}>${esc(r.name)}</option>`).join("")}</select></label>`}`,
      () => `<h2>${data.method === "delivery" ? "Choose a delivery slot" : "When will you collect?"}</h2>
        ${field("date", "Date", `required type="date" min="${Kit.isoDay(lead())}" max="${Kit.isoDay(lead() + 30)}"`, data.date || "")}
        <fieldset class="sx-slots"><legend>Time</legend>${SLOTS.map(s => { const full = data.date && logic.taken(Kit.list("order"), "Delivery date", "Delivery slot", data.date, s) >= SLOT_CAP; return `<label class="${full ? "full" : ""}"><input type="radio" name="slot" value="${s}" ${full ? "disabled" : ""} ${data.slot === s && !full ? "checked" : ""}> <span>${s}${full ? " (full)" : ""}</span></label>`; }).join("")}</fieldset>`,
      () => `<h2>Payment and confirmation</h2>
        <fieldset class="sx-choice"><legend>Payment</legend>${(data.method === "delivery" ? ["Pay on delivery (cash or UPI)", "Pay at showroom before dispatch"] : ["Pay at showroom"]).map((o, i) => `<label><input type="radio" name="pay" value="${o}" ${data.pay === o || (!i && data.method === "pickup") || (!i && !data.pay) ? "checked" : ""}> ${o}</label>`).join("")}</fieldset>
        <dl class="sx-review">${[["Name", data.name], ["Mobile", data.phone], data.method === "delivery" ? ["Deliver to", `${data.address}, ${data.town} ${data.pin}`] : ["Collect from", data.showroom], ["When", `${Kit.day(data.date)}, ${data.slot}`]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <label class="sx-check"><input type="checkbox" name="agree" required> I understand this is an order request. The store will call to confirm stock and date.</label>`
    ];
    const draw = (focus) => {
      host.innerHTML = head("Checkout", "Four short steps. You pay on delivery or at the showroom.") +
        `<ol class="sx-steps">${names.map((n, i) => `<li ${i === step ? 'aria-current="step"' : ""} class="${i < step ? "done" : i === step ? "on" : ""}"><span>${i + 1}</span>${n}</li>`).join("")}</ol>
        <div class="sx-checkout"><form novalidate>${steps[step]()}<p class="sx-error" role="alert"></p><div class="sx-row">${step ? '<button type="button" class="sx-btn sx-line" data-back>Back</button>' : '<a class="sx-btn sx-line" href="shop.html">Keep shopping</a>'}<button class="sx-btn">${step === 3 ? "Place order request" : "Continue"}</button></div></form>${summary()}</div>`;
      const form = q("form", host);
      const collect = () => new FormData(form).forEach((v, k) => { data[k] = String(v).trim(); });
      form.addEventListener("change", e => {
        collect();
        if (e.target.name === "method" || e.target.name === "pin" || e.target.name === "date") { const n = e.target.name; draw(); q(`[name="${n}"]`, host)?.focus(); }
      });
      q("[data-back]", form)?.addEventListener("click", () => { collect(); step--; draw(true); });
      qa("[data-qty]", form).forEach(b => b.onclick = () => {
        const list = rawCart(), i = +b.dataset.qty, l = list[i], k = "qty" in l ? "qty" : "q";
        l[k] = Math.min(10, l[k] + +b.dataset.d); if (l[k] < 1) list.splice(i, 1);
        write(S.cartKey, list); location.reload();
      });
      form.addEventListener("submit", e => {
        e.preventDefault(); collect();
        const fail = (msg, name) => { q(".sx-error", form).textContent = msg; if (name) q(`[name="${name}"]`, form)?.focus(); };
        if (step === 1) {
          if (!data.name || data.name.length < 2) return fail("Enter your name.", "name");
          if (!logic.phone(data.phone)) return fail("Enter a 10-digit mobile number.", "phone");
          if (data.method === "delivery") {
            if (!data.address) return fail("Enter your address.", "address");
            if (!data.town) return fail("Enter your town.", "town");
            const r = rate(); if (!r.ok) return fail(r.msg, "pin");
            write("sx_pin", r.pin);
          } else data.showroom = data.showroom || S.showrooms[0].name;
          if (data.date && data.date < Kit.isoDay(lead())) { data.date = ""; data.slot = ""; }
        }
        if (step === 2) {
          if (!data.date || data.date < Kit.isoDay(lead()) || data.date > Kit.isoDay(lead() + 30)) return fail(`Pick a date from ${Kit.day(Kit.isoDay(lead()))} onwards, within a month.`, "date");
          if (!data.slot || logic.taken(Kit.list("order"), "Delivery date", "Delivery slot", data.date, data.slot) >= SLOT_CAP) return fail("Choose a free time slot.");
        }
        if (step < 3) { step++; return draw(true); }
        if (!form.agree.checked) return fail("Please tick the box to send the request.", "agree");
        const record = Kit.save("order", {
          Items: lines().map(l => `${byId(l.id).name} × ${l.q}${l.variant ? ` (${l.variant})` : ""}`).join("; "),
          Total: inr(sub() + fee()), Name: data.name, Phone: data.phone,
          Method: data.method === "delivery" ? "Home delivery" : "Collect from showroom",
          ...(data.method === "delivery" ? { Address: `${data.address}, ${data.town}`, "PIN code": data.pin, Access: data.access } : { Showroom: data.showroom }),
          "Delivery date": data.date, "Delivery slot": data.slot, Payment: data.pay
        });
        write(S.cartKey, []); qa(".js-ccount,#ccount,#cc").forEach(x => x.textContent = "");
        host.innerHTML = head("Order request sent", "Keep the reference number to check the status.") + `<div class="sx-done"><div></div><a class="sx-btn sx-line" href="track.html?ref=${record.ref}">Check order status</a></div>`;
        const slot = q(".sx-done>div", host), box = Kit.confirm(slot, record, { title: "Thank you, " + data.name, text: "We will call to confirm stock and the delivery slot.", again: "Back to the shop" });
        q("button", box).onclick = () => { location.href = "shop.html"; };
        window.scrollTo(0, 0);
      });
      if (focus) { const h = q("form h2", host); h.tabIndex = -1; h.focus({ preventScroll: true }); q(".sx-steps", host).scrollIntoView({ block: "start" }); }
    };
    draw();
  },
  track() {
    root().innerHTML = head("Order and visit status", "Enter the reference number and the mobile number used.") +
      `<form class="sx-card sx-track" novalidate><div class="sx-grid">${field("ref", "Reference (for example O1001)", "required autocapitalize=characters", params.get("ref") || "")}${field("phone", "Mobile number", 'required type="tel" inputmode="tel"')}</div><p class="sx-error" role="alert"></p><button class="sx-btn">Show status</button><p class="sx-note">To try the demo, use reference O1001 with mobile 00000 00001.</p></form><div id="sx-result" aria-live="polite"></div>`;
    const form = q("form", root());
    form.addEventListener("submit", e => {
      e.preventDefault();
      const r = logic.find(Kit.list(), form.ref.value, form.phone.value), out = q("#sx-result");
      q(".sx-error", form).textContent = r ? "" : "No record matches that reference and mobile number.";
      if (!r) { out.innerHTML = ""; return; }
      const flow = r.kind === "order" ? ["New", "Confirmed", "Dispatched", "Completed"] : ["New", "Confirmed", "Completed"];
      const label = { New: "Received", Confirmed: "Confirmed", Dispatched: r.data.Method === "Collect from showroom" ? "Ready to collect" : "Out for delivery", Completed: r.kind === "order" ? "Delivered" : "Visit done" };
      const at = flow.indexOf(r.status);
      out.innerHTML = `<div class="sx-card"><h2>${esc(r.ref)}: ${esc(r.status === "Cancelled" ? "Cancelled" : label[r.status] || r.status)}</h2>${r.status === "Cancelled" ? "<p>This request was cancelled. Call us if that is a mistake.</p>" : `<ol class="sx-progress">${flow.map((s, i) => `<li class="${i <= at ? "done" : ""}" ${i === at ? 'aria-current="step"' : ""}>${label[s]}</li>`).join("")}</ol>`}<dl class="sx-review">${Object.entries(r.data).filter(([k, v]) => v && !["Phone", "Name"].includes(k)).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(Kit.day(v))}</dd></div>`).join("")}</dl></div>`;
    });
  },
  visit() {
    const p = byId(params.get("product"));
    root().innerHTML = head(S.visit.title, S.visit.text) +
      `<div class="sx-visit"><form class="sx-card" novalidate>
        <fieldset class="sx-choice"><legend>What would you like?</legend>${["Showroom visit", "Design consultation at showroom", "Home visit by a designer", "Video call"].map((t, i) => `<label><input type="radio" name="Type" value="${t}" ${(params.get("type") === "design" ? i === 1 : i === 0) ? "checked" : ""}> ${t}</label>`).join("")}</fieldset>
        <label class="sx-field"><span>Showroom</span><select name="Showroom">${S.showrooms.map(r => `<option>${esc(r.name)}</option>`).join("")}</select></label>
        <fieldset class="sx-people"><legend>Who would you like to meet?</legend>${S.staff.map((s, i) => `<label><input type="radio" name="With" value="${esc(s.name)}" ${i ? "" : "checked"}><img src="${s.img}" alt="${esc(s.name)}, ${esc(s.role)}"><span><b>${esc(s.name)}</b><small>${esc(s.role)}</small></span></label>`).join("")}</fieldset>
        ${field("date", "Date", `required type="date" min="${Kit.isoDay(1)}" max="${Kit.isoDay(45)}"`)}
        <fieldset class="sx-slots"><legend>Time</legend><div data-times></div></fieldset>
        <div class="sx-grid"><label class="sx-field"><span>Room you are planning</span><select name="Room">${["Living room", "Bedroom", "Dining", "Study", "Whole home"].map(o => `<option>${o}</option>`).join("")}</select></label><label class="sx-field"><span>Rough budget</span><select name="Budget">${["Not sure yet", "Under ₹50,000", "₹50,000 to ₹2 lakh", "Above ₹2 lakh"].map(o => `<option>${o}</option>`).join("")}</select></label></div>
        <div class="sx-grid">${field("name", "Your name", 'required autocomplete="name"')}${field("phone", "Mobile number", 'required type="tel" autocomplete="tel" inputmode="tel"')}</div>
        ${field("notes", "Anything we should know (optional)", 'maxlength="200"', p ? `I would like to see ${p.name}` : "")}
        <p class="sx-error" role="alert"></p><button class="sx-btn">Request this time</button></form>
        <aside><h2>Our showrooms</h2>${S.showrooms.map(r => `<div class="sx-room"><b>${esc(r.name)}</b><span>${esc(r.area)}</span><span>Open daily, 10 am to 8 pm</span></div>`).join("")}<p class="sx-note">Demo: the people shown are stock photos with made-up names.</p></aside></div>`;
    const form = q("form", root()), times = q("[data-times]", form);
    const value = n => String(new FormData(form).get(n) || "").trim();
    const paint = () => {
      const date = value("date"), who = value("With"), chosen = value("time");
      times.innerHTML = VISIT_TIMES.map(t => { const full = date && logic.taken(Kit.list("visit"), "Visit date", "Visit time", date, t, { With: who }) > 0; return `<label class="${full ? "full" : ""}"><input type="radio" name="time" value="${t}" ${full ? "disabled" : ""} ${chosen === t && !full ? "checked" : ""}> <span>${t}${full ? " (booked)" : ""}</span></label>`; }).join("");
    };
    form.addEventListener("change", e => { if (["date", "With"].includes(e.target.name)) paint(); });
    paint();
    form.addEventListener("submit", e => {
      e.preventDefault();
      const fail = (msg, n) => { q(".sx-error", form).textContent = msg; if (n) form.querySelector(`[name="${n}"]`)?.focus(); };
      const date = value("date"), time = value("time");
      if (!date || date < Kit.isoDay(1) || date > Kit.isoDay(45)) return fail("Choose a date from tomorrow onwards.", "date");
      if (!time || logic.taken(Kit.list("visit"), "Visit date", "Visit time", date, time, { With: value("With") })) return fail("Choose a free time.");
      if (value("name").length < 2) return fail("Enter your name.", "name");
      if (!logic.phone(value("phone"))) return fail("Enter a 10-digit mobile number.", "phone");
      fail("");
      const record = Kit.save("visit", { Type: value("Type"), Showroom: value("Showroom"), With: value("With"), "Visit date": date, "Visit time": time, Room: value("Room"), Budget: value("Budget"), Name: value("name"), Phone: value("phone"), Notes: value("notes") });
      const box = Kit.confirm(form, record, { title: "Time requested", text: "We will call to confirm. Keep the reference number." });
      q("button", box).addEventListener("click", () => { form.reset(); paint(); });
    });
  },
  help() {
    const d = S.delivery;
    root().innerHTML = head("Help", "Delivery, returns, care and how to reach us.") + `<div class="sx-help">
      <section id="delivery"><h2>Delivery charges</h2><div class="sx-scroll"><table><thead><tr><th>Area (PIN starts)</th><th>Time</th><th>Charge</th></tr></thead><tbody>
        <tr><td>Bengaluru (560 to 562)</td><td>About 3 days</td><td>${inr(d.local)}</td></tr><tr><td>Kerala and Tamil Nadu</td><td>About 5 days</td><td>${inr(d.region)}</td></tr><tr><td>Rest of Karnataka, Telangana, Andhra</td><td>About 8 days</td><td>${inr(d.far)}</td></tr></tbody></table></div>
        <p>${d.free ? `Delivery is free above ${inr(d.free)} in Bengaluru, Kerala and Tamil Nadu. ` : ""}Elsewhere, collect from a showroom. These are sample rates.</p></section>
      <section id="payment"><h2>Payment</h2><p>No payment is taken on this site. Pay on delivery by cash or UPI, or pay at the showroom.</p></section>
      <section id="returns"><h2>Returns</h2><p>${esc(S.returns)}</p></section>
      <section id="care"><h2>Assembly and care</h2><p>${esc(S.care)}</p></section>
      <section id="about"><h2>About ${esc(S.name)}</h2><p>${esc(S.about)}</p></section>
      <section id="contact"><h2>Showrooms and contact</h2>${S.showrooms.map(r => `<p><b>${esc(r.name)}</b><br>${esc(r.area)}</p>`).join("")}<p><a href="tel:+910000000000">Call 00000 00000</a><br><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p><div class="sx-row"><a class="sx-btn" href="visit.html">Book a visit</a><a class="sx-btn sx-line" href="track.html">Order status</a></div></section></div>`;
    if (location.hash) q(location.hash)?.scrollIntoView();
  },
  owner() {
    Kit.owner(root(), { title: `${S.name}: orders and visits`, summary: list => `<div><b>${list.filter(r => r.kind === "order" && r.status !== "Cancelled").length}</b><span>Orders</span></div><div><b>${list.filter(r => r.kind === "visit" && r.status !== "Cancelled" && r.data["Visit date"] >= Kit.isoDay()).length}</b><span>Visits ahead</span></div>` });
  }
};

/* ---------- chrome on every page ---------- */
const ic = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = { menu: ic('<path d="M4 7h16M4 12h16M4 17h16"/>'), call: ic('<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>'), chat: ic('<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>'), cart: ic('<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>') };
function chrome() {
  const page = document.body.dataset.page;
  const links = [["index.html", "Home"], ["shop.html", "Shop all"], ...S.categories().map(c => [`shop.html?cat=${c.id}`, c.name]), ["wishlist.html", "Wishlist"], ...(S.compare ? [["compare.html", "Compare"]] : []), ["visit.html", "Book a visit"], ["track.html", "Order status"], ["help.html", "Help and contact"]];
  const foot = document.createElement("div");
  foot.className = "sx-foot";
  foot.innerHTML = `<nav aria-label="Store services"><a href="visit.html">Book a visit</a><a href="track.html">Order status</a><a href="wishlist.html">Wishlist</a><a href="help.html">Help and contact</a><a href="owner.html">Owner view</a></nav>
    <p>Call <a href="tel:+910000000000">00000 00000</a> · <a href="${esc(Kit.waUrl(`Hello ${S.name}`))}" target="_blank" rel="noopener">WhatsApp</a> · <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
    <p>Demo website. ${esc(S.name)} is a made-up business. Photos are representative stock images; people shown are models.</p>`;
  document.body.append(foot);
  const bar = document.createElement("nav");
  bar.className = "sx-bar"; bar.setAttribute("aria-label", "Quick actions");
  bar.innerHTML = `<button type="button" data-menu aria-expanded="false">${ICONS.menu}<span>Menu</span></button><a href="tel:+910000000000">${ICONS.call}<span>Call</span></a><a href="${esc(Kit.waUrl(`Hello ${S.name}`))}" target="_blank" rel="noopener">${ICONS.chat}<span>WhatsApp</span></a>${page === "checkout" ? `<a href="visit.html" class="main">${ICONS.cart}<span>Visit</span></a>` : `<a href="checkout.html" class="main">${ICONS.cart}<span>Checkout</span></a>`}`;
  const menu = document.createElement("div");
  menu.className = "sx-menu"; menu.hidden = true; menu.setAttribute("role", "dialog"); menu.setAttribute("aria-label", "Menu");
  menu.innerHTML = `<div><button type="button" data-close>Close</button><form action="shop.html" role="search"><input name="q" aria-label="Search products" placeholder="Search"><button>Search</button></form><nav>${links.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join("")}</nav></div>`;
  document.body.append(menu, bar);
  const btn = q("[data-menu]", bar);
  const show = on => { menu.hidden = !on; btn.setAttribute("aria-expanded", String(on)); if (on) q("[data-close]", menu).focus(); };
  btn.onclick = () => show(menu.hidden);
  qa("[data-sxmenu]").forEach(b => { b.onclick = () => show(true); });
  menu.onclick = e => { if (e.target === menu || e.target.closest("[data-close]")) { show(false); btn.focus(); } };
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { show(false); btn.focus(); } });
  qa('[aria-label="Wishlist"]').forEach(b => b.addEventListener("click", () => { location.href = "wishlist.html"; }));
  if (page === "checkout") qa('#cbtn,.js-opencart').forEach(b => b.addEventListener("click", e => { e.preventDefault(); e.stopImmediatePropagation(); q(".sx-summary")?.scrollIntoView(); }, true));
}

window.SX = { logic, zoom };
if (typeof document === "undefined") return;
Kit.init({ id: S.id, name: S.name, statuses: STATUSES });
seed();
const page = document.body.dataset.page;
if (page === "owner") return pages.owner();
chrome();
if (pages[page]) pages[page]();
if (page === "product") productPage();
if (page === "shop") cardButtons();
document.addEventListener("click", e => {
  const c = e.target.closest("[data-sxcmp]"), u = e.target.closest("[data-unwish]");
  if (c) { e.preventDefault(); toggleCompare(+c.dataset.sxcmp); }
  if (e.target.closest("[data-sxclear]")) { write(cmpKey, []); paintCompare(); }
  if (u) { write(S.wishKey, read(S.wishKey, []).filter(x => x !== +u.dataset.unwish)); location.reload(); }
});
paintCompare();
})();
