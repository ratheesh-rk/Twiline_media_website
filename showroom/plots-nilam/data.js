/* 42 plots: 7 rows of 6, with a central road and side roads. Sizes and prices are sample figures. */
const RATE=1650, COL_FT=[40,30,40,40,30,40], ROW_FT=[40,40,50,40,40,50,60];
const SOLD=[1,2,3,7,8,14,16,21,27,30], HELD=[4,11,19,25,33];
const PLOTS=[];
ROW_FT.forEach((depth,r)=>COL_FT.forEach((width,c)=>{
  const n=r*6+c+1, size=width*depth, corner=[0,2,3,5].includes(c);
  const facing=c===0||c===3?"West":c===2||c===5?"East":(r%2===0?"North":"South");
  const price=Math.round(size*RATE*(1+(corner?0.05:0)+(facing==="East"?0.03:0))/1000)*1000;
  PLOTS.push({n,row:r,col:c,width,depth,size,corner,facing,price,start:SOLD.includes(n)?"Sold":HELD.includes(n)?"Held":"Available"});
}));
function matches(p,f,status){ return (!f.size||p.size>=+f.size)&&(!f.facing||p.facing===f.facing)&&(!f.max||p.price<=+f.max)&&(!f.open||status==="Available"); }
if(typeof module!=="undefined") module.exports={PLOTS,matches};
