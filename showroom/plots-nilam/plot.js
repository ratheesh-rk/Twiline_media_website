const n=+new URLSearchParams(location.search).get("id"), p=PLOTS[n-1];
if(!p){ $("#plot").innerHTML='<section><h1>Plot not found</h1><a class="btn" href="plots.html">Open the layout</a></section>'; }
else{
  document.title=`Plot ${p.n} | Marutham Layouts`; const s=statusOf(p.n);
  $("#plot").innerHTML=`<section class="mapwrap"><div><p><a href="plots.html">All plots</a></p><h1>Plot ${p.n}</h1><p><span class="tag">${s}</span></p><p class="price">${Kit.inr(p.price)}</p>
  <table><tbody><tr><th>Area</th><td>${p.size} sq ft (${(p.size/435.6).toFixed(2)} cents)</td></tr><tr><th>Sides</th><td>${p.width} ft wide, ${p.depth} ft deep</td></tr><tr><th>Facing</th><td>${p.facing}</td></tr><tr><th>Corner plot</th><td>${p.corner?"Yes":"No"}</td></tr><tr><th>Rate used</th><td>${Kit.inr(RATE)} a sq ft${p.corner?", plus 5% corner":""}${p.facing==="East"?", plus 3% east":""}</td></tr><tr><th>Approval</th><td><span class="ph">PLACEHOLDER: DTCP and RERA numbers</span></td></tr></tbody></table>
  <p>Sample price. Stamp duty, registration and development charges are extra and must be confirmed in writing.</p>
  <div class="row">${s==="Available"?`<a class="btn" href="visit.html?id=${p.n}&type=hold">Request a hold</a>`:""}${s!=="Sold"?`<a class="btn ghost" href="visit.html?id=${p.n}">Book a site visit</a>`:""}<button type="button" class="btn ghost" onclick="print()">Print</button></div></div>
  <div><div class="map" id="map"></div><div id="legend">${LEGEND}</div></div></section>`;
  drawMap($("#map"),{selected:p.n,onSelect:(m,user)=>{ if(user&&m!==p.n) location.href=`plot.html?id=${m}`; }});
}
