const vf=$("#vf"), dateEl=vf.elements.Date, TIMES=["10:30 am","11:00 am","12:00 pm","2:30 pm","4:00 pm","5:30 pm","7:00 pm"];
const only=new URLSearchParams(location.search).get("saree");
if(only&&SAREES.some(s=>s.id===only)&&!Short.has(only)) Short.toggle(only);
const names=()=>Short.get().map(id=>SAREES.find(s=>s.id===id).name);
$("#picked").innerHTML=names().length?names().map(n=>`<li>${n}</li>`).join(""):"<li>None yet. Tell us colours and budget instead.</li>";
dateEl.min=Kit.isoDay(0); dateEl.max=Kit.isoDay(30); dateEl.value=Kit.isoDay(1);
/* A slot is closed when a booking that is not cancelled holds it, or it has passed today. */
function closed(date,t){
  if(Kit.list("video call").some(r=>r.status!=="Cancelled"&&r.data.Date===date&&r.data.Time===t)) return true;
  if(date!==Kit.isoDay(0)) return false;
  const [,h,m,ap]=t.match(/(\d+):(\d+) (am|pm)/), d=new Date(); return ((+h%12)+(ap==="pm"?12:0))*60+ +m <= d.getHours()*60+d.getMinutes();
}
function slots(){ $("#slots").innerHTML=TIMES.map(t=>`<label><input type="radio" name="Time" value="${t}" ${closed(dateEl.value,t)?"disabled":""}><span>${t}</span></label>`).join(""); }
dateEl.onchange=slots; slots();
vf.onsubmit=e=>{
  e.preventDefault(); const d=Object.fromEntries(new FormData(vf)), err=$("#err");
  const bad = !d.Name.trim()?"Enter your name.":d.Phone.replace(/\D/g,"").length<10?"Enter a 10 digit WhatsApp number.":!d.Date||d.Date<dateEl.min||d.Date>dateEl.max?"Choose a date within the next 30 days.":!d.Time?"Choose a free time.":closed(d.Date,d.Time)?"That time was just taken. Choose another.":"";
  err.textContent=bad; if(bad){ if(d.Time&&closed(d.Date,d.Time)) slots(); return; }
  const rec=Kit.save("video call",{...d,Sarees:names().join(", ")});
  const box=Kit.confirm(vf,rec,{title:"Slot requested",text:"The shop will confirm on WhatsApp before the call.",again:"Book another"});
  box.querySelector("button").addEventListener("click",()=>{dateEl.value=Kit.isoDay(1);slots();});
};
