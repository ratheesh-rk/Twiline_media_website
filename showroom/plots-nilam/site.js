const PROJECT="Marutham Meadows, Sulur";
Kit.init({id:"plots-nilam",name:"Marutham Layouts",statuses:["New","Confirmed","Closed","Cancelled"]});
const $=s=>document.querySelector(s);
const STATES=["Available","Held","Sold"];
/* Plot statuses live in their own kit store, so they do not mix with customer requests. */
function mapStore(fn){ Kit.init({id:"plots-nilam-map"}); try{return fn();}finally{Kit.init({id:"plots-nilam"});} }
const overrides=()=>mapStore(()=>Kit.list("plot"));
const statusOf=(n,list=overrides())=>{ const r=list.find(x=>x.data.Plot===String(n)); return r&&STATES.includes(r.status)?r.status:PLOTS[n-1].start; };
function setStatus(n,status){ mapStore(()=>{ const r=Kit.list("plot").find(x=>x.data.Plot===String(n)); r?Kit.update(r.ref,{status}):Kit.save("plot",{Plot:String(n)},status); }); }
const NAV=[["plots.html","Plot layout"],["location.html","Amenities and location"],["visit.html","Visit or hold"]];
function seed(){
  Kit.seed([
    {kind:"site visit",data:{Name:"Karthik (sample)",Phone:"00000 00000",Date:Kit.isoDay(2),Time:"10:00 am",Plot:"12"},status:"Confirmed"},
    {kind:"site visit",data:{Name:"Meena (sample)",Phone:"00000 00000",Date:Kit.isoDay(3),Time:"4:00 pm",Plot:"24"},status:"New"},
    {kind:"hold request",data:{Name:"Suresh (sample)",Phone:"00000 00000",Plot:"15"},status:"New"},
    {kind:"hold request",data:{Name:"Divya (sample)",Phone:"00000 00000",Plot:"4"},status:"Confirmed"}
  ]);
}
(function chrome(){
  const here=location.pathname.split("/").pop()||"index.html";
  $("#head").innerHTML=`<a class="skip" href="#main">Skip to content</a><a class="brand" href="index.html">Marutham Layouts</a><button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${NAV.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':""}>${t}</a>`).join("")}</nav>`;
  $("#foot").innerHTML=`<p><b>Marutham Layouts</b>, Sulur, Coimbatore. Call 00000 00000, hello@marutham.example.</p><p>${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}<a href="owner.html">Owner view</a></p><p>Demo site: the developer, layout, approvals, plots and prices are made up. Photos are representative stock photos, not this project or its staff or buyers.</p>`;
  const bar=document.createElement("div");bar.className="bar";bar.innerHTML=`<a href="tel:+910000000000">Call</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><a class="go" href="visit.html">Book a visit</a>`;document.body.append(bar);
  const m=$(".menu");m.onclick=()=>{const o=m.getAttribute("aria-expanded")!=="true";m.setAttribute("aria-expanded",o);$("#nav").classList.toggle("open",o);};
  seed();
})();
