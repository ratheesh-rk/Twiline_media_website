(() => {
const f = document.getElementById("try");
f.querySelector("#try-colours").insertAdjacentHTML("beforeend", swatches("colour", "Dark grey"));
const draw = () => {
  const d = new FormData(f), type = d.get("type");
  const o = { type, w: +d.get("w"), h: +d.get("h"), qty: 1, material: "uPVC", colour: d.get("colour"), glass: TYPES[type].door ? "Toughened 6 mm" : "Clear 5 mm", mesh: false };
  const bad = problem(o);
  document.getElementById("try-w").textContent = o.w + " mm";
  document.getElementById("try-h").textContent = o.h + " mm";
  document.getElementById("try-svg").innerHTML = drawing(o);
  const r = range([o]);
  document.getElementById("try-price").textContent = bad || `${Kit.inr(r.low)} to ${Kit.inr(r.high)}`;
  const link = document.getElementById("try-add");
  link.href = `quote.html?${new URLSearchParams({ type, w: o.w, h: o.h, colour: o.colour, glass: o.glass })}`;
};
f.addEventListener("input", e => {
  if (e.target.name === "type") { const p = PRODUCTS.find(x => x.type === e.target.value), t = TYPES[p.type]; for (const [k, i] of [["w", 0], ["h", 1]]) { f.elements[k].min = t[k][0]; f.elements[k].max = t[k][1]; f.elements[k].value = p.start[i]; } }
  draw();
});
f.addEventListener("submit", e => e.preventDefault());
draw();
document.getElementById("index").innerHTML = PRODUCTS.map(p => `<li><a href="product.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="" loading="lazy"><span class="rn">${p.name}</span><span class="rd">${p.lead}</span><span class="rp">from about ${Kit.inr(from(p).low)}</span></a></li>`).join("");
})();
