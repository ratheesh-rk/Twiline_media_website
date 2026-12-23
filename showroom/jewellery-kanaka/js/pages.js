/* Page behaviour added on top of the shop: estimate, booking, wishlist, sizes, order request, owner view. Runs after app.js. */
(() => {
const page = document.body.dataset.page, qs = new URLSearchParams(location.search), esc = Kit.esc;
const fmtDay = (iso, o) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("en-IN", o); };

if (page === "home") {
  const f = $("#est");
  f.rate.innerHTML = `<option value="${RATE22}">22K, ${inr(RATE22)} a gram</option><option value="${RATE18}">18K, ${inr(RATE18)} a gram</option>`;
  const draw = () => {
    const r = Logic.goldEstimate(+f.grams.value, +f.rate.value, f.making.value === "" ? NaN : +f.making.value);
    $("#estout").innerHTML = r ? `<dl><div><dt>Gold</dt><dd>${inr(r.gold)}</dd></div><div><dt>Making charge</dt><dd>${inr(r.making)}</dd></div><div><dt>GST 3%</dt><dd>${inr(r.gst)}</dd></div><div class="sum"><dt>Sample total</dt><dd>${inr(r.total)}</dd></div></dl>` : `<p>Enter the weight and making charge.</p>`;
  };
  f.oninput = f.onchange = draw; f.onsubmit = e => e.preventDefault(); draw();
}

if (page === "visit") {
  const f = $("#book");
  let type = qs.get("type") === "Video call" ? "Video call" : "Store visit", date = "", time = "";
  const piece = PRODUCTS.find(p => p.id === +qs.get("piece"));
  const chosen = () => [...new Set([piece, ...(f.saved.checked ? Core.wished() : [])].filter(Boolean).map(p => p.name))];
  f.elements.type.forEach(r => r.checked = r.value === type);
  const saved = Core.wished().length;
  $("#savedrow").hidden = !saved;
  f.saved.checked = saved > 0;
  $("#savedn").textContent = saved;
  const dates = Array.from({ length: 14 }, (_, i) => Kit.isoDay(i + 1));
  const draw = () => {
    const booked = Logic.taken(Kit.list(), date, type);
    if (booked.has(time)) time = "";
    $("#days").innerHTML = dates.map(d => `<button type="button" data-day="${d}" aria-pressed="${d === date}" class="${d === date ? "on" : ""}" ${Logic.taken(Kit.list(), d, type).size >= Logic.SLOTS.length ? "disabled" : ""}><span>${fmtDay(d, { weekday: "short" })}</span><b>${fmtDay(d, { day: "numeric" })}</b><span>${fmtDay(d, { month: "short" })}</span></button>`).join("");
    $("#slots").innerHTML = date ? Logic.SLOTS.map(s => `<button type="button" data-time="${s}" aria-pressed="${s === time}" class="${s === time ? "on" : ""}" ${booked.has(s) ? "disabled" : ""}>${s}${booked.has(s) ? "<small>Booked</small>" : ""}</button>`).join("") : `<p>Choose a day first.</p>`;
    $("#pieces").textContent = chosen().length ? `We will keep ready: ${chosen().join(", ")}.` : "";
  };
  $("#days").onclick = e => { const b = e.target.closest("[data-day]"); if (b) { date = b.dataset.day; $("#err").textContent = ""; draw(); } };
  $("#slots").onclick = e => { const b = e.target.closest("[data-time]"); if (b) { time = b.dataset.time; $("#err").textContent = ""; draw(); } };
  f.onchange = () => { type = f.elements.type.value; draw(); };
  f.onsubmit = e => {
    e.preventDefault();
    if (!date || !time || Logic.taken(Kit.list(), date, type).has(time)) { $("#err").textContent = "Choose a day and a free time."; draw(); return; }
    const record = Kit.save(type === "Video call" ? "video call" : "visit", { Name: f.who.value.trim(), Phone: f.phone.value.trim(), Type: type, Date: date, Time: time, Occasion: f.occasion.value, Budget: f.budget.value, Pieces: chosen().join(", "), Note: f.note.value.trim() });
    Kit.confirm(f, record, { title: type === "Video call" ? "Video call requested" : "Visit requested", text: type === "Video call" ? "We will call you on WhatsApp video at this time, after confirming by message." : "The time is held for you. We will confirm by phone.", again: "Book another time" });
  };
  f.addEventListener("reset", () => setTimeout(() => { date = time = ""; type = f.elements.type.value; draw(); }));
  draw();
}

if (page === "wishlist") {
  const draw = () => {
    const list = Core.wished();
    $("#wcount").textContent = list.length ? `${list.length} saved on this phone or computer` : "";
    $("#wlist").innerHTML = list.length ? list.map(Core.card).join("") : `<p class="empty">Nothing saved yet. Tap the heart on any piece. <a href="shop.html">See the collection</a></p>`;
    $("#wact").hidden = !list.length;
    if (list.length) $("#wshare").href = Kit.waUrl(`Hello Kanaka & Co, I am interested in:\n${list.map(p => `- ${p.name}`).join("\n")}`);
  };
  document.addEventListener("click", e => e.target.closest("[data-wish]") && draw());
  draw();
}

if (page === "care") {
  const card = $("#cardw"), size = $("#size-r");
  const screen = () => {
    const ppm = +card.value / 53.98, d = Logic.ringDiameter(+size.value);
    $("#cardbox").style.width = `${card.value}px`;
    $("#ring").style.width = $("#ring").style.height = `${d * ppm}px`;
    $("#ringout").textContent = `Size ${size.value}: ${d.toFixed(1)} mm across inside`;
  };
  card.oninput = size.oninput = screen; screen();
  const f = $("#measure");
  const calc = () => {
    const s = f.mm.value ? Logic.ringSize(+f.mm.value, f.by.value) : null;
    $("#sizeout").textContent = !f.mm.value ? "" : s ? `Your Indian ring size is about ${s}.` : "That figure is outside ring sizes. Check it is in millimetres.";
  };
  f.oninput = f.onchange = calc; f.onsubmit = e => e.preventDefault();
  $("#ringtable").innerHTML = [8, 10, 12, 14, 16, 18, 20, 22].map(s => `<tr><th scope="row">${s}</th><td>${Logic.ringDiameter(s).toFixed(1)} mm</td><td>${s + 40} mm</td></tr>`).join("");
  $("#bangletable").innerHTML = ["2.2", "2.4", "2.6", "2.8", "2.10"].map(s => `<tr><th scope="row">${s}</th><td>${Logic.bangleMm(s).toFixed(1)} mm</td></tr>`).join("");
}

if (page === "order") {
  const f = $("#order");
  const lines = Core.lines();
  const meta = l => Object.values(l.sel || {}).map(unh).join(", ");
  const total = () => Core.lines().reduce((s, l) => s + l.p.price * l.q, 0);
  const draw = () => {
    const now = Core.lines();
    if (f.hidden) return;
    $("#olist").innerHTML = now.length ? now.map(l => `<div class="oline"><img src="${esc(l.p.data || `images/${l.p.img}.jpg`)}" alt=""><div><b>${esc(l.p.name)}</b><small>${esc(meta(l))}</small><small>Quantity ${l.q}</small></div><span>${inr(l.p.price * l.q)}</span></div>`).join("") + `<p class="ototal"><span>Sample total</span><b>${inr(total())}</b></p>` : `<p class="empty">Your bag is empty. <a href="shop.html">See the collection</a></p>`;
    f.querySelector("button[type=submit]").disabled = !now.length;
  };
  const pin = () => { const need = f.collect.value === "Insured delivery"; $("#pinrow").hidden = !need; f.pin.required = need; };
  f.collect.onchange = pin; pin();
  $("#lines").addEventListener("click", () => setTimeout(draw));
  f.onsubmit = e => {
    e.preventDefault();
    const now = Core.lines();
    if (!now.length) return;
    const record = Kit.save("order", { Name: f.who.value.trim(), Phone: f.phone.value.trim(), Items: now.map(l => `${l.p.name}${meta(l) ? ` (${meta(l)})` : ""} x ${l.q}`).join("; "), "Sample total": inr(total()), Collect: f.collect.value, "PIN code": f.collect.value === "Insured delivery" ? f.pin.value.trim() : "", Note: f.note.value.trim() });
    const box = Kit.confirm(f, record, { title: "Order request saved", text: "Nothing is charged. The shop confirms weight, price and availability by phone first.", again: "Back to the collection" });
    box.querySelector("button").onclick = () => location.href = "shop.html";
    Core.clearCart();
    $("#olist").innerHTML = "";
  };
  draw();
}

if (page === "owner") Kit.owner($("#owner"), { title: "Bookings and order requests", summary: l => `<div><b>${l.filter(r => r.data.Date >= Kit.isoDay() && r.status !== "Cancelled").length}</b><span>Visits and calls coming up</span></div>` });
})();
