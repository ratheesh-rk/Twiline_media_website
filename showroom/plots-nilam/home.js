const ov=overrides(), free=PLOTS.filter(p=>statusOf(p.n,ov)==="Available");
$("#open").textContent=free.length; $("#from").textContent=free.length?Kit.inr(Math.min(...free.map(p=>p.price))):"Sold out";
