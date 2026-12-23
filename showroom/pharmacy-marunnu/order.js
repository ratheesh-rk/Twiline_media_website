const of=$("#of"), file=$("#rx"), prev=$("#prev"), err=$("#err");
let rx=null;
const add=ITEMS.find(i=>i.id===new URLSearchParams(location.search).get("add"));
if(add) of.elements.Medicines.value=`${add.name} (${add.pack}) x 1`;
const clearRx=()=>{rx=null;file.value="";prev.innerHTML="";};
file.onchange=()=>{
  const f=file.files[0]; if(!f){clearRx();return;}
  rx=null; err.textContent="";
  if(!f.type.startsWith("image/")){clearRx();err.textContent="Choose a photo (JPG or PNG) of the prescription.";return;}
  const url=URL.createObjectURL(f), im=new Image();
  im.onload=()=>{
    const [w,h]=fitSize(im.naturalWidth,im.naturalHeight,900), c=document.createElement("canvas"); c.width=w;c.height=h;
    const g=c.getContext("2d"); g.fillStyle="#fff"; g.fillRect(0,0,w,h); g.drawImage(im,0,0,w,h);
    rx=c.toDataURL("image/jpeg",.7); URL.revokeObjectURL(url);
    prev.innerHTML=`<img src="${rx}" alt="Preview of your prescription photo"><div><p>Check that the doctor's name, date and writing can be read.</p><button type="button" class="btn ghost" id="rm">Remove photo</button></div>`;
    $("#rm").onclick=clearRx;
  };
  im.onerror=()=>{URL.revokeObjectURL(url);clearRx();err.textContent="That file could not be opened as a photo. Try another.";};
  im.src=url;
};
function area(){ const home=of.elements.Collect.value==="Home delivery"; $("#delivery").hidden=!home; }
of.addEventListener("change",area); area();
of.addEventListener("reset",()=>setTimeout(()=>{clearRx();area();}));
of.onsubmit=e=>{
  e.preventDefault(); const d=Object.fromEntries(new FormData(of)); delete d.rx;
  const home=d.Collect==="Home delivery";
  const bad=!rx&&!d.Medicines.trim()?"Add a prescription photo or write what you need.":!d.Name.trim()?"Enter your name.":!validPhone(d.Phone)?"Enter a 10 digit phone number.":home&&(!d.Area||!d.Address.trim())?"Choose your area and write the house address.":!$("#ok").checked?"Tick the box to confirm.":"";
  err.textContent=bad; if(bad) return;
  if(!home){delete d.Area;delete d.Address;}
  const rec=Kit.save("order",{...d,Prescription:rx?"Photo attached":"Not attached"});
  let note="Note this reference to check the status. The pharmacist confirms price and stock by phone before packing."+(rx?" The photo stays in this browser; in WhatsApp, attach it yourself.":"");
  if(rx){ try{localStorage.setItem(`thanal_rx_${rec.ref}_${rec.at}`,rx);}catch{ note="Saved without the photo: this browser has no space left for it. Please send the photo on WhatsApp. The pharmacist confirms price and stock first."; Kit.update(rec.ref,{data:{...rec.data,Prescription:"Send on WhatsApp"}}); } }
  Kit.confirm(of,rec,{title:"Order received",text:note,again:"Send another"});
};
