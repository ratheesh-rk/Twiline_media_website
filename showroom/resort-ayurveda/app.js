/* Shared header, footer and small helpers for every page. */
const App = (() => {
  Kit.init({ id: "neermaruthu-ayurveda", name: HOUSE.full, whatsapp: HOUSE.wa, statuses: ["New", "Called", "Confirmed", "Closed"] });
  Kit.seed([
    { kind: "consultation", data: { Name: "Sample: Lakshmi", Phone: "00000 00000", "Days available": "14", "Wants to talk about": "Sleep routine", "Preferred call time": "Morning" } },
    { kind: "booking", status: "Called", data: { Name: "Sample: Joseph", Phone: "00000 00000", Programme: "Seven days", Room: "Garden Room", "Arrival date": Kit.isoDay(20), Estimate: Kit.inr(58600) } },
    { kind: "pickup", status: "Confirmed", data: { Name: "Sample: Meera", Phone: "00000 00000", Airport: "Coimbatore (CJB)", "Arrival date": Kit.isoDay(12), "Landing time": "10:40", Flight: "Sample flight", Passengers: "1" } }
  ]);
  const $ = s => document.querySelector(s), q = new URLSearchParams(location.search);
  const page = document.body.dataset.page;
  const links = [["programmes", "programmes.html", "Programmes"], ["stay", "stay.html", "Rooms and price"], ["pickup", "pickup.html", "Airport pickup"]];
  const leaf = `<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path d="M27 4C13 4 5 11 5 21c0 3 1 5 2 7 2-8 7-13 14-16-6 5-10 9-12 17 12 2 19-8 18-25z" fill="currentColor"/></svg>`;
  $("[data-head]").outerHTML = `<a class="skip" href="#main">Skip to content</a><header class="head"><div class="wrap">
    <a class="brand" href="index.html">${leaf}<span>Neermaruthu<small>Ayurveda House, Kollengode</small></span></a>
    <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">${links.map(([id, href, t]) => `<a href="${href}"${page === id ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="questionnaire.html"${page === "questionnaire" ? ' aria-current="page"' : ""}>Ask for a consultation</a></nav></div></header>`;
  const menu = $(".menu");
  menu.onclick = () => menu.setAttribute("aria-expanded", String($("#nav").classList.toggle("open")));
  $("[data-foot]").outerHTML = `<footer class="foot"><div class="wrap">
    <div><p class="foot-name">${HOUSE.full}</p><p>Kollengode, Palakkad district, Kerala<br><span class="faint">Sample address</span></p></div>
    <div><p><b>Phone</b> 00000 00000<br><b>Office hours</b> 8 am to 7 pm, every day</p><p><a class="tap" href="${Kit.esc(Kit.waUrl("Hello, I would like to ask about a stay at " + HOUSE.full + "."))}" target="_blank" rel="noopener">Message us on WhatsApp</a></p></div>
    <div class="foot-links">${links.map(([, href, t]) => `<a href="${href}">${t}</a>`).join("")}<a href="questionnaire.html">Health questionnaire</a><a href="owner.html">Owner view</a></div>
    <p class="fine">Demo website. Names, people, timings and prices are samples. Nothing here is medical advice, and no therapy described is offered as a cure or treatment for any disease. Keep taking prescribed medicines unless your own doctor changes them.</p></div></footer>`;
  const img = (name, alt, extra = "") => `<img src="../_resort/img/${name}.jpg" alt="${Kit.esc(alt)}" ${extra}>`;
  const setUrl = params => {
    const s = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "" && v != null && v !== false)).toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
  };
  /* Returns the first problem as [message, field]. rules: [field name, test, message] */
  const check = (form, rules) => {
    form.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
    for (const [name, test, message] of rules) {
      const el = form.elements[name];
      if (!test(el)) {
        const field = el instanceof RadioNodeList ? el[0] : el;
        field.setAttribute("aria-invalid", "true"); field.focus();
        return message;
      }
    }
    return "";
  };
  const filled = el => el.value.trim() !== "";
  const phoneOk = el => el.value.replace(/\D/g, "").length >= 10 && el.value.replace(/\D/g, "").length <= 13;
  return { $, q, img, setUrl, check, filled, phoneOk };
})();
