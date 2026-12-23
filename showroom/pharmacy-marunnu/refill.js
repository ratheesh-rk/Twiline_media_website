const rf=$("#rf"), err=$("#err");
$("#last").max=Kit.isoDay(0); $("#last").value=Kit.isoDay(0);
const next=()=>{ const l=$("#last").value, n=+$("#every").value; if(!l) return ""; let d=addDays(l,n); return d; };
const show=()=>{ const d=next(); $("#when").textContent=d?`Next refill around ${Kit.day(d)}. We would remind you 3 days before, on ${Kit.day(addDays(d,-3))}.`:""; };
rf.addEventListener("input",show); show();
rf.onsubmit=e=>{
  e.preventDefault(); const d=Object.fromEntries(new FormData(rf)), nx=next();
  const bad=!d.Name.trim()?"Enter your name.":!validPhone(d.Phone)?"Enter a 10 digit phone number.":!d["Remind about"].trim()?"Write what we should remind you about.":!nx||d["Last bought"]>Kit.isoDay(0)?"Choose the date you last bought it.":nx<Kit.isoDay(0)?"That refill date has passed. Send an order now instead.":"";
  err.textContent=bad; if(bad) return;
  const rec=Kit.save("refill",{...d,"Next date":nx});
  const box=Kit.confirm(rf,rec,{title:"Reminder noted",text:"A live site would message you. In this demo it appears in the owner view. You can also add it to your phone calendar.",again:"Add another"});
  const b=document.createElement("button"); b.type="button"; b.className="btn ghost"; b.textContent="Add to my calendar";
  b.onclick=()=>{ const s=addDays(nx,-3).replace(/-/g,""), a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Thanal Medicals demo//EN","BEGIN:VEVENT",`UID:${rec.ref}-${rec.at}@thanalmedicals.example`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g,"")}`,`DTSTART;VALUE=DATE:${s}`,"SUMMARY:Refill order from Thanal Medicals","END:VEVENT","END:VCALENDAR"].join("\r\n")],{type:"text/calendar"}));
    a.download="refill-reminder.ics"; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),500); };
  box.querySelector(".kit-actions").prepend(b);
  box.querySelector(".kit-actions .kit-line").addEventListener("click",()=>{$("#last").value=Kit.isoDay(0);show();});
};
