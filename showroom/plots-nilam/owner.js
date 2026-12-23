const sel=$("#pstatus");
let chosen=1;
function side(n){
  chosen=n; const p=PLOTS[n-1], s=statusOf(n), reqs=Kit.list().filter(r=>r.data.Plot===String(n)&&r.status!=="Cancelled");
  $("#pname").textContent=`Plot ${n}, ${p.size} sq ft, ${Kit.inr(p.price)}`;
  sel.value=s;
  $("#preq").innerHTML=reqs.length?reqs.map(r=>`<li>${Kit.esc(r.kind)} ${Kit.esc(r.ref)}: ${Kit.esc(r.data.Name)} (${Kit.esc(r.status)})</li>`).join(""):"<li>No requests for this plot.</li>";
}
function tally(){ const ov=overrides(); $("#tally").textContent=STATES.map(s=>`${s}: ${PLOTS.filter(p=>statusOf(p.n,ov)===s).length}`).join("   "); }
$("#legend").innerHTML=LEGEND;
const map=drawMap($("#map"),{selected:1,onSelect:side,label:"Plot status editor"});
sel.onchange=()=>{ setStatus(chosen,sel.value); map.update(); side(chosen); tally(); $("#saved").textContent=`Plot ${chosen} is now ${sel.value}.`; };
tally();
Kit.owner($("#owner"),{title:"Requests"});
$("#owner").addEventListener("change",()=>side(chosen));
addEventListener("storage",()=>{map.update();side(chosen);tally();});
