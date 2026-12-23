(() => {
const $ = (s, el = document) => el.querySelector(s);
const esc = Kit.esc, inr = Kit.inr;
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
Kit.init({ id: "tharika", name: "Tharika" });

/* The shared catalogue repeats some photographs under two names; show each photograph once. */
const REPEATS = ["plum-gold-model", "vermilion-temple", "ink-banarasi"];
const ITEMS = SAREES.filter(s => !REPEATS.includes(s.id));
const byId = id => ITEMS.find(s => s.id === id);
/* Crop positions for the landscape photographs. */
const POS = { s01: "62% 50%", s05: "50% 50%", s09: "45% 50%", s10: "50% 70%", s11: "42% 40%" };
const src = p => `../_silk/img/${p}.jpg`;
const photo = (s, i = 0, lazy = true) => `<img src="${src(s.photos[i])}" alt="${esc(s.name)}" style="object-position:${POS[s.photos[i]] || "50% 22%"}"${lazy ? ' loading="lazy"' : ""}>`;

const BOOKS = {
  "Muhurtham": { img: "s07", note: "Reds, golds and temple borders for the ceremony itself.", alt: "Woman in a coral and magenta silk saree among yellow leaves" },
  "Reception": { img: "s00", note: "Tissue and brocade that hold up under evening light.", alt: "Woman in a rose gold silk saree by the sea" },
  "Engagement": { img: "s12", note: "Softer colours, lighter zari, easy to move in.", alt: "Woman in a pale sage saree against a red backdrop" },
  "Festival": { img: "saree06", note: "Silks you will wear again after the wedding.", alt: "Smiling woman in a bottle green silk saree" },
  "Family and gifting": { img: "w-family", note: "For mothers, aunts and sisters.", alt: "A couple in silk holding their child" }
};

/* Shortlist */
const KEY = "tharika_short";
let kept = [];
try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) kept = v.filter(byId); } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch {} count(); };
const has = id => kept.includes(id);
const toggle = id => { kept = has(id) ? kept.filter(k => k !== id) : [...kept, id]; store(); };
const count = () => document.querySelectorAll("[data-count]").forEach(el => el.textContent = kept.length);
const keepButton = id => `<button type="button" class="keep" data-keep="${id}" aria-pressed="${has(id)}">${has(id) ? "Shortlisted" : "Add to shortlist"}</button>`;
document.addEventListener("click", e => {
  const b = e.target.closest("[data-keep]");
  if (!b) return;
  toggle(b.dataset.keep);
  b.setAttribute("aria-pressed", has(b.dataset.keep));
  b.textContent = has(b.dataset.keep) ? "Shortlisted" : "Add to shortlist";
});

/* Header and footer */
const link = (href, label, p) => `<a href="${href}"${page === p ? ' aria-current="page"' : ""}>${label}</a>`;
$("#top").innerHTML = `<div class="bar">
  <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <a class="brand" href="index.html">Tharika</a>
  <nav id="nav" aria-label="Main">
    ${link("lookbook.html", "Lookbook", "lookbook")}${link("blouse.html", "Blouse stitching", "blouse")}<span class="gap"></span>${link("shortlist.html", "Shortlist (<span data-count>0</span>)", "shortlist")}${link("viewing.html", "Book a viewing", "viewing")}
  </nav>
  <a class="mini" href="shortlist.html" aria-label="Shortlist">Saved <span data-count>0</span></a>
</div>`;
const menu = $(".menu"), nav = $("#nav");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });
$("#foot").innerHTML = `<div class="foot">
  <div><p class="brand">Tharika</p><p>Bridal silk by appointment</p></div>
  <div><h2>Visit</h2><p>R S Puram, Coimbatore<br>Tuesday to Sunday<br>10.30 am to 7.30 pm</p></div>
  <div><h2>Talk to us</h2><p><a href="tel:0000000000">00000 00000</a><br><a href="${esc(Kit.waUrl("Hello Tharika, I would like to ask about a saree."))}" target="_blank" rel="noopener">WhatsApp</a></p></div>
  <div><h2>Pages</h2><p><a href="lookbook.html">Lookbook</a><br><a href="viewing.html">Private viewing</a><br><a href="blouse.html">Blouse stitching</a><br><a href="owner.html">Owner view</a></p></div>
  <p class="small">Demo site. The boutique, sarees, prices, phone number and records are samples; photographs are stand-ins.</p>
</div>`;
count();

