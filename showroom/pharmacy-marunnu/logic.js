/* Pure helpers, also run by node in checks. */
const digits=s=>String(s||"").replace(/\D/g,"");
const validPhone=s=>digits(s).length>=10;
function findOrder(records,ref,phone){
  const r=String(ref||"").trim().toUpperCase();
  return records.find(x=>x.kind==="order"&&x.ref===r&&digits(x.data.Phone).slice(-10)===digits(phone).slice(-10))||null;
}
function fitSize(w,h,max){ const k=Math.min(1,max/Math.max(w,h)); return [Math.round(w*k),Math.round(h*k)]; }
function addDays(iso,n){ const [y,m,d]=iso.split("-").map(Number), t=new Date(y,m-1,d+n), p=v=>String(v).padStart(2,"0"); return `${t.getFullYear()}-${p(t.getMonth()+1)}-${p(t.getDate())}`; }
if(typeof module!=="undefined") module.exports={digits,validPhone,findOrder,fitSize,addDays};
