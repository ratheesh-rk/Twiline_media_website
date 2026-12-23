const f=$("#f"), panel=$("#panel");
function show(n,user){
  const p=PLOTS[n-1], s=statusOf(n);
  panel.innerHTML=`<p class="tag">${s}</p><h2>Plot ${p.n}${p.corner?", corner":""}</h2><p class="price">${Kit.inr(p.price)}</p>
  <dl><div><dt>Area</dt><dd>${p.size} sq ft</dd></div><div><dt>Sides</dt><dd>${p.width} x ${p.depth} ft</dd></div><div><dt>Facing</dt><dd>${p.facing}</dd></div></dl>
  <p class="mono">Sample price. Registration and charges extra.</p>
  <div class="row">${s==="Available"?`<a class="btn" href="visit.html?id=${p.n}&type=hold">Request a hold</a>`:`<span>This plot is ${s.toLowerCase()}.</span>`}${s!=="Sold"?`<a class="btn ghost" href="visit.html?id=${p.n}">Visit this plot</a>`:""}<a class="btn ghost" href="plot.html?id=${p.n}">Full details</a></div>`;
  if(user&&matchMedia("(max-width:860px)").matches) panel.scrollIntoView({block:"nearest"});
}
const first=PLOTS.find(p=>statusOf(p.n)==="Available");
$("#legend").innerHTML=LEGEND;
const map=drawMap($("#map"),{selected:first?first.n:1,onSelect:show});
function filter(){
  const v={size:f.elements.size.value,facing:f.elements.facing.value,max:f.elements.max.value,open:f.elements.open.checked}, ov=overrides();
  map.update(v);
  const l=PLOTS.filter(p=>matches(p,v,statusOf(p.n,ov)));
  $("#count").textContent=`${l.length} of ${PLOTS.length} plots match. Others are faded on the map.`;
  $("#rows").innerHTML=l.map(p=>`<tr><td><a href="plot.html?id=${p.n}">Plot ${p.n}</a></td><td>${p.size}</td><td>${p.facing}</td><td>${Kit.inr(p.price)}</td><td>${statusOf(p.n,ov)}</td></tr>`).join("")||'<tr><td colspan="5">No plot matches. Widen the filters.</td></tr>';
}
f.oninput=filter; f.onsubmit=e=>e.preventDefault(); f.onreset=()=>setTimeout(filter); filter();
addEventListener("storage",()=>filter());