Kit.seed([
  { kind: "viewing", data: { Date: Kit.isoDay(2), Time: "11:00 am", Name: "Sample: Anitha", Phone: "00000 00000", Occasion: "Muhurtham", People: "3", Sarees: "Ivory and red bridal silk" }, status: "Confirmed" },
  { kind: "viewing", data: { Date: Kit.isoDay(3), Time: "3:30 pm", Name: "Sample: Divya", Phone: "00000 00000", Occasion: "Reception", People: "2" } },
  { kind: "blouse", data: { Saree: "Plum brocade silk", Cut: "Princess cut", "Back neck": "Deep U", Sleeve: "Elbow", "Size from": "Measure me at the shop", "Needed by": Kit.isoDay(20), Name: "Sample: Kavya", Phone: "00000 00000" } }
]);

const digits = v => v.replace(/\D/g, "").length;
const fail = (form, msg, name) => {
  $("#err", form).textContent = msg;
  const el = form.elements[name];
  (el instanceof RadioNodeList ? [...el].find(r => !r.disabled) : el)?.focus();
};

/* ---------- Home ---------- */
if (page === "home") {
  $("#chapters").innerHTML = Object.entries(BOOKS).map(([name, b]) => `<a class="chapter" href="lookbook.html?occasion=${encodeURIComponent(name)}">
    <figure><img src="${src(b.img)}" alt="${b.alt}" loading="lazy"></figure>
    <div><h3>${name}</h3><p>${b.note}</p><span class="more">${ITEMS.filter(s => s.occasions.includes(name)).length} sarees</span></div></a>`).join("");
}

/* ---------- Lookbook ---------- */
if (page === "lookbook") {
  const f = $("#filters");
  const options = key => [...new Set(ITEMS.map(s => s[key]))].sort().map(v => `<option>${esc(v)}</option>`).join("");
  f.weave.insertAdjacentHTML("beforeend", options("fabric"));
  f.colour.insertAdjacentHTML("beforeend", options("colour"));
  let occasion = "";
  const read = () => {
    const p = new URLSearchParams(location.search);
    occasion = OCCASIONS.includes(p.get("occasion")) ? p.get("occasion") : "";
    f.q.value = p.get("q") || "";
    ["weave", "colour", "sort"].forEach(k => { f[k].value = p.get(k) || ""; if (f[k].selectedIndex < 0) f[k].value = ""; });
  };
  const query = () => {
    const p = new URLSearchParams();
    if (occasion) p.set("occasion", occasion);
    ["q", "weave", "colour", "sort"].forEach(k => { if (f[k].value) p.set(k, f[k].value); });
    return p.toString() ? `?${p}` : "";
  };
  const draw = () => {
    const term = f.q.value.trim().toLowerCase();
    const list = ITEMS.filter(s => (!occasion || s.occasions.includes(occasion))
      && (!f.weave.value || s.fabric === f.weave.value)
      && (!f.colour.value || s.colour === f.colour.value)
      && (!term || `${s.name} ${s.fabric} ${s.colour}`.toLowerCase().includes(term)));
    if (f.sort.value) list.sort((a, b) => f.sort.value === "low" ? a.price - b.price : b.price - a.price);
    $("#lbTitle").textContent = occasion || "The lookbook";
    $("#lbNote").textContent = occasion ? BOOKS[occasion].note : "Every saree in the sample collection, photographed large.";
    document.title = `${occasion || "Lookbook"} | Tharika`;
    $("#tabs").innerHTML = ["", ...OCCASIONS].map(o => `<button type="button" data-occ="${esc(o)}" aria-pressed="${o === occasion}">${esc(o || "All")}</button>`).join("");
    $("#count").textContent = `${list.length} ${list.length === 1 ? "saree" : "sarees"}`;
    $("#looks").innerHTML = list.length ? list.map(s => `<article class="look">
      <a href="saree.html?id=${s.id}">${photo(s)}</a>
      <div class="cap"><h2><a href="saree.html?id=${s.id}">${esc(s.name)}</a></h2><p>${esc(s.fabric)} &middot; ${inr(s.price)}</p>${keepButton(s.id)}</div></article>`).join("")
      : `<div class="empty"><h2>Nothing matches that</h2><p>Try another occasion, or clear the filters.</p><button type="button" class="btn" id="clear">Clear filters</button></div>`;
  };
  const update = () => { history.replaceState(null, "", location.pathname + query()); draw(); };
  f.addEventListener("input", update);
  $("#tabs").addEventListener("click", e => {
    const b = e.target.closest("[data-occ]");
    if (!b) return;
    occasion = b.dataset.occ; update();
    $(`#tabs [data-occ="${CSS.escape(occasion)}"]`).focus({ preventScroll: true });
  });
  $("#looks").addEventListener("click", e => { if (e.target.id === "clear") { occasion = ""; f.reset(); update(); } });
  read(); draw();
}

