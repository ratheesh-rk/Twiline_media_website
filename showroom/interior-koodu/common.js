/* Header, footer, sample records and small helpers shared by every page. */
(() => {
Kit.init({ id: "interior-koodu", name: BIZ.name, whatsapp: BIZ.whatsapp, statuses: ["New", "Contacted", "Visit fixed", "Quoted", "Closed", "Cancelled"] });

/* n-th working day from today; the studio is closed on Sundays */
window.workDay = n => { let i = 0, left = n; while (left > 0) { i++; if (new Date(Kit.isoDay(i) + "T00:00").getDay() !== 0) left--; } return Kit.isoDay(i); };
window.money = n => Kit.inr(n);

Kit.seed([
  { kind: "estimate", status: "New", data: { Name: "Sample: Priya S", Phone: "00000 00000", Locality: "HSR Layout", Rooms: "Kitchen (medium, acrylic); Bedroom (8 ft wardrobe, laminate)", Estimate: "₹2,90,000 to ₹3,43,000" } },
  { kind: "visit", status: "Visit fixed", data: { Designer: "Ananya Rao", Where: "At my home", Date: workDay(2), Time: "11:30", Name: "Sample: Kiran M", Phone: "00000 00000", Locality: "Sarjapur Road" } },
  { kind: "estimate", status: "Quoted", data: { Name: "Sample: Joseph T", Phone: "00000 00000", Locality: "Hebbal", Rooms: "Living room (large, veneer); Study (two desks, laminate)", Estimate: "₹2,06,000 to ₹2,44,000" } },
  { kind: "visit", status: "New", data: { Designer: "Rohit Menon", Where: "At the studio", Date: workDay(3), Time: "16:00", Name: "Sample: Farah N", Phone: "00000 00000", Locality: "Indiranagar" } },
  { kind: "estimate", status: "Contacted", data: { Name: "Sample: Vivek R", Phone: "00000 00000", Locality: "Whitefield", Rooms: "Kitchen (large, PU paint); Bathroom (3 ft vanity)", Estimate: "₹4,10,000 to ₹4,85,000" } }
]);

const page = document.body.dataset.page;
const NAV = [["index", "Studio"], ["projects", "Projects"], ["estimate", "Estimate"], ["designers", "Designers"], ["visit", "Book a visit"]];
const links = NAV.map(([p, t]) => `<a href="${p}.html"${p === page ? ' aria-current="page"' : ""}>${t}</a>`).join("");
const wa = Kit.waUrl(`Hello ${BIZ.name}, I would like to talk about my home.`);

document.getElementById("top").innerHTML = `<a class="skip" href="#main">Skip to content</a>
<div class="rail-in"><a class="brand" href="index.html">Koodu<span>Interiors, Bangalore</span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${links}</nav>
<p class="rail-contact"><a href="tel:${BIZ.phone}">${BIZ.phoneShown}</a><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a><span>${BIZ.address}<br>Monday to Saturday, 10 to 6.30</span></p></div>`;

const menu = document.querySelector(".menu");
menu.onclick = () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", open); document.getElementById("top").classList.toggle("open", open); menu.textContent = open ? "Close" : "Menu"; };
addEventListener("keydown", e => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { menu.click(); menu.focus(); } });

document.getElementById("foot").innerHTML = `<div class="foot-grid"><p class="foot-name">Koodu Interiors</p><p>${BIZ.address}<br><a href="tel:${BIZ.phone}">${BIZ.phoneShown}</a><br><a href="mailto:${BIZ.email}">${BIZ.email}</a></p><p>${links}</p></div>
<p class="fine">Demo site. The business, people, projects and prices are made up; photos are representative stock photos and do not show its staff or work. <a href="owner.html">Owner view</a></p>`;

if (page !== "owner") {
  const main = page === "estimate" ? ["#sheet", "See total"] : page === "visit" ? ["#book", "Pick a time"] : ["estimate.html", "Estimate"];
  document.body.insertAdjacentHTML("beforeend", `<div class="dock"><a href="tel:${BIZ.phone}">Call</a><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a><a class="main" href="${main[0]}">${main[1]}</a></div>`);
}

/* links into the design-it-yourself tool */
document.querySelectorAll("[data-design]").forEach(a => { a.href = `${DESIGNER_URL}?p=${a.dataset.design}&quote=1`; a.target = "_blank"; a.rel = "noopener"; });

window.projectCard = p => `<a class="pcard" href="project.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="${Kit.esc(p.title)}" loading="lazy"><span class="pmeta">${p.area} · ${p.home}</span><span class="ptitle">${p.title}</span></a>`;
})();
