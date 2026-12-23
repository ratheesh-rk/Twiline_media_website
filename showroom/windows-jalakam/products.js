(() => {
let group = "All";
const draw = () => {
  document.getElementById("tabs").innerHTML = ["All", "Windows", "Doors"].map(g => `<button type="button" aria-pressed="${g === group}" data-g="${g}">${g}</button>`).join("");
  document.getElementById("list").innerHTML = PRODUCTS.filter(p => group === "All" || p.group === group).map(p => `<article class="prod"><a class="shot" href="product.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="${p.name}, representative photo" loading="lazy"></a>
<div class="diagram">${drawing({ type: p.type, w: p.start[0], h: p.start[1], colour: "Dark grey", glass: "Clear 5 mm" }, { dims: false })}</div>
<div class="info"><h2><a href="product.html?id=${p.id}">${p.name}</a></h2><p>${p.lead}</p><dl><div><dt>Good for</dt><dd>${p.good}</dd></div><div><dt>Width</dt><dd>${TYPES[p.type].w.join(" to ")} mm</dd></div><div><dt>Height</dt><dd>${TYPES[p.type].h.join(" to ")} mm</dd></div></dl></div></article>`).join("");
};
document.getElementById("tabs").addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (b) { group = b.dataset.g; draw(); document.querySelector(`[data-g="${group}"]`).focus(); } });
draw();
})();