/* ---------- Saree ---------- */
if (page === "saree") {
  const s = byId(params.get("id"));
  if (!s) {
    $("#saree").innerHTML = `<div class="wrap empty"><h1>Saree not found</h1><p>It may have been sold, or the link is incomplete.</p><a class="btn" href="lookbook.html">Open the lookbook</a></div>`;
  } else {
    document.title = `${s.name} | Tharika`;
    const shots = s.photos.map((p, i) => ({ i, close: false })).concat({ i: 0, close: true });
    const near = ITEMS.filter(o => o.id !== s.id && o.occasions.some(c => s.occasions.includes(c))).slice(0, 4);
    $("#saree").innerHTML = `<div class="product">
      <div class="shots">${shots.map(x => `<button type="button" class="shot${x.close ? " close" : ""}" data-shot="${s.photos[x.i]}" aria-label="${x.close ? "Closer view" : "Photo " + (x.i + 1)}, open full screen">${photo(s, x.i, x.i > 0 || x.close)}${x.close ? "<span>Closer view</span>" : ""}</button>`).join("")}</div>
      <div class="detail"><div class="stick">
        <p><a class="more" href="lookbook.html">Back to the lookbook</a></p>
        <h1>${esc(s.name)}</h1>
        <p class="price">${inr(s.price)}</p>
        <p>${esc(s.note.startsWith("Sample description") ? `A ${s.colour.toLowerCase()} ${s.fabric.toLowerCase()} saree. Ask to see the pallu and border at your viewing.` : s.note)}</p>
        <dl><div><dt>Weave</dt><dd>${esc(s.fabric)}</dd></div><div><dt>Colour</dt><dd>${esc(s.colour)}</dd></div><div><dt>Blouse</dt><dd>${esc(s.blouse)}</dd></div><div><dt>Worn for</dt><dd>${s.occasions.map(o => `<a href="lookbook.html?occasion=${encodeURIComponent(o)}">${esc(o)}</a>`).join(", ")}</dd></div></dl>
        <p class="actions"><a class="btn" href="viewing.html?saree=${s.id}">See it in the viewing room</a></p>
        <p class="actions">${keepButton(s.id)}<a class="more" href="blouse.html?saree=${s.id}">Stitch the blouse</a></p>
        <p class="note">Colour on a screen can differ from the cloth.</p>
      </div></div></div>
      <section class="wrap"><h2 class="title">For the same occasion</h2><div class="near">${near.map(o => `<a href="saree.html?id=${o.id}">${photo(o)}<span>${esc(o.name)}</span><small>${inr(o.price)}</small></a>`).join("")}</div></section>
      <dialog id="viewer" aria-label="${esc(s.name)}"><button type="button" class="btn" id="shut">Close</button><button type="button" id="pic" aria-pressed="false" aria-label="Zoom in or out"><img alt="${esc(s.name)}"></button></dialog>`;
    const viewer = $("#viewer"), pic = $("#pic");
    const zoom = on => { pic.setAttribute("aria-pressed", on); viewer.classList.toggle("zoom", on); };
    $("#saree").addEventListener("click", e => {
      const shot = e.target.closest("[data-shot]");
      if (shot) { $("img", pic).src = src(shot.dataset.shot); zoom(false); viewer.showModal(); }
    });
    $("#shut").onclick = () => viewer.close();
    pic.onclick = e => {
      const on = !viewer.classList.contains("zoom"), r = pic.getBoundingClientRect();
      const x = e.detail ? (e.clientX - r.left) / r.width : .5, y = e.detail ? (e.clientY - r.top) / r.height : .5;
      zoom(on);
      if (on) viewer.scrollTo((pic.scrollWidth) * x - viewer.clientWidth / 2, pic.scrollHeight * y - viewer.clientHeight / 2);
    };
  }
}

