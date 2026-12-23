/* Side navigation, footer, sample bookings, date calendar and the saved menu. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = Kit.esc, today = Kit.isoDay();
  Kit.init({ id: "hall-mangalyam", name: HALL.name, statuses: ["Enquiry", "Confirmed", "Done", "Cancelled"] });

  const sample = (offset, session, occasion, guests, preset, name, status) => {
    const p = HALL.presets.find(x => x.id === preset), q = Plan.quote(HALL, { ids: p.dishes, guests, nonvegGuests: preset === "reception" ? guests / 2 : 0 });
    const rent = HALL.sessions.find(s => s.id === session).rent;
    return { kind: "booking", status, data: { Date: Kit.isoDay(offset), Session: session, Occasion: occasion, Guests: guests, Menu: p.name, "Veg plate": Kit.inr(q.vegPlate), Estimate: Kit.inr(rent + q.food), Name: name, Phone: "00000 00000" } };
  };
  Kit.seed([
    sample(6, "Morning", "Wedding", 700, "sadya", "Sample family A", "Confirmed"),
    sample(6, "Evening", "Reception", 500, "reception", "Sample family B", "Enquiry"),
    sample(13, "Morning", "Wedding", 850, "sadya", "Sample family C", "Confirmed"),
    sample(20, "Evening", "Engagement", 250, "reception", "Sample family D", "Enquiry"),
    sample(27, "Morning", "Seemantham", 200, "tiffin", "Sample family E", "Confirmed"),
    sample(41, "Morning", "Wedding", 900, "sadya", "Sample family F", "Confirmed")
  ]);

  const KEY = "hall-mangalyam_menu";
  const menu = {
    get() {
      let m = {}; try { m = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
      const known = new Set(Plan.dishes(HALL).map(d => d.id));
      return { ids: Array.isArray(m.ids) ? m.ids.filter(i => known.has(i)) : [], guests: +m.guests > 0 ? Math.floor(+m.guests) : 500, nonvegGuests: +m.nonvegGuests >= 0 && m.nonvegGuests != null ? Math.floor(+m.nonvegGuests) : 250 };
    },
    set(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch {} }
  };

  const NAV = [["index.html", "Home"], ["spaces.html", "The hall"], ["menu.html", "Menu and price"], ["book.html", "Dates and booking"], ["gallery.html", "Gallery"]];
  const here = location.pathname.split("/").pop() || "index.html";
  const head = $("[data-head]"), foot = $("[data-foot]");
  if (head) {
    head.outerHTML = `<a class="skip" href="#main">Skip to content</a><header class="rail">
      <a class="logo" href="index.html">Mangalyam<small>Hall &amp; Kitchen, Palakkad</small></a>
      <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav id="nav">${NAV.map(([h, t]) => `<a href="${h}"${h === here || (h === "spaces.html" && here === "space.html") ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
      <p class="reach"><a href="tel:+910000000000">00000 00000</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp us</a>Office open 9 am to 7 pm</p></header>`;
    const b = $(".menu");
    b.onclick = () => { const open = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", open); $(".rail").classList.toggle("open", open); b.textContent = open ? "Close" : "Menu"; };
  }
  if (foot) foot.outerHTML = `<footer><div class="pad"><p><b>${esc(HALL.name)}</b>, Palakkad, Kerala<br><a href="tel:+910000000000">00000 00000</a> · <a href="mailto:office@mangalyam.example">office@mangalyam.example</a> · <a href="owner.html">Owner view</a></p>
    <p class="demo">Demo site. The business, names, capacities, prices and numbers are made up; photos are representative stock photos, not this hall or these people.</p></div></footer>
    <div class="dock"><a href="tel:+910000000000">Call</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="book.html">Check a date</a></div>`;

  /* Month calendar. opts: sel() -> "YYYY-MM-DD" or "", onPick(date) */
  const local = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const valid = s => /^\d{4}-\d\d-\d\d$/.test(s || "") && iso(local(s)) === s;
  function calendar(box, opts) {
    const month = local(opts.sel() || today); month.setDate(1);
    const first = local(today); first.setDate(1);
    const draw = focus => {
      const list = Kit.list("booking"), y = month.getFullYear(), m = month.getMonth();
      let cells = "<i></i>".repeat(new Date(y, m, 1).getDay());
      for (let n = 1; n <= new Date(y, m + 1, 0).getDate(); n++) {
        const d = iso(new Date(y, m, n)), past = d < today, s = Plan.day(list, HALL, d);
        const label = `${n} ${month.toLocaleString("en-IN", { month: "long" })}${past ? ", past" : ", " + s.map(x => `${x.id.toLowerCase()} ${x.held ? "booked" : "free"}`).join(", ")}`;
        cells += `<button type="button" data-d="${d}" class="${past ? "past" : ""}${s.every(x => x.held) ? " full" : ""}" aria-label="${label}" aria-pressed="${d === opts.sel()}"${past ? " disabled" : ""}><b>${n}</b><span>${s.map(x => `<em class="${x.held ? "held" : ""}">${x.id[0]}</em>`).join("")}</span></button>`;
      }
      box.innerHTML = `<div class="cal-head"><button type="button" data-m="-1" aria-label="Previous month"${month <= first ? " disabled" : ""}>&lsaquo;</button><b aria-live="polite">${month.toLocaleString("en-IN", { month: "long", year: "numeric" })}</b><button type="button" data-m="1" aria-label="Next month">&rsaquo;</button></div>
        <div class="cal-grid">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => `<small>${d}</small>`).join("")}${cells}</div>
        <p class="key"><em>M</em> morning free <em class="held">M</em> booked. E is evening.</p>`;
      if (focus) $(focus, box)?.focus();
    };
    box.classList.add("cal");
    box.addEventListener("click", e => {
      const m = e.target.closest("[data-m]"), d = e.target.closest("[data-d]");
      if (m) { month.setMonth(month.getMonth() + +m.dataset.m); draw(`[data-m="${m.dataset.m}"]`); }
      if (d) { opts.onPick(d.dataset.d); draw(`[data-d="${d.dataset.d}"]`); }
    });
    addEventListener("storage", () => draw());
    draw();
    return draw;
  }
  window.Site = { $, esc, today, valid, calendar, menu, q: new URLSearchParams(location.search) };
})();
