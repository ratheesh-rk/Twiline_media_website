/* Shared header, footer, sample bookings and the month calendar. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = Kit.esc, today = Kit.isoDay();
  Kit.init({ id: "resort-mazhakaadu", name: RESORT.name, statuses: ["Enquiry", "Confirmed", "Stayed", "Cancelled"] });

  const sample = (room, a, len, guests, pkg, name, status) => {
    const from = Kit.isoDay(a), to = Kit.isoDay(a + len), r = RESORT.rooms.find(x => x.id === room);
    return { kind: "booking", status, data: { Room: r.name, "Check in": from, "Check out": to, Nights: len, Guests: guests,
      Package: RESORT.packages.find(x => x.id === pkg).name, Name: name, Phone: "00000 00000",
      Estimate: Kit.inr(Stay.price(RESORT, { room, from, to, guests, pkg }).total) } };
  };
  Kit.seed([
    sample("garden", 3, 2, 2, "bb", "Sample guest A", "Confirmed"),
    sample("garden", 12, 3, 2, "weekend", "Sample guest B", "Enquiry"),
    sample("canopy", 5, 4, 2, "bb", "Sample guest C", "Confirmed"),
    sample("canopy", 18, 7, 2, "ayurveda", "Sample guest D", "Confirmed"),
    sample("verandah", 1, 3, 3, "weekend", "Sample guest E", "Confirmed"),
    sample("verandah", 9, 2, 4, "bb", "Sample guest F", "Enquiry")
  ]);

  const NAV = [["rooms.html", "Rooms"], ["experiences.html", "Therapies and days"], ["reach.html", "How to reach"]];
  const here = location.pathname.split("/").pop() || "index.html";
  const link = ([h, t]) => `<a href="${h}"${h === here || (h === "rooms.html" && here === "room.html") ? ' aria-current="page"' : ""}>${t}</a>`;
  const head = $("[data-head]"), foot = $("[data-foot]");
  if (head) {
    head.outerHTML = `<a class="skip" href="#main">Skip to content</a><header class="top${here === "index.html" ? " over" : ""}"><div class="wrap">
      <a class="logo" href="index.html">Mazhakaadu<small>Retreat · Kumarakom</small></a>
      <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav id="nav">${NAV.map(link).join("")}<a class="btn" href="book.html">Book a stay</a></nav></div></header>`;
    const b = $(".menu");
    b.onclick = () => { const open = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", open); $("header.top").classList.toggle("open", open); b.textContent = open ? "Close" : "Menu"; };
  }
  if (foot) foot.outerHTML = `<footer><div class="wrap cols">
      <div><p class="logo">Mazhakaadu<small>Retreat · Kumarakom</small></p><p>Three rooms, home food and Ayurveda therapies beside the backwater.</p></div>
      <div><p><a href="tel:+910000000000">00000 00000</a><br><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><br><a href="mailto:stay@mazhakaadu.example">stay@mazhakaadu.example</a></p><p>Kumarakom, Kottayam district</p></div>
      <div><p>${NAV.map(link).join("<br>")}<br><a href="book.html">Book a stay</a><br><a href="owner.html">Owner view</a></p></div>
    </div><div class="wrap"><p class="demo">Demo site. The business, names, prices and numbers are made up; photos are representative stock photos, not this place or these people.</p></div></footer>
    <div class="dock"><a href="tel:+910000000000">Call</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="book.html">Book</a></div>`;

  /* Month calendar. opts: room() -> room name, sel() -> {in,out}, onPick(sel) */
  function calendar(box, opts) {
    let month = Stay.parse(opts.sel().in || today); month.setDate(1);
    const first = Stay.parse(today); first.setDate(1);
    const draw = focus => {
      const map = Stay.booked(Kit.list("booking"), opts.room()), sel = opts.sel(), y = month.getFullYear(), m = month.getMonth();
      const lead = (new Date(y, m, 1).getDay() + 6) % 7, len = new Date(y, m + 1, 0).getDate();
      let cells = "<i></i>".repeat(lead);
      for (let n = 1; n <= len; n++) {
        const d = Stay.iso(new Date(y, m, n)), past = d < today, taken = !!map[d];
        const canOut = sel.in && !sel.out && d > sel.in && !Stay.nights(sel.in, d).some(x => map[x]);
        const off = past || (taken && !canOut);
        const state = d === sel.in || d === sel.out ? "end" : sel.out && d > sel.in && d < sel.out ? "mid" : "";
        const label = `${n} ${month.toLocaleString("en-IN", { month: "long" })}${taken ? ", booked" : past ? ", past" : ", free"}${d === sel.in ? ", check-in" : d === sel.out ? ", check-out" : ""}`;
        cells += `<button type="button" data-d="${d}" class="${state} ${taken ? "taken" : ""} ${past ? "past" : ""}" aria-label="${label}"${state ? ' aria-pressed="true"' : ""}${off ? " disabled" : ""}>${n}</button>`;
      }
      box.innerHTML = `<div class="cal-head"><button type="button" data-m="-1" aria-label="Previous month"${month <= first ? " disabled" : ""}>&larr;</button><b aria-live="polite">${month.toLocaleString("en-IN", { month: "long", year: "numeric" })}</b><button type="button" data-m="1" aria-label="Next month">&rarr;</button></div>
        <div class="cal-grid">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => `<span>${d}</span>`).join("")}${cells}</div>
        <p class="key"><span class="k-free">Free</span><span class="k-taken">Booked</span><span class="k-sel">Your stay</span></p>`;
      if (focus) $(focus, box)?.focus();
    };
    box.classList.add("cal");
    box.addEventListener("click", e => {
      const m = e.target.closest("[data-m]"), d = e.target.closest("[data-d]");
      if (m) { month.setMonth(month.getMonth() + +m.dataset.m); draw(`[data-m="${m.dataset.m}"]`); }
      if (d) { opts.onPick(Stay.pick(opts.sel(), d.dataset.d, Stay.booked(Kit.list("booking"), opts.room()), today)); draw(`[data-d="${d.dataset.d}"]`); }
    });
    addEventListener("storage", () => draw());
    draw();
    return draw;
  }

  const roomCard = (r, query = "", status = "") => `<article class="room">
    <a class="shot" href="room.html?id=${r.id}${query}"><img src="images/${r.photos[0][0]}.jpg" alt="${esc(r.photos[0][1])}" loading="lazy"></a>
    <div><h3><a href="room.html?id=${r.id}${query}">${r.name}</a></h3><p>${r.short}</p>
    <p class="facts">${r.size} · sleeps ${r.sleeps}<br><b>${Kit.inr(r.rate)}</b> a night, before tax</p>${status}
    <p class="row"><a class="btn line" href="room.html?id=${r.id}${query}">See the room</a><a class="btn" href="book.html?room=${r.id}${query}">Book</a></p></div></article>`;

  window.Site = { $, esc, today, calendar, roomCard, q: new URLSearchParams(location.search) };
})();
