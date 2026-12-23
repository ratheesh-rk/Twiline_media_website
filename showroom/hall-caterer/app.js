/* Header, footer, sample records and the small helpers every page shares. */
const App = (() => {
  Kit.init({ id: "virunnu", name: BIZ.name, whatsapp: "910000000000", statuses: ["New", "Confirmed", "Done", "Cancelled"] });
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const e = Kit.esc, inr = Kit.inr, q = new URLSearchParams(location.search);
  const img = (name, alt, cls = "") => `<img src="../_hall/img/${name}.jpg" alt="${e(alt)}"${cls ? ` class="${cls}"` : ""} loading="lazy">`;
  const mark = nv => `<i class="mark${nv ? " nv" : ""}" role="img" aria-label="${nv ? "non-vegetarian" : "vegetarian"}"></i>`;
  const long = d => { const [y, m, n] = d.split("-").map(Number); return new Date(y, m - 1, n).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };
  const setUrl = state => {
    const p = new URLSearchParams(Object.entries(state).filter(([, v]) => v !== "" && v != null));
    try { history.replaceState(null, "", location.pathname + (p.size ? `?${p}` : "")); } catch {}
  };

  /* The visitor's own menu, kept between pages. */
  const KEY = "virunnu_menu";
  const menu = {
    get() {
      let m = {};
      try { m = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
      return { ids: Array.isArray(m.ids) ? m.ids.filter(id => BIZ.dishes.some(d => d.id === id)) : [], guests: Number.isFinite(m.guests) ? m.guests : 250, nonveg: Number.isFinite(m.nonveg) ? m.nonveg : 150 };
    },
    set(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch {} }
  };

  Kit.seed([
    { kind: "booking", status: "Confirmed", data: { Date: Kit.isoDay(6), Meal: "Lunch", Occasion: "Wedding", Guests: 900, Menu: "Wedding sadya", Place: "Ottapalam", Name: "Sample: Lakshmi Menon", Phone: BIZ.phone } },
    { kind: "booking", status: "Confirmed", data: { Date: Kit.isoDay(6), Meal: "Lunch", Occasion: "Housewarming", Guests: 300, Menu: "Malabar ghee rice lunch", Place: "Palakkad", Name: "Sample: Rashid K", Phone: BIZ.phone } },
    { kind: "booking", status: "Confirmed", data: { Date: Kit.isoDay(9), Meal: "Breakfast", Occasion: "Wedding", Guests: 400, Menu: "Muhurtham tiffin", Place: "Coimbatore", Name: "Sample: Senthil Kumar", Phone: BIZ.phone } },
    { kind: "booking", status: "New", data: { Date: Kit.isoDay(13), Meal: "Dinner", Occasion: "Reception", Guests: 600, Menu: "Reception leaf dinner", Place: "Thrissur", Name: "Sample: Anjali Varma", Phone: BIZ.phone } },
    { kind: "tasting", data: { Date: Kit.isoDay(4), Time: "3 pm", People: 4, Menu: "Wedding sadya", Name: "Sample: Deepa Nair", Phone: BIZ.phone } }
  ]);

  const page = location.pathname.split("/").pop() || "index.html";
  const links = [["menus.html", "Menus"], ["build.html", "Build a menu"], ["tasting.html", "Tasting"], ["area.html", "Where we serve"]];
  const current = page === "menu.html" ? "menus.html" : page;
  const wa = e(Kit.waUrl(`Hello ${BIZ.name}, I would like to ask about catering.`));
  const head = $("[data-head]"), foot = $("[data-foot]");
  if (head) head.outerHTML = `<a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap"><a class="logo" href="index.html"><svg viewBox="0 0 40 24" aria-hidden="true"><path d="M1 12C9 1 27 0 39 12 27 24 9 23 1 12Z"/><path class="rib" d="M3 12h33M13 12l6-6M13 12l6 6M23 12l6-5M23 12l6 5"/></svg>Virunnu<small>Catering, Palakkad</small></a>
    <button type="button" class="burger" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">${links.map(([h, t]) => `<a href="${h}"${h === current ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="book.html"${current === "book.html" ? ' aria-current="page"' : ""}>Check a date</a></nav></div></header>`;
  if (foot) foot.outerHTML = `<footer class="foot"><div class="wrap"><div><p class="logo">Virunnu</p><p>Kerala sadya, Tamil feasts and Malabar food for functions of ${BIZ.minGuests} to ${BIZ.maxGuests.toLocaleString("en-IN")} guests.</p></div>
    <div><h2>Kitchen</h2><p>Chandranagar, Palakkad<br>Open daily, 8 am to 8 pm</p></div>
    <div><h2>Contact</h2><p><a href="tel:0000000000">${BIZ.phone}</a><br><a href="${wa}" target="_blank" rel="noopener">WhatsApp us</a></p></div>
    <div><h2>Pages</h2><p><a href="index.html">Home</a><br><a href="menus.html">Menus</a><br><a href="book.html">Check a date</a><br><a href="owner.html">Owner view</a></p></div></div>
    <p class="wrap sample">Demo site. The business name, people, prices, distances and limits are samples. Photos are representative stock pictures.</p></footer>`;
  const burger = $(".burger");
  if (burger) burger.onclick = () => burger.setAttribute("aria-expanded", $("#nav").classList.toggle("open"));

  const card = m => {
    const nv = Calc.hasNonveg(m.dishes), p = Calc.quote(m.dishes, 250, 250);
    return `<article class="card">${img(m.img, m.alt)}<div><p class="tag">${mark(nv)}${e(BIZ.cuisines[m.cuisine])} · ${e(m.meal)}</p><h3><a href="menu.html?id=${m.id}">${e(m.name)}</a></h3><p>${e(m.line)}</p><p class="price"><b>${inr(nv ? p.nonvegPlate : p.vegPlate)}</b> a plate for 250 guests</p></div></article>`;
  };

  /* Field checks shared by the request forms. Returns false and shows the first problem. */
  const check = (form, rules) => {
    const bad = rules.find(([, ok]) => !ok), box = $(".error", form);
    box.textContent = bad ? bad[2] : "";
    [...form.elements].forEach(el => el.removeAttribute("aria-invalid"));
    if (!bad) return true;
    const field = bad[0] || box;
    if (bad[0]) field.setAttribute("aria-invalid", "true");
    field.scrollIntoView({ block: "center" }); field.focus?.();
    return false;
  };
  const phoneOk = v => /^[+\d\s-]+$/.test(v.trim()) && v.replace(/\D/g, "").length >= 10;

  return { $, $$, e, inr, q, img, mark, long, setUrl, menu, card, check, phoneOk };
})();
