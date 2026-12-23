const sf=$("#sf"), out=$("#out"), STEPS=["Received","Checking","Ready","Delivered"];
const MEAN={Received:"We have your request. The pharmacist has not opened it yet.",Checking:"The pharmacist is checking the prescription and stock.",Ready:"Packed. Collect it at the counter, or it goes out on the next delivery round.",Delivered:"Handed over.",Rejected:"We could not fill this request. Please call the shop."};
sf.onsubmit=e=>{
  e.preventDefault(); const r=findOrder(Kit.list("order"),$("#ref").value,$("#ph").value);
  if(!r){out.innerHTML='<p class="err">No order matches that reference and phone number.</p>';return;}
  const at=STEPS.indexOf(r.status);
  out.innerHTML=`<div class="box"><h2>${Kit.esc(r.ref)}: ${Kit.esc(r.status)}</h2>${r.status==="Rejected"?'<ol class="track"><li class="bad">Rejected</li></ol>':`<ol class="track">${STEPS.map((s,i)=>`<li class="${i<=at?"done":""}">${s}</li>`).join("")}</ol>`}<p>${MEAN[r.status]||""}</p></div>`;
};
