$("#picks").innerHTML = ["rosegold-tissue","sage-silver","lime-rani","midnight-gold"].map(id=>card(SAREES.find(s=>s.id===id))).join("");
$("#weaves").innerHTML = [...new Set(SAREES.map(s=>s.fabric))].map(f=>`<li><a href="collections.html?fabric=${encodeURIComponent(f)}">${f}<small>${SAREES.filter(s=>s.fabric===f).length} shown</small></a></li>`).join("");
