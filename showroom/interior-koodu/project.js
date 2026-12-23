(() => {
const root = document.getElementById("main");
const i = PROJECTS.findIndex(p => p.id === new URLSearchParams(location.search).get("id"));
if (i < 0) { root.innerHTML = `<section class="page-head"><h1>Project not found</h1><p>The link may be old. <a href="projects.html">See all projects</a>.</p></section>`; return; }
const p = PROJECTS[i], d = DESIGNERS.find(x => x.id === p.by), prev = PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
const design = p.room === "kitchen" ? "kitchen" : p.room === "bedroom" ? "wardrobe" : "";
document.title = `${p.title}, ${p.area} | Koodu Interiors`;
root.innerHTML = `<section class="page-head"><p><a href="projects.html">All projects</a></p><h1>${p.title}</h1><p>${p.area} · ${p.home} · ${p.sqft} sq ft home</p></section>
<figure class="compare" id="cmp">
  <img src="images/${p.img}.jpg" alt="Finished room: ${p.title}">
  <div class="over">${planSVG(p.plan)}</div>
  <span class="tag left">Plan</span><span class="tag right">Finished</span>
  <input type="range" min="0" max="100" value="50" aria-label="Show more of the plan or the finished room">
  <span class="handle" aria-hidden="true"></span>
</figure>
<p class="fine">Drag the handle, or use the arrow keys, to compare. The drawing is an illustrative layout, not a survey of the photographed room.</p>
<section class="two">
  <div><h2>What was done</h2><p>${p.text}</p><h3>Materials and parts</h3><ul class="ticks">${p.materials.map(m => `<li>${m}</li>`).join("")}</ul>
  <p class="actions"><a class="btn" href="estimate.html?room=${p.room}">Estimate a room like this</a>${design ? `<a class="btn ghost" data-design="${design}">Design your own ${design}</a>` : ""}</p></div>
  <aside><a class="person" href="designers.html#${d.id}"><img src="images/${d.img}.jpg" alt="${d.name}"><span><b>${d.name}</b>${d.role}</span></a><p><a href="visit.html?d=${d.id}">Book a visit with ${d.name.split(" ")[0]}</a></p></aside>
</section>
<section class="more">${p.more.map(m => `<img src="images/${m}.jpg" alt="Related detail photo" loading="lazy">`).join("")}</section>
<nav class="pager" aria-label="More projects"><a href="project.html?id=${prev.id}"><span>Previous</span>${prev.title}</a><a href="project.html?id=${next.id}"><span>Next</span>${next.title}</a></nav>`;
if (design) { const a = root.querySelector("[data-design]"); a.href = `${DESIGNER_URL}?p=${design}&quote=1`; a.target = "_blank"; a.rel = "noopener"; }
const cmp = document.getElementById("cmp");
cmp.querySelector("input").addEventListener("input", e => cmp.style.setProperty("--x", e.target.value + "%"));
})();
