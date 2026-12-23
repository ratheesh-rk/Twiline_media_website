const vf=$("#vf"), q=new URLSearchParams(location.search), TIMES=["10:00 am","11:30 am","2:30 pm","4:00 pm","5:30 pm"];
const type=()=>vf.elements.Type.value;
if(q.get("type")==="hold") vf.elements.Type.value="Hold request";
const dateEl=vf.elements.Date; dateEl.min=Kit.isoDay(0); dateEl.max=Kit.isoDay(45); dateEl.value=Kit.isoDay(1);
function plots(keep){
  const hold=type()==="Hold request", ov=overrides();
  const list=PLOTS.filter(p=>{const s=statusOf(p.n,ov);return hold?s==="Available":s!=="Sold";});
  vf.elements.Plot.innerHTML=`<option value="">${hold?"Choose a plot":"Not decided yet"}</option>`+list.map(p=>`<option value="${p.n}">Plot ${p.n}, ${p.size} sq ft, ${p.facing}, ${Kit.inr(p.price)}</option>`).join("");
  if(list.some(p=>String(p.n)===keep)) vf.elements.Plot.value=keep;
}
const taken=(d,t)=>{
  if(Kit.list("site visit").some(r=>r.status!=="Cancelled"&&r.data.Date===d&&r.data.Time===t)) return true;
  if(d!==Kit.isoDay(0)) return false;
  const [,h,m,ap]=t.match(/(\d+):(\d+) (am|pm)/), now=new Date(); return ((+h%12)+(ap==="pm"?12:0))*60+ +m<=now.getHours()*60+now.getMinutes();
};
function times(){ vf.elements.Time.innerHTML='<option value="">Choose a time</option>'+TIMES.map(t=>`<option value="${t}"${taken(dateEl.value,t)?" disabled":""}>${t}${taken(dateEl.value,t)?" (not free)":""}</option>`).join(""); }
function mode(){ const hold=type()==="Hold request"; $("#when").hidden=hold; $("#holdnote").hidden=!hold; $("#send").textContent=hold?"Request the hold":"Book the visit"; plots(vf.elements.Plot.value||q.get("id")); }
vf.addEventListener("change",e=>{ if(e.target.name==="Type") mode(); if(e.target.name==="Date") times(); });
mode(); times();
vf.onsubmit=e=>{
  e.preventDefault(); const d=Object.fromEntries(new FormData(vf)), hold=d.Type==="Hold request", err=$("#err");
  const bad=!d.Name.trim()?"Enter your name.":d.Phone.replace(/\D/g,"").length<10?"Enter a 10 digit phone number.":hold&&!d.Plot?"Choose the plot to hold.":hold&&statusOf(+d.Plot)!=="Available"?"That plot is no longer available.":!hold&&(!d.Date||d.Date<Kit.isoDay(0)||d.Date>dateEl.max)?"Choose a date in the next 45 days.":!hold&&!d.Time?"Choose a free time.":!hold&&taken(d.Date,d.Time)?"That time was just taken.":"";
  err.textContent=bad; if(bad){ plots(d.Plot); return; }
  delete d.Type; if(hold){delete d.Date;delete d.Time;delete d.Pickup;}
  const rec=Kit.save(hold?"hold request":"site visit",d);
  const box=Kit.confirm(vf,rec,{title:hold?"Hold requested":"Visit requested",text:hold?"The plot is not held until the office confirms it by phone. No money is taken on this site.":"The office will call to confirm the time.",again:"Make another"});
  box.querySelector(".kit-line").addEventListener("click",()=>{dateEl.value=Kit.isoDay(1);mode();times();});
};
