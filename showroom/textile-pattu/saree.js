const s=SAREES.find(x=>x.id===new URLSearchParams(location.search).get("id"));
if(!s){ $("#product").innerHTML='<section><h1>Saree not found</h1><a class="btn" href="collections.html">See all sarees</a></section>'; }
else{
  document.title=`${s.name} | Noolu Silks`;
  $("#product").innerHTML=`<div class="product"><div><div class="zoom" id="zoom" tabindex="0" role="button" aria-label="Zoom photo. Enter to zoom, arrow keys to move"><img id="big" src="images/${s.photos[0]}.jpg" alt="${s.name}" draggable="false"></div><p id="hint">Click to zoom, then drag to look at the weave.</p>${s.photos.length>1?`<div class="thumbs">${s.photos.map((p,i)=>`<button type="button" data-p="${p}" aria-pressed="${!i}" aria-label="Photo ${i+1}"><img src="images/${p}.jpg" alt=""></button>`).join("")}</div>`:""}</div>
  <div><p><a href="collections.html">All sarees</a></p><h1>${s.name}</h1><p class="price">${Kit.inr(s.price)}</p><p>${s.note}</p>
  <dl class="spec"><div><dt>Fabric</dt><dd>${s.fabric}</dd></div><div><dt>Colour</dt><dd>${s.colour}</dd></div><div><dt>Suits</dt><dd>${s.occasions.join(", ")}</dd></div><div><dt>Blouse</dt><dd>${s.blouse}</dd></div></dl>
  <p>Screen colour can differ from the cloth. Ask to see it in daylight on a video call.</p>
  <div class="row"><button type="button" class="btn" data-keep="${s.id}" aria-pressed="${Short.has(s.id)}">${Short.has(s.id)?"Shortlisted":"Shortlist"}</button><a class="btn ghost" href="video.html?saree=${s.id}">See it on video</a><a class="btn ghost" href="enquiry.html?saree=${s.id}">Enquire</a></div></div></div>`;
  const box=$("#zoom"), img=$("#big"); let z=1,x=0,y=0,start=null,moved=false;
  const paint=()=>{ const mx=box.clientWidth*(z-1)/2, my=box.clientHeight*(z-1)/2; x=Math.max(-mx,Math.min(mx,x)); y=Math.max(-my,Math.min(my,y)); img.style.transform=`translate(${x}px,${y}px) scale(${z})`; box.classList.toggle("on",z>1); $("#hint").textContent=z>1?"Drag to move. Click again or press Escape to close.":"Click to zoom, then drag to look at the weave."; };
  const zoomAt=(cx,cy)=>{ if(z>1){z=1;x=y=0;}else{z=2.8; const r=box.getBoundingClientRect(); x=cx==null?0:(r.width/2-(cx-r.left))*(z-1); y=cy==null?0:(r.height/2-(cy-r.top))*(z-1);} paint(); };
  box.onpointerdown=e=>{ start={px:e.clientX,py:e.clientY,x,y}; moved=false; box.setPointerCapture(e.pointerId); };
  box.onpointermove=e=>{ if(!start)return; const dx=e.clientX-start.px, dy=e.clientY-start.py; if(Math.abs(dx)+Math.abs(dy)>6) moved=true; if(z>1){x=start.x+dx;y=start.y+dy;paint();} };
  box.onpointerup=e=>{ if(start&&!moved) zoomAt(e.clientX,e.clientY); start=null; };
  box.onpointercancel=()=>start=null;
  box.onkeydown=e=>{ const k={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key]; if(e.key==="Enter"||e.key===" "){e.preventDefault();zoomAt();} else if(e.key==="Escape"&&z>1) zoomAt(); else if(k&&z>1){e.preventDefault();x+=k[0];y+=k[1];paint();} };
  document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{ img.src=`images/${b.dataset.p}.jpg`; z=1;x=y=0;paint(); document.querySelectorAll("[data-p]").forEach(o=>o.setAttribute("aria-pressed",o===b)); });
  const rel=SAREES.filter(o=>o.id!==s.id&&o.occasions.some(c=>s.occasions.includes(c))).slice(0,4);
  $("#more").innerHTML=`<h2>For the same occasion</h2><div class="grid">${rel.map(card).join("")}</div>`;
}
