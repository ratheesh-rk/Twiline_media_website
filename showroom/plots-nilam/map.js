/* Draws the layout into `el`. Returns {update(filters), select(n)}. */
function drawMap(el,{selected=1,onSelect=()=>{},label="Plot layout"}={}){
  const X=[30,112,194,324,406,488], W=82, H={40:86,50:104,60:120}, ROAD=38;
  let y=0; const roads=[], rowY=[];
  ROW_FT.forEach((d,r)=>{ if(r%2===0){roads.push(y);y+=ROAD;} rowY[r]=y; y+=H[d]; });
  const parkY=y, total=y+110;
  const road=(ry,i)=>`<rect x="0" y="${ry}" width="600" height="${ROAD}" fill="#d8d6cc"/><text x="150" y="${ry+25}" font-size="15" text-anchor="middle" font-family="IBM Plex Mono,monospace">${i?"23 ft road":"30 ft road"}</text>`;
  el.innerHTML=`<svg viewBox="0 0 600 ${total}" role="group" aria-label="${label}. Arrow keys move between plots, Enter selects.">
  <defs><pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#f4cf6b"/><rect width="4" height="10" fill="#dca52c"/></pattern></defs>
  <rect x="0" y="0" width="30" height="${parkY}" fill="#d8d6cc"/><rect x="570" y="0" width="30" height="${parkY}" fill="#d8d6cc"/>${roads.map(road).join("")}<rect x="276" y="0" width="48" height="${total}" fill="#c9c6ba"/>
  <text transform="translate(306 ${parkY/2}) rotate(-90)" font-size="16" text-anchor="middle" font-family="IBM Plex Mono,monospace">40 ft main road</text>
  <rect x="30" y="${parkY+8}" width="240" height="94" fill="#9fc78a" stroke="#17231b"/><text x="150" y="${parkY+62}" font-size="20" text-anchor="middle">Park</text>
  <rect x="330" y="${parkY+8}" width="150" height="94" fill="#bcd9e0" stroke="#17231b"/><text x="405" y="${parkY+62}" font-size="18" text-anchor="middle">Water tank</text>
  <text x="540" y="${parkY+40}" font-size="20" text-anchor="middle">N ↓</text><text x="540" y="${parkY+70}" font-size="13" text-anchor="middle">Gate side</text>
  ${PLOTS.map(p=>{ const x=X[p.col], py=rowY[p.row], h=H[p.depth]; return `<g class="plot" data-n="${p.n}" role="button" tabindex="-1" transform="translate(${x} ${py})"><rect class="base" width="${W}" height="${h}"/><text x="${W/2}" y="${h/2-6}" font-size="26" font-weight="600">${p.n}</text><text class="st" x="${W/2}" y="${h/2+17}" font-size="17"></text><text x="${W/2}" y="${h-9}" font-size="13">${p.size}</text></g>`; }).join("")}</svg>`;
  const nodes=[...el.querySelectorAll(".plot")]; let cur=selected, filters={};
  function update(f){
    if(f) filters=f;
    const ov=overrides();
    nodes.forEach(g=>{ const p=PLOTS[g.dataset.n-1], s=statusOf(p.n,ov);
      g.setAttribute("class",`plot ${s}${p.n===cur?" sel":""}${matches(p,filters,s)?"":" dim"}`);
      g.querySelector(".st").textContent=s==="Available"?"AVAIL":s.toUpperCase();
      g.setAttribute("aria-label",`Plot ${p.n}, ${p.size} square feet, ${p.facing} facing, ${s}`);
      g.setAttribute("aria-pressed",p.n===cur); g.setAttribute("tabindex",p.n===cur?0:-1); });
  }
  function select(n,user){ cur=n; update(); onSelect(n,user); }
  el.addEventListener("click",e=>{ const g=e.target.closest(".plot"); if(g) select(+g.dataset.n,true); });
  el.addEventListener("keydown",e=>{
    const g=e.target.closest(".plot"); if(!g) return; const n=+g.dataset.n;
    if(e.key==="Enter"||e.key===" "){e.preventDefault();select(n,true);return;}
    const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-6,ArrowDown:6}[e.key]; if(!step) return;
    e.preventDefault(); const to=n+step; if(to<1||to>PLOTS.length) return;
    g.setAttribute("tabindex",-1); const t=nodes[to-1]; t.setAttribute("tabindex",0); t.focus();
  });
  update(); onSelect(cur,false);
  return {update,select};
}
const LEGEND=`<div class="legend"><span><i style="background:#cfe6b8"></i>Available</span><span><i style="background:repeating-linear-gradient(45deg,#f4cf6b 0 4px,#dca52c 4px 7px)"></i>Held</span><span><i style="background:#8d948a"></i>Sold</span></div>`;
