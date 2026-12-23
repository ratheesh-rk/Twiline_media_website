$("#rows").innerHTML=FAMILY.map(([who,what,n,rate,ch],i)=>`<tr><td><b>${who}</b><br>${what}</td><td><input type="number" min="0" max="99" value="${n}" inputmode="numeric" aria-label="Number for ${who}, ${what}" data-n="${i}"></td><td><select aria-label="Spend per piece for ${who}, ${what}" data-r="${i}">${ch.map(c=>`<option value="${c}"${c===rate?" selected":""}>${Kit.inr(c)}</option>`).join("")}</select></td></tr>`).join("");
const rows=()=>FAMILY.map((f,i)=>({who:f[0],what:f[1],count:$(`[data-n="${i}"]`).value,rate:$(`[data-r="${i}"]`).value}));
function paint(){
  const t=totals(rows(),+$("#budget").value);
  $("#tot").textContent=Kit.inr(t.sum); $("#pieces").textContent=`${t.pieces} pieces`;
  $("#bud").className=t.left!==null&&t.left<0?"over":"";
  $("#bud").textContent=t.left===null?"Enter a total budget to compare.":t.left<0?`${Kit.inr(-t.left)} over your budget. Lower the spend on a row or the number.`:`${Kit.inr(t.left)} left in your budget.`;
}
$("#rows").oninput=paint; $("#budget").oninput=paint; $("#wdate").min=Kit.isoDay(0); paint();
$("#print").onclick=()=>print();
const wf=$("#wf");
wf.onsubmit=e=>{
  e.preventDefault(); const d=Object.fromEntries(new FormData(wf)), t=totals(rows(),+d.Budget);
  const bad=!t.pieces?"Add at least one piece.":!d["Wedding date"]||d["Wedding date"]<Kit.isoDay(0)?"Choose the wedding date (today or later).":!d.Name.trim()?"Enter your name.":d.Phone.replace(/\D/g,"").length<10?"Enter a 10 digit phone number.":"";
  $("#err").textContent=bad; if(bad) return;
  const list=rows().filter(r=>+r.count>0).map(r=>`${r.who}, ${r.what}: ${r.count} x ${Kit.inr(+r.rate)}`).join("; ");
  const rec=Kit.save("wedding package",{Name:d.Name,Phone:d.Phone,"Wedding date":d["Wedding date"],Pieces:String(t.pieces),Estimate:Kit.inr(t.sum),Budget:d.Budget?Kit.inr(+d.Budget):"",Sheet:list});
  Kit.confirm(wf,rec,{title:"Sheet sent",text:"The shop will call to fix a day and keep colours ready.",again:"Edit and send again"});
};
