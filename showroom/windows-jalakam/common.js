/* Header, footer, sample records and helpers shared by every page. */
(() => {
Kit.init({ id: "windows-jalakam", name: BIZ.name, whatsapp: BIZ.whatsapp, statuses: ["New", "Called", "Measured", "Quoted", "Closed", "Cancelled"] });
const sample = (...list) => { const r = range(list); return { Openings: list.map(describe).join(" | "), "Rough price": `${Kit.inr(r.low)} to ${Kit.inr(r.high)}` }; };
const o = (room, type, w, h, qty, colour = "White", glass = "Clear 5 mm", material = "uPVC", mesh = false) => ({ room, type, w, h, qty, colour, glass, material, mesh });
Kit.seed([
  { kind: "quote", status: "New", data: { Name: "Sample: Anil K", Phone: "00000 00000", Place: "Kuriachira", "Measure date": Kit.isoDay(4), ...sample(o("Bedroom", "sliding", 1500, 1200, 3, "White", "Clear 5 mm", "uPVC", true), o("Bath", "ventilator", 600, 450, 2, "White", "Frosted")) } },
  { kind: "quote", status: "Called", data: { Name: "Sample: Mini Varghese", Phone: "00000 00000", Place: "Guruvayur", "Measure date": Kit.isoDay(6), ...sample(o("Hall", "slidingdoor", 2400, 2100, 1, "Dark grey", "Toughened 6 mm", "Aluminium")) } },
  { kind: "quote", status: "Measured", data: { Name: "Sample: Suresh P", Phone: "00000 00000", Place: "Irinjalakuda", "Measure date": Kit.isoDay(-2), ...sample(o("Front", "casement", 1200, 1350, 4, "Wood finish")) } },
  { kind: "quote", status: "Quoted", data: { Name: "Sample: Fathima R", Phone: "00000 00000", Place: "Chalakudy", "Measure date": Kit.isoDay(-8), ...sample(o("Stair", "fixed", 900, 2400, 1, "Black", "Tinted", "Aluminium"), o("Kitchen", "sliding", 1200, 900, 1)) } }
]);

const page = document.body.dataset.page;
const NAV = [["index", "Home"], ["products", "Windows and doors"], ["quote", "Quote builder"]];
const links = NAV.map(([p, t]) => `<a href="${p}.html"${p === page || (p === "products" && page === "product") ? ' aria-current="page"' : ""}>${t}</a>`).join("");
const wa = Kit.waUrl(`Hello ${BIZ.name}, I need a quote for windows.`);
let n = 0;
try { n = (JSON.parse(localStorage.getItem("jalakam_list")) || []).length; } catch {}

document.getElementById("top").innerHTML = `<a class="skip" href="#main">Skip to content</a>
<div class="strip"><div class="wrap"><span>Workshop in ${BIZ.address}</span><span>Monday to Saturday, 9 to 6</span><a href="tel:${BIZ.phone}">${BIZ.phoneShown}</a></div></div>
<div class="bar wrap"><a class="brand" href="index.html"><i aria-hidden="true"></i>Jalakam<small>uPVC and aluminium</small></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${links}<a class="list-link" href="quote.html#list">My list <b id="list-count">${n}</b></a></nav></div>`;
const menu = document.querySelector(".menu");
menu.onclick = () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", open); document.getElementById("top").classList.toggle("open", open); };
addEventListener("keydown", e => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); } });

document.getElementById("foot").innerHTML = `<div class="wrap foot-grid"><div><p class="foot-name">Jalakam Windows</p><p>${BIZ.address}</p></div><p><a href="tel:${BIZ.phone}">${BIZ.phoneShown}</a><br><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a><br><a href="mailto:${BIZ.email}">${BIZ.email}</a></p><p>${links}</p></div>
<p class="wrap fine">Demo site. The business, products, prices and sample records are made up; photos are representative stock photos and do not show its products or work. <a href="owner.html">Owner view</a></p>`;

if (page !== "owner") document.body.insertAdjacentHTML("beforeend", `<div class="dock"><a href="tel:${BIZ.phone}">Call</a><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="${page === "quote" ? "#list" : "quote.html"}">${page === "quote" ? "My list" : "Get a price"}</a></div>`);
document.querySelectorAll("[data-design]").forEach(a => { a.href = `${DESIGNER_URL}?p=windows&quote=1`; a.target = "_blank"; a.rel = "noopener"; });

window.from = p => range([{ type: p.type, w: p.start[0], h: p.start[1], qty: 1, material: "uPVC", colour: "White", glass: TYPES[p.type].door ? "Toughened 6 mm" : "Clear 5 mm" }]);
window.swatches = (name, current) => Object.entries(COLOURS).map(([k, v]) => `<label class="swatch"><input type="radio" name="${name}" value="${k}"${k === current ? " checked" : ""}><span><i style="background:${v.hex}"></i>${k}</span></label>`).join("");
window.options = (obj, current) => Object.keys(obj).map(k => `<option${k === current ? " selected" : ""}>${k}</option>`).join("");
})();