/* ---------- Shortlist ---------- */
if (page === "shortlist") {
  const box = $("#short");
  const draw = () => {
    const list = kept.map(byId);
    box.innerHTML = list.length ? `<ul class="rows">${list.map(s => `<li><a href="saree.html?id=${s.id}">${photo(s)}</a><div><h2><a href="saree.html?id=${s.id}">${esc(s.name)}</a></h2><p>${esc(s.fabric)} &middot; ${esc(s.colour)}</p><p class="price">${inr(s.price)}</p><p class="actions"><a class="more" href="blouse.html?saree=${s.id}">Stitch the blouse</a><button type="button" class="keep" data-drop="${s.id}" aria-label="Remove ${esc(s.name)}">Remove</button></p></div></li>`).join("")}</ul>
      <p class="actions end"><a class="btn" href="viewing.html">Book a viewing for these</a><a class="more" target="_blank" rel="noopener" href="${esc(Kit.waUrl(`Hello Tharika, I am looking at these sarees:\n${list.map(s => `${s.name}, ${inr(s.price)}`).join("\n")}`))}">Send the list on WhatsApp</a></p>`
      : `<div class="empty"><h2>Nothing shortlisted yet</h2><p>Add sarees from the lookbook and they appear here.</p><a class="btn" href="lookbook.html">Open the lookbook</a></div>`;
  };
  box.addEventListener("click", e => { const b = e.target.closest("[data-drop]"); if (b) { toggle(b.dataset.drop); draw(); } });
  addEventListener("storage", e => { if (e.key === KEY) location.reload(); });
  draw();
}

