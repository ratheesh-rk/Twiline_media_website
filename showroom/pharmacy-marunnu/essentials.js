function draw(){
  const t=$("#q").value.trim().toLowerCase(), l=ITEMS.filter(i=>i.name.toLowerCase().includes(t));
  $("#rows").innerHTML=l.map(i=>`<tr><td><a href="item.html?id=${i.id}">${i.name}</a></td><td>${i.pack}</td><td>${Kit.inr(i.price)}</td></tr>`).join("")||'<tr><td colspan="3">Not listed. Call the shop and ask.</td></tr>';
  $("#n").textContent=`${l.length} item${l.length===1?"":"s"}`;
}
$("#q").oninput=draw; draw();
