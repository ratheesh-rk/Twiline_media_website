(() => {
const NAME = "Chemparathi Jewellers";
const { IMG, inr, fine, byId, breakup, sizes, bag, wish, pin, SLOTS, RATE } = Jewel;
const esc = Kit.esc;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const page = document.body.dataset.page;

Jewel.init({
  id: "jewellery-wedding", name: NAME,
  seed: [
    { kind: "scheme", data: { Name: "Sample: Lakshmi N.", Phone: "00000 00000", "Monthly amount": inr(5000), "Sample total to buy": inr(58750), Area: "Ollur" } },
    { kind: "custom", data: { Name: "Sample: Joseph K.", Phone: "00000 00000", Piece: "Bangles", Purity: "22K", Grams: "40", Design: "Six plain bangles for a wedding" } }
  ]
});

const FLOWER = '<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="currentColor">' + [0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} 20 20)" d="M20 19C12 14 12 4 17 3c2 0 2 2 3 2s1-2 3-2c5 1 5 11-3 16z"/>`).join("") + '</g><circle cx="20" cy="20" r="3.4" fill="#e8b84b"/></svg>';
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const I = {
  search: icon("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16.5 16.5 21 21"),
  heart: icon("M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11z"),
  bag: icon("M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"),
  menu: icon("M4 7h16M4 12h16M4 17h16")
};

/* header and footer */
const NAV = [["index.html", "Home"], ["shop.html", "All jewellery"], ["shop.html?cat=necklaces", "Necklaces"], ["shop.html?cat=earrings", "Earrings"], ["shop.html?cat=bangles", "Bangles"], ["shop.html?cat=rings", "Rings"], ["shop.html?cat=coins", "Coins"], ["bridal.html", "Bridal sets"], ["savings.html", "Gold savings"], ["custom.html", "Custom order"], ["appointment.html", "Book a visit"]];
const cat = new URLSearchParams(location.search).get("cat");
const here = h => h === (page === "shop" && cat ? `shop.html?cat=${cat}` : `${page}.html`);
$("#top").innerHTML = `
<p class="strip"><span>Wedding season offer: a bonus on our <a href="savings.html">11 month gold savings plan</a></span><span class="rate">Sample 22K rate today ${inr(RATE["22K"])} per gram</span></p>
<div class="bar wrap">
  <button type="button" class="menu" aria-expanded="false" aria-controls="nav">${I.menu}<span>Menu</span></button>
  <form class="search" action="shop.html" role="search"><label class="sr" for="sq">Search jewellery</label><input id="sq" type="search" name="q" placeholder="Search jewellery"><button type="submit" aria-label="Search">${I.search}</button></form>
  <a class="logo" href="index.html">${FLOWER}<span><b>Chemparathi</b><small>Jewellers, Thrissur</small></span></a>
  <div class="tools">
    <a href="shop.html?wish=1">${I.heart}<span>Saved</span><em id="wishn"></em></a>
    <a href="bag.html">${I.bag}<span>Bag</span><em id="bagn"></em></a>
  </div>
</div>
<nav id="nav" aria-label="Main"><ul class="wrap">${NAV.map(([h, t]) => `<li><a href="${h}"${here(h) ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul></nav>`;
$(".menu").onclick = e => { const open = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", open); };

$("#foot").innerHTML = `
<div class="wrap cols">
  <div><p class="logo light">${FLOWER}<span><b>Chemparathi</b><small>Jewellers, Thrissur</small></span></p><p>Wedding jewellery in gold and diamond for the bride and the family.</p></div>
  <div><h2>Shop</h2><a href="shop.html">All jewellery</a><a href="bridal.html">Bridal sets</a><a href="custom.html">Custom order</a><a href="savings.html">Gold savings scheme</a></div>
  <div><h2>Help</h2><a href="appointment.html">Book a visit</a><a href="bag.html#track">Track an order</a><a href="owner.html">Owner view (demo)</a></div>
  <div><h2>Showroom</h2><p>Sample: Round South, Thrissur district<br>Every day, 10:00 am to 8:00 pm<br>Phone 00000 00000</p><a class="btn gold" href="${esc(Kit.waUrl(`Hello ${NAME}, I have a question.`))}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
</div>
<p class="legal wrap">Demo website for a made-up business. Prices, gold rate, offers, delivery times and scheme terms are samples. BIS hallmark details go here.</p>`;

const badges = () => {
  $("#bagn").textContent = bag.count() || "";
  $("#wishn").textContent = wish.list().filter(p => p.grams).length || "";
};

let toastTimer;
const toast = (msg, href, label) => {
  let t = $(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.innerHTML = `<span>${esc(msg)}</span>${href ? `<a href="${href}">${label}</a>` : ""}`;
  t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 4000);
};

const catName = c => c === "coins" ? "Gold coin" : c[0].toUpperCase() + c.slice(1, -1);
const card = p => `<article class="item">
  <div class="pic"><a href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${IMG(p.img)}" alt="" loading="lazy"></a>
  <button type="button" class="heart" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save ${esc(p.name)}">${I.heart}</button></div>
  <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
  <p class="meta">${p.purity.replace(" coin", "")} gold, ${p.grams} g</p>
  <p class="price">${inr(p.price)}</p>
  ${sizes(p.cat).length ? `<a class="add" href="product.html?id=${p.id}">Choose size</a>` : `<button type="button" class="add" data-add="${p.id}">Add to bag</button>`}
</article>`;

document.addEventListener("click", e => {
  const w = e.target.closest("[data-wish]"), a = e.target.closest("[data-add]");
  if (w) { const on = wish.toggle(w.dataset.wish); $$(`[data-wish="${w.dataset.wish}"]`).forEach(b => b.setAttribute("aria-pressed", on)); toast(on ? "Saved to your list" : "Removed from your list", on ? "shop.html?wish=1" : "", "View saved"); }
  if (a) { bag.add(a.dataset.add); toast(`${byId(a.dataset.add).name} added to bag`, "bag.html", "View bag"); }
});
addEventListener("jewel:change", badges);
badges();

const pages = {
  index() {
    $("#picks").innerHTML = ["n1", "n7", "e2", "b2", "n3", "e1", "b1", "r6"].map(id => card(byId(id))).join("");
    const t = plan(5000);
    $("#teaser").innerHTML = `<div><dt>Each month</dt><dd>${inr(5000)}</dd></div><div><dt>You pay in 11 months</dt><dd>${inr(t.paid)}</dd></div><div><dt>Sample bonus</dt><dd>${inr(t.bonus)}</dd></div><div class="big"><dt>You can buy for</dt><dd>${inr(t.value)}</dd></div>`;
    const slides = $$(".slide"), dots = $$(".dots button"), hero = $(".hero");
    let at = 0, held = false;
    const go = n => { at = n; slides.forEach((s, i) => { s.classList.toggle("on", i === n); s.inert = i !== n; }); dots.forEach((d, i) => d.setAttribute("aria-current", i === n)); };
    dots.forEach((d, i) => d.onclick = () => { held = true; go(i); });
    hero.onmouseenter = () => held = true; hero.onmouseleave = () => held = false;
    hero.addEventListener("focusin", () => held = true);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (!held && !document.hidden) go((at + 1) % slides.length); }, 6000);
  },

  shop() {
    const f = $("#filters"), names = ["q", "cat", "style", "occ", "purity", "max", "sort"];
    const fill = (name, values) => f.elements[name].insertAdjacentHTML("beforeend", [...new Set(values)].map(v => `<option>${v}</option>`).join(""));
    fill("style", fine.map(p => p.style)); fill("occ", fine.map(p => p.occasion)); fill("purity", fine.map(p => p.purity));
    const qs = new URLSearchParams(location.search);
    names.forEach(n => { const el = f.elements[n]; el.value = qs.get(n) || ""; if (el.selectedIndex === -1) el.value = ""; });
    f.elements.wish.checked = qs.get("wish") === "1";
    const draw = () => {
      const v = Object.fromEntries(names.map(n => [n, f.elements[n].value.trim()])), saved = f.elements.wish.checked;
      const words = v.q.toLowerCase().split(/\s+/).filter(Boolean);
      const list = fine.filter(p => {
        const text = `${p.name} ${p.cat} ${p.style} ${p.occasion} ${p.purity} ${p.tags.join(" ")}`.toLowerCase();
        return (!v.cat || p.cat === v.cat) && (!v.style || p.style === v.style) && (!v.occ || p.occasion === v.occ) && (!v.purity || p.purity === v.purity) && (!v.max || p.price <= +v.max) && (!saved || wish.has(p.id)) && words.every(w => text.includes(w));
      });
      const by = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, light: (a, b) => a.grams - b.grams, heavy: (a, b) => b.grams - a.grams }[v.sort];
      if (by) list.sort(by);
      $("#results").innerHTML = list.map(card).join("");
      $("#count").textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
      $("#empty").hidden = !!list.length;
      const out = new URLSearchParams(Object.entries(v).filter(([, x]) => x));
      if (saved) out.set("wish", "1");
      history.replaceState(null, "", out.size ? `?${out}` : location.pathname);
    };
    f.oninput = draw;
    f.onsubmit = e => e.preventDefault();
    $("#clear").onclick = () => { names.forEach(n => f.elements[n].value = ""); f.elements.wish.checked = false; draw(); };
    addEventListener("jewel:change", () => { if (f.elements.wish.checked) draw(); });
    draw();
  },

  product() {
    const p = fine.find(x => x.id === new URLSearchParams(location.search).get("id")), root = $("#product");
    if (!p) {
      root.innerHTML = `<div class="empty"><h1>We could not find that piece</h1><p>It may have been sold or the link is wrong.</p><a class="btn" href="shop.html">See all jewellery</a></div>`;
      $("#related-wrap").hidden = true; return;
    }
    document.title = `${p.name} | ${NAME}`;
    const b = breakup(p), sz = sizes(p.cat), coin = p.cat === "coins";
    root.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="shop.html?cat=${p.cat}">${p.cat === "coins" ? "Gold coins" : p.cat[0].toUpperCase() + p.cat.slice(1)}</a> / <span>${esc(p.name)}</span></nav>
    <div class="pdp">
      <figure><button type="button" class="zoom" aria-pressed="false" aria-label="Zoom photo"><img src="${IMG(p.img)}" alt="${esc(p.name)}"></button><figcaption>${coin ? "Photo is a stand-in for the coin." : "Press the photo to zoom."}</figcaption></figure>
      <div>
        <h1>${esc(p.name)}</h1>
        <p class="meta">${p.purity.replace(" coin", "")} gold, ${p.grams} g, ${esc(p.style)} ${catName(p.cat).toLowerCase()}</p>
        <p class="price big">${inr(p.price)}</p>
        <table class="breakup"><caption>Price break-up</caption>
          <tr><th scope="row">Gold, ${p.grams} g at ${inr(RATE[p.purity])}</th><td>${inr(b.gold)}</td></tr>
          <tr><th scope="row">Making, ${p.making}%</th><td>${inr(b.making)}</td></tr>
          ${p.stone ? `<tr><th scope="row">Stones</th><td>${inr(b.stone)}</td></tr>` : ""}
          <tr><th scope="row">GST 3%</th><td>${inr(b.gst)}</td></tr>
          <tr class="sumrow"><th scope="row">Total</th><td>${inr(b.total)}</td></tr>
        </table>
        ${sz.length ? `<fieldset class="sizes"><legend>${p.cat === "rings" ? "Ring size" : "Bangle size"}</legend>${sz.map(s => `<label><input type="radio" name="size" value="${s}"><span>${s}</span></label>`).join("")}</fieldset><p class="err" id="sizeerr" role="alert"></p>` : ""}
        <div class="buy"><button type="button" class="btn" id="add">Add to bag</button>
        <button type="button" class="btn line save" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}">${I.heart} Save</button></div>
        <form class="pin" id="pinform"><label for="pin">Check delivery to your PIN code</label><div><input id="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code"><button type="submit" class="btn line">Check</button></div><p class="hint" role="status" id="pinout"></p></form>
        <p class="links"><a href="appointment.html?see=${p.id}">See it at the showroom</a><a href="${esc(Kit.waUrl(`Hello ${NAME}, is ${p.name} (${p.grams} g) available?`))}" target="_blank" rel="noopener">Ask on WhatsApp</a></p>
        <p class="hint">BIS hallmark details go here.</p>
      </div>
    </div>`;
    const z = $(".zoom");
    z.onclick = e => {
      const on = z.getAttribute("aria-pressed") !== "true", r = z.getBoundingClientRect();
      z.setAttribute("aria-pressed", on);
      $("img", z).style.transformOrigin = e.detail ? `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%` : "50% 50%";
    };
    $("#add").onclick = () => {
      const s = $("input[name=size]:checked");
      if (sz.length && !s) { $("#sizeerr").textContent = "Choose a size first."; $("input[name=size]").focus(); return; }
      if (sz.length) $("#sizeerr").textContent = "";
      bag.add(p.id, s ? s.value : ""); toast(`${p.name} added to bag`, "bag.html", "View bag");
    };
    $("#pinform").onsubmit = e => { e.preventDefault(); const r = pin($("#pin").value.trim()); $("#pinout").textContent = r.text; $("#pinout").classList.toggle("err", !r.ok); };
    const rel = fine.filter(x => x.id !== p.id).map(x => [x, (x.cat === p.cat ? 2 : 0) + (x.style === p.style ? 2 : 0) + (x.occasion === p.occasion ? 1 : 0)]).sort((a, c) => c[1] - a[1]).slice(0, 4);
    $("#related").innerHTML = rel.map(([x]) => card(x)).join("");
  },

  bag() {
    const form = $("#checkout"), radios = () => form.elements["Receive by"].value;
    let done = false;
    const draw = () => {
      const lines = bag.lines();
      $("#lines").innerHTML = lines.map((l, i) => `<li>
        <a href="product.html?id=${esc(l.id)}" tabindex="-1" aria-hidden="true"><img src="${IMG(l.p.img)}" alt=""></a>
        <div><h2><a href="product.html?id=${esc(l.id)}">${esc(l.p.name)}</a></h2><p class="meta">${l.p.grams ? `${l.p.grams} g` : ""}${l.size ? `, size ${esc(l.size)}` : ""}</p>
        <div class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="One less ${esc(l.p.name)}">-</button><span aria-label="Quantity">${+l.qty}</span><button type="button" data-i="${i}" data-d="1" aria-label="One more ${esc(l.p.name)}">+</button><button type="button" class="textbtn" data-i="${i}" data-d="0">Remove</button></div></div>
        <p class="price">${inr(l.p.price * l.qty)}</p></li>`).join("");
      $("#empty").hidden = !!lines.length || done;
      $("#total").innerHTML = lines.length ? `<span>Total, including GST</span><b>${inr(bag.totals().total)}</b>` : "";
      $("#checkout-wrap").hidden = !lines.length && !done;
    };
    $("#lines").onclick = e => {
      const btn = e.target.closest("[data-d]"); if (!btn) return;
      const l = bag.lines()[+btn.dataset.i], d = +btn.dataset.d;
      bag.set(l.id, l.size, d ? l.qty + d : 0);
      const next = $(`#lines [data-i="${btn.dataset.i}"][data-d="${d}"]`); next?.focus();
    };
    const sync = () => {
      const collect = radios() !== "Home delivery", code = form.elements.PIN.value;
      $("#addr").hidden = collect; form.elements.Address.disabled = collect;
      const r = code.length === 6 ? pin(code) : null;
      const bad = r && !r.ok && !collect;
      $("#pinmsg").textContent = !r ? "" : collect ? "You can collect from the showroom." : r.text;
      $("#pinmsg").classList.toggle("err", !!bad);
      form.elements.PIN.setCustomValidity(bad ? r.text : "");
    };
    form.oninput = form.onchange = sync;
    form.onsubmit = e => {
      e.preventDefault(); sync(); if (!form.reportValidity()) return;
      const data = {};
      for (const el of form.elements) if (el.name && !el.disabled && (el.type !== "radio" || el.checked)) data[el.name] = el.value.trim();
      done = true;
      const record = Jewel.placeOrder(data);
      if (!record) { done = false; return; }
      const box = Kit.confirm(form, record, { title: "Order request received", text: "Keep the reference to track it below. We call to confirm price and payment.", again: "Done" });
      $("button", box).addEventListener("click", () => { done = false; sync(); draw(); });
    };
    $("#trackform").onsubmit = e => {
      e.preventDefault();
      const t = e.target, r = Jewel.track(t.elements.ref.value, t.elements.phone.value);
      $("#trackout").innerHTML = r ? `<p><b>${esc(r.ref)}</b>: <span class="status">${esc(r.status)}</span></p><p>${esc(r.data.Items)}<br>${esc(r.data["Sample total"])}</p>` : `<p class="err">No order found with that reference and phone number.</p>`;
    };
    addEventListener("jewel:change", draw);
    addEventListener("storage", draw);
    sync(); draw();
  },

  bridal() {
    const SETS = [
      ["kerala", "Kerala bride", "An elakkathali, a mango pendant set, a choker, jimikkis and a set of vala.", ["n6", "n4", "n3", "e1", "b2"], "earring14", "Kerala bride in a red saree with gold jewellery", "56% 30%"],
      ["tamil", "Tamil bride", "Temple work: a kemp choker, a Lakshmi haram, Lakshmi jimikkis and ruby kadas.", ["n7", "n1", "e2", "b1"], "bride08", "Gold armlet and haram worn over a silk blouse", "50% 50%"],
      ["karnataka", "Karnataka bride", "A coin set, a ruby pearl haram, red kemp jimikkis and ruby panel bangles.", ["n9", "n2", "e5", "b3"], "bride01", "Gold waist belt worn over a silk saree", "50% 50%"]
    ];
    $("#sets").innerHTML = SETS.map(([key, name, text, ids, img, alt, pos]) => `<section class="set" id="${key}">
      <div class="setpic"><img src="${IMG(img)}" alt="${alt}" style="object-position:${pos}"></div>
      <form class="setbody" data-name="${name}"><h2>${name}</h2><p>${text}</p>
        <ul>${ids.map(byId).map(p => `<li><label class="check"><input type="checkbox" name="piece" value="${p.id}" checked><img src="${IMG(p.img)}" alt="" loading="lazy"><span class="sr">Include ${esc(p.name)}</span></label>
          <div><a href="product.html?id=${p.id}">${esc(p.name)}</a><small>${p.grams} g, ${inr(p.price)}</small></div>
          ${sizes(p.cat).length ? `<select data-size="${p.id}" aria-label="Size for ${esc(p.name)}"><option value="">Size</option>${sizes(p.cat).map(s => `<option>${s}</option>`).join("")}</select>` : ""}</li>`).join("")}</ul>
        <p class="settotal" aria-live="polite"></p><p class="err" role="alert"></p>
        <div class="buy"><button type="submit" class="btn">Add set to bag</button><a class="btn line" href="appointment.html?set=${key}">See it at the showroom</a></div>
      </form></section>`).join("");
    $$(".setbody").forEach(f => {
      const picked = () => $$("input[name=piece]:checked", f).map(i => byId(i.value));
      const sum = () => {
        const list = picked(), g = Math.round(list.reduce((s, p) => s + p.grams, 0) * 10) / 10;
        $(".settotal", f).innerHTML = `<span>${list.length} ${list.length === 1 ? "piece" : "pieces"}, <b>${g} g</b></span><strong>${inr(list.reduce((s, p) => s + p.price, 0))}</strong>`;
        $("button[type=submit]", f).disabled = !list.length;
      };
      f.onchange = () => { $(".err", f).textContent = ""; sum(); };
      f.onsubmit = e => {
        e.preventDefault();
        const list = picked(), size = p => $(`[data-size="${p.id}"]`, f)?.value || "";
        const missing = list.find(p => sizes(p.cat).length && !size(p));
        if (missing) { $(".err", f).textContent = `Choose a size for ${missing.name}.`; $(`[data-size="${missing.id}"]`, f).focus(); return; }
        list.forEach(p => bag.add(p.id, size(p)));
        toast(`${f.dataset.name} set added to bag`, "bag.html", "View bag");
      };
      sum();
    });
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  },

  savings() {
    const amt = $("#amt"), range = $("#range"), form = $("#scheme");
    const value = () => { const n = Math.round(+amt.value); return n >= 1000 && n <= 50000 ? n : 0; };
    const draw = () => {
      const m = value(), t = plan(m);
      $("#sum").innerHTML = m ? `<div><dt>You pay, 11 x ${inr(m)}</dt><dd>${inr(t.paid)}</dd></div><div><dt>Sample bonus, 75% of one month</dt><dd>${inr(t.bonus)}</dd></div><div class="big"><dt>You can buy jewellery for</dt><dd>${inr(t.value)}</dd></div><div><dt>About this much 22K gold</dt><dd>${(t.value / RATE["22K"]).toFixed(2)} g</dd></div>` : `<p class="err">Enter an amount from ₹1,000 to ₹50,000.</p>`;
      $$(".chips button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.a === m));
    };
    amt.oninput = () => { if (value()) range.value = value(); draw(); };
    range.oninput = () => { amt.value = range.value; draw(); };
    $$(".chips button").forEach(b => b.onclick = () => { amt.value = range.value = b.dataset.a; draw(); });
    $("#start").min = Kit.isoDay(0); $("#start").max = Kit.isoDay(90);
    form.addEventListener("submit", e => { if (!value()) { e.stopImmediatePropagation(); e.preventDefault(); amt.focus(); } });
    Kit.form(form, { kind: "scheme", extra: () => ({ "Monthly amount": inr(value()), "Months": "11", "Sample total to buy": inr(plan(value()).value) }), title: "Sign-up request received", text: "We call to explain the terms before anything is paid.", again: "Send another" });
    draw();
  },

  custom() {
    $("#need").min = Kit.isoDay(7);
    Kit.form($("#custom"), { kind: "custom", title: "Custom order request received", text: "We call back with a weight, price and date. Send design photos on WhatsApp." });
  },

  appointment() {
    const form = $("#visit"), date = $("#date");
    date.min = Kit.isoDay(1); date.max = Kit.isoDay(90); date.value = date.defaultValue = Kit.isoDay(1);
    const qs = new URLSearchParams(location.search), piece = byId(qs.get("see"));
    const set = { kerala: "Kerala bridal set", tamil: "Tamil bridal set", karnataka: "Karnataka bridal set" };
    $("#tosee").defaultValue = piece ? piece.name : Object.hasOwn(set, qs.get("set")) ? set[qs.get("set")] : "";
    const slots = () => {
      const taken = new Set(Kit.list("visit").filter(r => r.data.Date === date.value && r.status !== "Cancelled").map(r => r.data.Time));
      const was = $("input[name=Time]:checked", form)?.value;
      $("button[type=submit]", form).disabled = SLOTS.every(s => taken.has(s));
      $("#slots").innerHTML = SLOTS.map(s => `<label><input type="radio" name="Time" value="${s}" required${taken.has(s) ? " disabled" : was === s ? " checked" : ""}><span>${s}${taken.has(s) ? " (taken)" : ""}</span></label>`).join("");
    };
    date.onchange = slots;
    form.addEventListener("reset", () => setTimeout(slots));
    Kit.form(form, { kind: "visit", title: "Appointment requested", text: "We call to confirm the date and time.", again: "Book another" });
    slots();
  },

  owner() {
    Kit.owner($("#owner"), { title: "Owner view: orders and requests", summary: list => `<div><b>${list.filter(r => r.kind === "visit").length}</b><span>Appointments</span></div><div><b>${list.filter(r => r.kind === "scheme").length}</b><span>Scheme requests</span></div>` });
  }
};

/* Sample plan: 11 equal payments, bonus of 75% of one payment. */
function plan(m) { const paid = m * 11, bonus = Math.round(m * 0.75); return { paid, bonus, value: paid + bonus }; }

pages[page]?.();
})();
