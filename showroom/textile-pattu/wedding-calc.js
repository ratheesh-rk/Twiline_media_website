/* Family shopping sheet: rows of [who, what, default count, default spend per piece, choices] */
const FAMILY=[
  ["Bride","Muhurtham saree",1,20000,[12000,20000,30000,45000]],
  ["Bride","Reception saree",1,15000,[8000,15000,22000,30000]],
  ["Bride's mother","Silk saree",1,9000,[5000,9000,14000,20000]],
  ["Groom's mother","Silk saree",1,9000,[5000,9000,14000,20000]],
  ["Sisters","Silk or organza saree",2,6500,[4000,6500,10000,15000]],
  ["Aunts and cousins","Gift saree",6,3000,[1500,3000,5000,8000]],
  ["Grandmothers","Light silk saree",2,4500,[3000,4500,7000,10000]],
  ["Groom","Silk mundu and shirt",1,6000,[3500,6000,9000,14000]],
  ["Fathers","Mundu and shirt",2,2500,[1500,2500,4000,6000]]
];
function totals(rows,budget){
  let pieces=0,sum=0;
  rows.forEach(r=>{ const n=Math.max(0,Math.min(99,Math.floor(+r.count)||0)); pieces+=n; sum+=n*(+r.rate||0); });
  return {pieces,sum,left: budget>0?budget-sum:null};
}
if(typeof module!=="undefined") module.exports={FAMILY,totals};
