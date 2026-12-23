Kit.init({id:"textile-pattu",name:"Noolu Silks",statuses:["New","Called","Visit fixed","Closed","Cancelled"]});
const $ = s => document.querySelector(s);
const NAV = [["collections.html","Sarees"],["wedding.html","Wedding package"],["video.html","Video shopping"],["shortlist.html","Shortlist"],["enquiry.html","Visit and enquire"]];
const Short = {
  get(){ try{ const v = JSON.parse(localStorage.getItem("noolu_short")); return Array.isArray(v)?v.filter(id=>SAREES.some(s=>s.id===id)):[]; }catch{ return Short.mem||[]; } },
  has: id => Short.get().includes(id),
  toggle(id){ const l = Short.get(), n = l.includes(id)?l.filter(x=>x!==id):[...l,id]; try{localStorage.setItem("noolu_short",JSON.stringify(n))}catch{Short.mem=n} count(); return n.includes(id); }
};
function count(){ document.querySelectorAll("[data-count]").forEach(e=>e.textContent=Short.get().length); }
function seed(){
  Kit.seed([
    {kind:"video call",data:{Name:"Sreelatha (sample)",Phone:"00000 00000",Date:Kit.isoDay(1),Time:"11:00 am",Language:"Malayalam",Sarees:"Sindoor red soft silk"},status:"Called"},
    {kind:"video call",data:{Name:"Anitha (sample)",Phone:"00000 00000",Date:Kit.isoDay(2),Time:"4:00 pm",Language:"Tamil",Sarees:"Plum brocade silk"},status:"New"},
    {kind:"wedding package",data:{Name:"Ramesh family (sample)",Phone:"00000 00000","Wedding date":Kit.isoDay(45),Pieces:"11","Estimate":"₹ 1,18,000","Budget":"₹ 1,50,000"},status:"Visit fixed"},
    {kind:"enquiry",data:{Name:"Joseph (sample)",Phone:"00000 00000",About:"Blouse stitching",Message:"How many days before the wedding should we come?"},status:"New"}
  ]);
}
const card = s => `<article class="card"><a href="saree.html?id=${s.id}" class="ph"><img src="images/${s.photos[0]}.jpg" alt="${Kit.esc(s.name)}" loading="lazy"></a><button type="button" class="keep" data-keep="${s.id}" aria-pressed="${Short.has(s.id)}">${Short.has(s.id)?"Shortlisted":"Shortlist"}</button><h3><a href="saree.html?id=${s.id}">${Kit.esc(s.name)}</a></h3><p>${s.fabric} <span>${Kit.inr(s.price)}</span></p></article>`;
document.addEventListener("click",e=>{ const b=e.target.closest("[data-keep]"); if(!b)return; const on=Short.toggle(b.dataset.keep); b.textContent=on?"Shortlisted":"Shortlist"; b.setAttribute("aria-pressed",on); document.dispatchEvent(new Event("shortchange")); });
(function chrome(){
  const here = location.pathname.split("/").pop()||"index.html";
  const links = NAV.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':""}>${t}${h==="shortlist.html"?' (<b data-count>0</b>)':""}</a>`).join("");
  $("#head").innerHTML = `<a class="skip" href="#main">Skip to content</a><div class="mast"><span class="where">Round South, Thrissur</span><a class="mark" href="index.html">Noolu <em>Silks</em></a><a class="tel" href="tel:+910000000000">00000 00000</a><button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button></div><nav id="nav" aria-label="Main">${links}</nav>`;
  $("#foot").innerHTML = `<div class="cols"><div><p class="mark">Noolu <em>Silks</em></p><p>Silk and wedding textiles. Round South, Thrissur.<br>Open 10 am to 8 pm, all days.</p></div><div><p><a href="tel:+910000000000">Call 00000 00000</a><br><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><br><a href="mailto:hello@noolusilks.example">hello@noolusilks.example</a></p></div><div>${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("<br>")}<br><a href="owner.html">Owner view</a></div></div><p class="demo">Demo site: Noolu Silks is a made-up business. Photos are representative stock photos; the people in them are not its staff or customers, and prices are samples.</p>`;
  const bar = document.createElement("div"); bar.className="bar"; bar.innerHTML=`<a href="tel:+910000000000">Call</a><a href="https://wa.me/910000000000" target="_blank" rel="noopener">WhatsApp</a><a class="go" href="video.html">Book video call</a>`; document.body.append(bar);
  const m=$(".menu"); m.onclick=()=>{ const o=m.getAttribute("aria-expanded")!=="true"; m.setAttribute("aria-expanded",o); $("#nav").classList.toggle("open",o); };
  count(); seed();
})();
