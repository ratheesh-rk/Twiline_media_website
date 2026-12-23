const f=$("#f"), q=new URLSearchParams(location.search);
const fill=(n,label,values)=>f.elements[n].innerHTML=`<option value="">${label}</option>`+values.map(v=>`<option>${v}</option>`).join("");
fill("occasion","All occasions",OCCASIONS); fill("fabric","All fabrics",[...new Set(SAREES.map(s=>s.fabric))]); fill("colour","All colours",[...new Set(SAREES.map(s=>s.colour))]);
[...f.elements].forEach(el=>{ if(q.get(el.name)) el.value=q.get(el.name); });
function draw(){
  const v=Object.fromEntries(new FormData(f));
  const out=SAREES.filter(s=>(!v.occasion||s.occasions.includes(v.occasion))&&(!v.fabric||s.fabric===v.fabric)&&(!v.colour||s.colour===v.colour)&&(!v.max||s.price<=+v.max));
  if(v.sort) out.sort((a,b)=>v.sort==="low"?a.price-b.price:b.price-a.price);
  $("#count").textContent=`${out.length} of ${SAREES.length} sarees`;
  $("#list").innerHTML=out.length?out.map(card).join(""):'<p>Nothing matches. <button type="button" class="btn ghost" id="clear">Clear filters</button></p>';
  const c=$("#clear"); if(c) c.onclick=()=>{f.reset();draw();};
  history.replaceState(null,"","?"+new URLSearchParams(Object.entries(v).filter(([,x])=>x)));
}
f.onchange=draw; f.onsubmit=e=>e.preventDefault(); draw();
