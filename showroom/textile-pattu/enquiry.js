const sid=SAREES.find(s=>s.id===new URLSearchParams(location.search).get("saree"));
if(sid) $("#msg").value=`I would like to know about the ${sid.name}.`;
Kit.form($("#ef"),{kind:"enquiry",title:"Enquiry sent",text:"We reply by phone or WhatsApp in shop hours."});
