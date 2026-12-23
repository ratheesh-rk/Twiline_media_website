Kit.init({id:"pharmacy-marunnu",name:"Thanal Medicals",statuses:["Received","Checking","Ready","Delivered","Rejected"]});
const $=s=>document.querySelector(s);
const NAV=[["index.html","Home"],["how.html","How it works"],["order.html","Send a prescription"],["status.html","Order status"],["refill.html","Refill reminder"],["essentials.html","Non-medicine essentials"]];
function seed(){
  Kit.seed([
    {kind:"order",data:{Name:"Sample customer A",Phone:"00000 00000",Medicines:"As per prescription",Collect:"Pickup at counter"},status:"Ready"},
    {kind:"order",data:{Name:"Sample customer B",Phone:"00000 00000",Medicines:"Monthly list, 4 items",Collect:"Home delivery",Area:"Chandranagar"},status:"Checking"},
    {kind:"order",data:{Name:"Sample customer C",Phone:"00000 00000",Medicines:"Cotton roll, hand sanitiser",Collect:"Pickup at counter"},status:"Received"},
    {kind:"order",data:{Name:"Sample customer D",Phone:"00000 00000",Medicines:"Photo not readable",Collect:"Home delivery",Area:"Kalmandapam"},status:"Rejected"},
    {kind:"refill",data:{Name:"Sample customer E",Phone:"00000 00000","Remind about":"Monthly list","Every (days)":"30","Next date":Kit.isoDay(6)},status:"Received"}
  ]);
}
(function chrome(){
  const here=location.pathname.split("/").pop()||"index.html";
  $("#head").innerHTML=`<a class="skip" href="#main">Skip to content</a><div><a class="name" href="index.html">Thanal Medicals</a><small>Chandranagar, Palakkad</small></div><button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${NAV.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':""}>${t}</a>`).join("")}</nav><a class="call" href="tel:+910000000000">Call 00000 00000</a>`;
  $("#licence").innerHTML=`<span>Drug licence no: <b>[placeholder]</b></span><span>Registered pharmacist: <b>[name and registration no. placeholder]</b></span>`;
  $("#foot").innerHTML=`<p><b>Thanal Medicals</b>, Chandranagar, Palakkad. Open 8 am to 10 pm.<br>Call 00000 00000 or write to orders@thanalmedicals.example.</p><p>${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}<a href="owner.html">Owner view</a></p><p>Demo site: Thanal Medicals is a made-up pharmacy. Photos are representative stock photos and do not show its staff, customers or shop. Licence fields are placeholders. Nothing here is medical advice; ask your doctor or pharmacist.</p>`;
  const bar=document.createElement("div");bar.className="bar";bar.innerHTML=`<a href="tel:+910000000000">Call</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><a class="go" href="order.html">Send prescription</a>`;document.body.append(bar);
  const m=$(".menu");m.onclick=()=>{const o=m.getAttribute("aria-expanded")!=="true";m.setAttribute("aria-expanded",o);$("#nav").classList.toggle("open",o);};
  seed();
})();
