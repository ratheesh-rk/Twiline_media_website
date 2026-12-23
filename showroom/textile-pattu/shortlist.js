function draw(){
  const list=Short.get().map(id=>SAREES.find(s=>s.id===id));
  $("#list").innerHTML=list.length?list.map(card).join(""):'<p>Nothing shortlisted yet. <a href="collections.html">Pick some sarees</a> and they will wait here.</p>';
  $("#actions").hidden=!list.length;
  $("#sum").textContent=list.length?`${list.length} saree${list.length>1?"s":""}, ${Kit.inr(list.reduce((a,s)=>a+s.price,0))} at sample prices. Press "Shortlisted" to remove one.`:"";
  $("#wa").href=Kit.waUrl("Hello Noolu Silks, I shortlisted:\n"+list.map(s=>`${s.name} (${Kit.inr(s.price)})`).join("\n"));
}
document.addEventListener("shortchange",draw); draw();
