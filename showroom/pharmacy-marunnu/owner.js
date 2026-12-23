/* The kit draws the table; this adds the prescription thumbnail to each order that has one. */
const root=$("#owner");
const thumbKey=ref=>{ const r=Kit.list().find(x=>x.ref===ref); return r?`thanal_rx_${r.ref}_${r.at}`:null; };
root.addEventListener("click",e=>{ const d=e.target.closest("[data-del]"); if(d){ const k=thumbKey(d.dataset.del); if(k) localStorage.removeItem(k); } },true);
function decorate(){
  root.querySelectorAll("tbody select[data-ref]").forEach(sel=>{
    const cell=sel.closest("tr").cells[1]; if(cell.querySelector(".rx-thumb,.rx-none")) return;
    const k=thumbKey(sel.dataset.ref), data=k&&localStorage.getItem(k);
    if(!data||!data.startsWith("data:image/jpeg;base64,")) return;
    const b=document.createElement("button"); b.type="button"; b.className="rx-thumb"; b.style.padding="0"; b.setAttribute("aria-label",`Open prescription ${sel.dataset.ref}`);
    const img=document.createElement("img"); img.src=data; img.alt="Prescription thumbnail"; img.style.cssText="width:100%;height:100%;object-fit:cover"; b.append(img);
    b.onclick=()=>{ const dl=$("#big"); dl.querySelector("img").src=data; dl.showModal(); };
    cell.append(b);
  });
}
new MutationObserver(decorate).observe(root,{childList:true,subtree:true});
Kit.owner(root,{title:"Thanal Medicals: orders and reminders"});
decorate();