/* ---------- Private viewing ---------- */
if (page === "viewing") {
  const form = $("#vf"), date = form.elements.Date, TIMES = ["11:00 am", "1:00 pm", "3:30 pm", "5:30 pm"];
  const asked = byId(params.get("saree"));
  const chosen = [...new Set([...(asked ? [asked.id] : []), ...kept])];
  $("#picked").innerHTML = chosen.length
    ? `<ul class="picked">${chosen.map(id => { const s = byId(id); return `<li><label><input type="checkbox" value="${id}" checked>${photo(s)}<span>${esc(s.name)}</span></label></li>`; }).join("")}</ul>`
    : `<p>None yet. <a href="lookbook.html">Shortlist from the lookbook</a>, or tell us colours below.</p>`;
  $("#vocc").innerHTML = OCCASIONS.map(o => `<option>${o}</option>`).join("");
  if (asked) $("#vocc").value = asked.occasions[0];
  date.min = Kit.isoDay(0); date.max = Kit.isoDay(30);
  const monday = v => new Date(`${v}T12:00`).getDay() === 1;
  const taken = (d, t) => {
    if (Kit.list("viewing").some(r => r.status !== "Cancelled" && r.data.Date === d && r.data.Time === t)) return true;
    if (d !== Kit.isoDay(0)) return false;
    const [, h, m, ap] = t.match(/(\d+):(\d+) (am|pm)/), now = new Date();
    return (+h % 12 + (ap === "pm" ? 12 : 0)) * 60 + +m <= now.getHours() * 60 + now.getMinutes();
  };
  const valid = d => d && d >= date.min && d <= date.max && !monday(d);
  const slots = () => {
    const d = date.value, was = form.elements.Time?.value;
    $("#slots").innerHTML = valid(d) ? TIMES.map(t => `<label><input type="radio" name="Time" value="${t}"${taken(d, t) ? " disabled" : t === was ? " checked" : ""}><span>${t}</span></label>`).join("") : "";
    $("#slotNote").textContent = !valid(d) ? (d && monday(d) ? "We are closed on Mondays. Choose another day." : "Choose a date in the next 30 days.")
      : TIMES.every(t => taken(d, t)) ? "No times left that day. Choose another day." : "Crossed-out times are already taken.";
  };
  const firstOpen = () => { for (let i = 0; i <= 30; i++) { const d = Kit.isoDay(i); if (!monday(d) && TIMES.some(t => !taken(d, t))) return d; } return Kit.isoDay(1); };
  date.value = firstOpen(); slots();
  date.addEventListener("input", slots);
  addEventListener("storage", slots);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    $("#err").textContent = "";
    if (!valid(d.Date)) return fail(form, "Choose a day from Tuesday to Sunday in the next 30 days.", "Date");
    if (!d.Time) return fail(form, "Choose a time.", "Time");
    if (taken(d.Date, d.Time)) { slots(); return fail(form, "That time has just been taken. Choose another.", "Time"); }
    if (!d.Name.trim()) return fail(form, "Enter your name.", "Name");
    if (digits(d.Phone) < 10) return fail(form, "Enter a WhatsApp number with at least 10 digits.", "Phone");
    d.Name = d.Name.trim();
    d.Sarees = [...document.querySelectorAll("#picked input:checked")].map(i => byId(i.value).name).join(", ");
    const done = Kit.confirm(form, Kit.save("viewing", d), { title: "Viewing requested", text: "The boutique confirms the time on WhatsApp. Sample: nothing is sent from this demo until you press the button below.", again: "Book another" });
    done.querySelector("button").addEventListener("click", () => { date.value = firstOpen(); slots(); });
  });
}

/* ---------- Blouse stitching ---------- */
if (page === "blouse") {
  const form = $("#bf"), el = form.elements, need = el["Needed by"], box = $("#measure");
  $("#bsaree").innerHTML = `<option>My own saree</option>` + ITEMS.map(s => `<option value="${esc(s.name)}">${esc(s.name)}</option>`).join("");
  const asked = byId(params.get("saree"));
  if (asked) $("#bsaree").value = asked.name;
  need.min = Kit.isoDay(10); need.max = Kit.isoDay(180);
  const sync = () => {
    const typed = el["Size from"].value === "I will type measurements";
    box.hidden = box.disabled = !typed;
    const cut = form.querySelector('[name="Cut"]:checked');
    $("#estimate").textContent = `Stitching estimate: ${cut.value.startsWith("Bridal") ? "from " : ""}${inr(+cut.dataset.price)}. Final price after we see the design.`;
  };
  form.addEventListener("change", sync);
  form.addEventListener("reset", () => setTimeout(sync));
  sync();
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    $("#err").textContent = "";
    if (d["Size from"] === "I will type measurements") {
      const bad = [...box.querySelectorAll("input")].find(i => !i.value || +i.value < +i.min || +i.value > +i.max);
      if (bad) return fail(form, `Enter ${bad.name.replace(" (in)", "").toLowerCase()} between ${bad.min} and ${bad.max} inches.`, bad.name);
    }
    if (!d["Needed by"] || d["Needed by"] < need.min || d["Needed by"] > need.max) return fail(form, `Choose a date from ${Kit.day(need.min)} to ${Kit.day(need.max)}.`, "Needed by");
    if (!d.Name.trim()) return fail(form, "Enter your name.", "Name");
    if (digits(d.Phone) < 10) return fail(form, "Enter a WhatsApp number with at least 10 digits.", "Phone");
    d.Name = d.Name.trim();
    Kit.confirm(form, Kit.save("blouse", d), { title: "Stitching request saved", text: "The boutique calls to confirm the design and price.", again: "Request another" });
  });
}

if (page === "owner") Kit.owner($("#owner"), { title: "Viewings and stitching" });
})();
