(() => {
const root = document.getElementById("main");
const p = PRODUCTS.find(x => x.id === new URLSearchParams(location.search).get("id"));
if (!p) { root.innerHTML = `<section class="wrap page-head"><h1>Product not found</h1><p><a href="products.html">See all windows and doors</a></p></section>`; return; }
const t = TYPES[p.type];
document.title = `${p.name} | Jalakam Windows, Thrissur`;
root.innerHTML = `<section class="wrap page-head"><p><a href="products.html">Windows and doors</a></p><h1>${p.name}</h1><p>${p.lead}</p></section>
<section class="wrap gallery"><img src="images/${p.img}.jpg" alt="${p.name}, representative photo">${p.more.map(m => `<img src="images/${m}.jpg" alt="Related opening, representative photo" loading="lazy">`).join("")}</section>
<section class="wrap work"><form id="try" novalidate>
  <h2>Try your size</h2>
  <div class="fields"><label>Width, mm<input type="number" name="w" value="${p.start[0]}" min="${t.w[0]}" max="${t.w[1]}" step="10"></label><label>Height, mm<input type="number" name="h" value="${p.start[1]}" min="${t.h[0]}" max="${t.h[1]}" step="10"></label>
  <label>Frame<select name="material">${options(MATERIALS, "uPVC")}</select></label><label>Glass<select name="glass">${options(GLASS, t.door ? "Toughened 6 mm" : p.type === "ventilator" ? "Frosted" : "Clear 5 mm")}</select></label></div>
  <fieldset class="colours"><legend>Frame colour</legend>${swatches("colour", "White")}</fieldset>
  <p class="price" aria-live="polite"><span>Rough price, one unit, sample rates</span><b id="price"></b></p>
  <p id="advice" class="advice"></p>
  <p class="actions"><a class="btn" id="add">Use this in my list</a><a class="btn alt" data-design>Open the window designer</a></p>
</form><div class="board" id="svg"></div></section>
<section class="wrap specs"><h2>Details</h2><table><tbody>
<tr><th scope="row">Good for</th><td>${p.good}</td></tr><tr><th scope="row">Know before you choose</th><td>${p.note}</td></tr>
<tr><th scope="row">Width range</th><td>${t.w.join(" to ")} mm</td></tr><tr><th scope="row">Height range</th><td>${t.h.join(" to ")} mm</td></tr>
<tr><th scope="row">Frame</th><td>uPVC or aluminium</td></tr><tr><th scope="row">Mosquito mesh</th><td>${t.mesh ? "Can be added" : "Not available on this type"}</td></tr></tbody></table></section>`;
const d = root.querySelector("[data-design]"); d.href = `${DESIGNER_URL}?p=windows&quote=1`; d.target = "_blank"; d.rel = "noopener";
const f = document.getElementById("try"), $ = id => document.getElementById(id);
const draw = () => {
  const v = new FormData(f);
  const o = { type: p.type, w: +v.get("w"), h: +v.get("h"), qty: 1, material: v.get("material"), colour: v.get("colour"), glass: v.get("glass") };
  const bad = problem(o);
  if (!bad) $("svg").innerHTML = drawing(o);
  const r = bad ? null : range([o]);
  $("price").textContent = bad || `${Kit.inr(r.low)} to ${Kit.inr(r.high)}`;
  $("advice").textContent = bad ? "" : advice(o);
  const a = $("add");
  if (bad) a.removeAttribute("href"); else a.href = `quote.html?${new URLSearchParams({ type: p.type, w: o.w, h: o.h, material: o.material, colour: o.colour, glass: o.glass })}`;
  a.setAttribute("aria-disabled", !!bad);
};
f.addEventListener("input", draw);
f.addEventListener("submit", e => e.preventDefault());
draw();
})();
