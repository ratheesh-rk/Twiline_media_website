const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./kitchen.config-Dh0zDJQb.js","./kitchen-DJTdaTIe.js","./three.module-DbqukpvR.js","./RoundedBoxGeometry-5X5uZNds.js","./ring.config-CKm5IicP.js","./ring-o43hkNNf.js","./gems-CsurhjtW.js"])))=>i.map(i=>d[i]);
import"./index-Ba25hrMy.js";import{_ as c,S as n,m as r,c as l}from"./pricing-CqYcVF6x.js";import v from"./sofa.config-C7329X8w.js";import m from"./wardrobe.config-D4AbBeOh.js";import u from"./windows.config-BfZyuavL.js";const p=a=>{const s=new n(a);return r(a.currency,l(a,s.values,s.meta).total)},d="../",e=a=>`photos/${a}.webp`,i='<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',f=[["Jewellery & watches","Stones, metals, engraving and watch dials.","jewellery","Live","ring"],["Solar & home systems","Size from the bill, panels on your roof, savings.","solar","Live","solar"],["Real estate","Unit type, floor and finishes on a cut-away plan.","estate","Live","estate"],["Fashion & sneakers","Colour every panel and add your name.","sneakers","Live","sneaker"],["Electronics","Spec tiers, colour and an adjustable laptop lid.","electronics","Live","laptop"],["Personalised gifts","Mugs and bottles with a name, message and icon.","gifts","Live","gifts"],["B2B machines","A running conveyor, specified for a quote.","machines","Live","conveyor"],["Bicycles","Gearing, handlebars, brakes and accessories.","bicycle","Live","bicycle"]],w=[["Add to cart","Hand the finished design to your shop."],["Request a quote","A form with the full spec attached."],["Book with a deposit","Hold the order with a refundable payment."],["Send on WhatsApp","The design and the link, in one message."],["Share a link","Anyone can open exactly what was built."],["Download a PDF","A printable sheet with the image and the spec."],["Your own system","A webhook to your CRM or order system."]];document.getElementById("app").innerHTML=`
<header class="nav" id="nav">
  <a class="mark" href="${d}" aria-label="Twiline Showroom">Twiline Showroom<i>.</i></a>
  <nav aria-label="Primary"><a href="#configurators">Configurators</a><a href="#live">Try it live</a><a href="#process">Process</a><a href="#industries">Industries</a><a href="${d}">Websites</a><a href="https://www.twilinemedia.com/">Twiline Media</a></nav>
  <a class="nav-cta" href="#contact">Talk to us</a>
</header>

<main>
<section class="hero" id="top">
  <img class="hero-img" src="${e("hero")}" alt="A warm living room with a sofa, floor lamp and armchair" fetchpriority="high">
  <div class="hero-shade"></div>
  <div class="hero-in">
    <h1>Configure it.<br>See it. <span class="u">Order it.<svg viewBox="0 0 420 26" preserveAspectRatio="none" aria-hidden="true"><path d="M3 17c34-10 74-13 118-9 50 5 98 14 150 8 40-5 80-12 146-5" /></svg></span></h1>
    <div class="hero-row">
      <p>Configurators for products people want to get exactly right. Let them build it in 3D, watch the price follow, and send you the result.</p>
      <div class="hero-btns"><a class="btn solid" href="configure.html?p=sofa">Try the sofa ${i}</a><a class="btn ghost" href="configure.html?p=wardrobe">Try the wardrobe</a></div>
    </div>
  </div>
</section>

<section class="wrap idea" id="idea">
  <div class="lab rv"><span>01</span>The idea</div>
  <div class="idea-tx rv">
    <p>Nobody can picture a sofa from a spec sheet. So we let people <mark>build it</mark>, <mark>turn it around</mark> and see what it costs, before anyone has to pick up the phone.</p>
    <dl class="facts"><div><dt>14</dt><dd>configurators live</dd></div><div><dt>8</dt><dd>industries covered</dd></div><div><dt>1</dt><dd>engine behind all of them</dd></div></dl>
  </div>
</section>

<section class="wrap block" id="configurators">
  <div class="sec-h rv"><div class="lab"><span>02</span>Live configurators</div><h2>Pick one and start building.</h2></div>
  <div class="cards">
    <a class="pc big rv" href="configure.html?p=sofa">
      <img class="pc-img" src="${e("sofa-dusk")}" alt="Sectional sofa in a double-height living room at dusk" loading="lazy">
      <div class="pc-3d"><img src="renders/sofa-card.webp" alt="" loading="lazy"><span>Your design, in 3D</span></div>
      <div class="pc-tx"><span class="pc-tag">Modular furniture</span><h3>Modular Sofa</h3><p>Seats, chaise, arms, fabric and legs. Eight fabrics, and every change shows instantly.</p>
        <div class="pc-f"><span><small>Configured from</small>${p(v)}</span><span class="go">Configure ${i}</span></div></div>
    </a>
    <a class="pc rv" href="configure.html?p=wardrobe" style="--d:.1s">
      <img class="pc-img" src="${e("wardrobe-room")}" alt="Sliding-door wardrobe with a mirror and dressing table" loading="lazy" style="object-position:30% 50%">
      <div class="pc-3d"><img src="renders/wardrobe-sliding.webp" alt="" loading="lazy"><span>Your design, in 3D</span></div>
      <div class="pc-tx"><span class="pc-tag">Made-to-measure</span><h3>Wardrobe</h3><p>Set the exact width and height, choose the doors, and fit out the inside.</p>
        <div class="pc-f"><span><small>Configured from</small>${p(m)}</span><span class="go">Configure ${i}</span></div></div>
    </a>
    <a class="pc rv" href="configure.html?p=windows" style="--d:.2s">
      <img class="pc-img" src="${e("windows")}" alt="A long hallway with timber-framed windows and afternoon sun" loading="lazy">
      <div class="pc-3d"><img src="renders/windows-card.webp" alt="" loading="lazy"><span>Your design, in 3D</span></div>
      <div class="pc-tx"><span class="pc-tag">Made-to-measure</span><h3>Windows, Doors &amp; Blinds</h3><p>Casement, sliding, French and entrance doors, with glass, handles and blinds.</p>
        <div class="pc-f"><span><small>Configured from</small>${p(u)}</span><span class="go">Configure ${i}</span></div></div>
    </a>
  </div>
  <div class="cards two">
    <a class="pc wide rv" href="configure.html?p=kitchen">
      <img class="pc-img" src="${e("kitchen")}" alt="A bright kitchen with white wall units, a grey splashback and a marble island" loading="lazy" style="object-position:40% 50%">
      <div class="pc-3d"><img src="renders/kitchen-card.webp" alt="" loading="lazy"><span>Your design, in 3D</span></div>
      <div class="pc-tx"><span class="pc-tag">Modular furniture</span><h3>Modular Kitchen</h3><p>Straight, L, U or galley, planned to your walls. Units, worktop, appliances and island, priced as you go.</p>
        <div class="pc-f"><span><small>Configured from</small><b data-from="kitchen">&nbsp;</b></span><span class="go">Configure ${i}</span></div></div>
    </a>
    <a class="pc wide rv" href="configure.html?p=panels" style="--d:.1s">
      <img class="pc-img" src="${e("hero")}" alt="A warm living room with a lamp, framed prints and a sofa" loading="lazy" style="object-position:50% 20%">
      <div class="pc-3d"><img src="renders/panels-card.webp" alt="" loading="lazy"><span>On a real room photo</span></div>
      <div class="pc-tx"><span class="pc-tag">From photos, no 3D model</span><h3>PVC Wall Panels</h3><p>Designs, colours and sizes on a room photo, or on the customer's own wall, with quantity and price worked out.</p>
        <div class="pc-f"><span><small>Configured from</small><b data-from="panels">&nbsp;</b></span><span class="go">Configure ${i}</span></div></div>
    </a>
  </div>
  <div class="cards two">
    <a class="pc wide rv" href="configure.html?p=ring">
      <img class="pc-img" src="${e("ring")}" alt="A rose gold ring with a pink gemstone surrounded by small diamonds" loading="lazy" style="object-position:50% 40%">
      <div class="pc-3d"><img src="renders/ring-card.webp" alt="" loading="lazy"><span>Your design, in 3D</span></div>
      <div class="pc-tx"><span class="pc-tag">Jewellery</span><h3>Design Your Ring</h3><p>Stone, cut, carat, setting and metal, with the price following every choice. Engrave the inside.</p>
        <div class="pc-f"><span><small>Configured from</small><b data-from="ring">&nbsp;</b></span><span class="go">Configure ${i}</span></div></div>
    </a>
    <a class="pc wide rv" href="configure.html?p=watch" style="--d:.1s">
      <img class="pc-img" src="${e("watch")}" alt="A gold chronograph watch on a grey stone, with smoke" loading="lazy" style="object-position:50% 35%">
      <div class="pc-3d"><img src="renders/watch-card.webp" alt="" loading="lazy"><span>Your design, in 3D</span></div>
      <div class="pc-tx"><span class="pc-tag">Watches</span><h3>Build Your Watch</h3><p>Case, bezel, dial, hands and strap. The hands on the dial show the real time.</p>
        <div class="pc-f"><span><small>Configured from</small><b data-from="watch">&nbsp;</b></span><span class="go">Configure ${i}</span></div></div>
    </a>
  </div>
</section>

<section class="live" id="live">
  <div class="wrap live-in">
    <div class="live-tx rv">
      <div class="lab"><span>03</span>Try it here</div>
      <h2>No sign-up.<br>Change everything.</h2>
      <p>This is the real configurator, running inside the page. Rotate the product, switch the fabric, and watch the price move.</p>
      <div class="switch" role="tablist" aria-label="Choose a configurator"><button class="on" data-p="sofa" role="tab">Sofa</button><button data-p="wardrobe" role="tab">Wardrobe</button><button data-p="windows" role="tab">Windows</button><button data-p="kitchen" role="tab">Kitchen</button><button data-p="panels" role="tab">Wall panels</button><button data-p="ring" role="tab">Ring</button><button data-p="watch" role="tab">Watch</button></div>
      <a class="full" id="liveFull" href="configure.html?p=sofa">Open full screen ${i}</a>
    </div>
    <div class="frame rv" style="--d:.1s;background-image:url(renders/sofa-card.webp)"><iframe id="liveFrame" title="Live configurator" loading="lazy" data-src="configure.html?p=sofa&embed=1"></iframe></div>
  </div>
</section>

<section class="wrap block split" id="process">
  <figure class="split-img rv"><img src="${e("designer")}" alt="A designer drawing on a pen tablet beside printed layouts" loading="lazy"><figcaption>Drawings, swatches and measurements become options in a single config file.</figcaption></figure>
  <div class="split-tx">
    <div class="sec-h rv"><div class="lab"><span>04</span>How it works</div><h2>From a sketch to an order, in three steps.</h2></div>
    <ol class="steps">
      <li class="rv"><b>1</b><div><h3>Choose</h3><p>Pick a layout, a size and a finish. The 3D view follows every choice.</p></div></li>
      <li class="rv"><b>2</b><div><h3>See</h3><p>Turn the product around, check the dimensions, share a link or save an image.</p></div></li>
      <li class="rv"><b>3</b><div><h3>Order</h3><p>Finish with the action that suits the product: cart, quote, booking, or a message to your team.</p></div></li>
    </ol>
  </div>
</section>

<section class="wrap block rules">
  <div class="rules-tx">
    <div class="sec-h rv"><div class="lab"><span>05</span>Built-in rules</div><h2>Every design stays buildable.</h2></div>
    <p class="lead rv">The engine knows what can and can't go together. It switches off the options that won't work and says why, so customers never order something you can't make.</p>
    <ul class="ex rv"><li>Choose sliding doors and the handles change to recessed pulls on their own.</li><li>Hinged doors stop at 260&nbsp;cm wide, with a note suggesting sliding.</li><li>A sofa with a chaise holds up to four seats.</li></ul>
    <a class="link rv" href="configure.html?p=wardrobe">Try it on the wardrobe ${i}</a>
  </div>
  <div class="rules-img"><img class="a rv" src="${e("craft")}" alt="A carpenter's hands working a piece of wood" loading="lazy"><img class="b rv" src="${e("workshop")}" alt="A maker sanding a wooden plank in a workshop" loading="lazy" style="--d:.12s"></div>
</section>

<section class="ending" id="ending">
  <div class="wrap">
    <div class="sec-h rv"><div class="lab"><span>06</span>The last step</div><h2>You decide how an order ends.</h2></div>
    <ul class="end-list">${w.map((a,s)=>`<li class="rv" style="--d:${s*.04}s"><span class="n">${String(s+1).padStart(2,"0")}</span><b>${a[0]}</b><em>${a[1]}</em>${i}</li>`).join("")}</ul>
  </div>
</section>

<section class="wrap block" id="industries">
  <div class="sec-h rv"><div class="lab"><span>07</span>Industries</div><h2>The same engine, eight more industries.</h2></div>
  <div class="ind">${f.map((a,s)=>`<article class="rv" style="--d:${s%3*.08}s"><a class="ind-a" href="configure.html?p=${a[4]}"><div class="ind-ph"><img src="${e(a[2])}" alt="" loading="lazy">${a[3]?`<span class="st">${a[3]}</span>`:""}</div><div class="ind-tx"><span class="no">${String(s+1).padStart(2,"0")}</span><div><h3>${a[0]}</h3><p>${a[1]}</p></div></div></a></article>`).join("")}</div>
</section>

<section class="cta" id="contact">
  <img src="${e("cta")}" alt="" loading="lazy">
  <div class="cta-shade"></div>
  <div class="wrap cta-in">
    <h2 class="rv">Have a product that's hard to explain in a catalogue?</h2>
    <div class="rv" style="--d:.1s"><a class="btn solid" href="https://www.twilinemedia.com/contact">Start a conversation ${i}</a><a class="btn ghost" href="configure.html?p=sofa">Or try the sofa first</a></div>
  </div>
</section>
</main>

<footer class="foot">
  <div class="wrap foot-in">
    <a class="mark big" href="${d}">Twiline Showroom<i>.</i></a>
    <div class="cols">
      <div><h4>Configurators</h4><a href="configure.html?p=sofa">Modular sofa</a><a href="configure.html?p=wardrobe">Wardrobe</a></div>
      <div><h4>Websites</h4><a href="${d}">Twiline Showroom</a><a href="https://www.twilinemedia.com/">Twiline Media</a></div>
      <div><h4>Studio</h4><a href="#process">Process</a><a href="#industries">Industries</a><a href="#contact">Contact</a></div>
    </div>
  </div>
  <div class="wrap foot-s"><span>Product models are demonstrations drawn in code. Photography is placeholder, from Unsplash.</span><span>© 2026 Twiline Media</span></div>
</footer>`;const b=matchMedia("(prefers-reduced-motion: reduce)").matches,y=document.getElementById("nav"),k=document.querySelector(".hero-img"),h=()=>{const a=scrollY;y.classList.toggle("solid",a>innerHeight*.6),!b&&a<innerHeight*1.2&&(k.style.transform=`translate3d(0,${a*.18}px,0) scale(1.06)`)};h();addEventListener("scroll",()=>requestAnimationFrame(h),{passive:!0});const g=new IntersectionObserver(a=>a.forEach(s=>{s.isIntersecting&&(s.target.classList.add("in"),g.unobserve(s.target))}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});document.querySelectorAll(".rv").forEach(a=>g.observe(a));const o=document.getElementById("liveFrame"),$=document.getElementById("liveFull");new IntersectionObserver((a,s)=>{a[0].isIntersecting&&(o.src=o.dataset.src,s.disconnect())},{rootMargin:"400px"}).observe(o);document.querySelectorAll(".switch button").forEach(a=>a.onclick=()=>{document.querySelectorAll(".switch button").forEach(s=>s.classList.toggle("on",s===a)),o.src=`configure.html?p=${a.dataset.p}&embed=1`,o.dataset.src=o.src,$.href=`configure.html?p=${a.dataset.p}`});location.hash&&requestAnimationFrame(()=>{var a;return(a=document.querySelector(location.hash))==null?void 0:a.scrollIntoView()});c(()=>import("./kitchen.config-Dh0zDJQb.js"),__vite__mapDeps([0,1,2,3]),import.meta.url).then(a=>{const s=a.default,t=new n(s);document.querySelector('[data-from="kitchen"]').textContent=r(s.currency,l(s,t.values,t.meta).total)});c(()=>import("./ring.config-CKm5IicP.js"),__vite__mapDeps([4,5,2,6]),import.meta.url).then(a=>{const s=a.default,t=new n(s);document.querySelector('[data-from="ring"]').textContent=r(s.currency,l(s,t.values,t.meta).total)});c(()=>import("./watch.config-BSXmhulP.js"),[],import.meta.url).then(a=>{const s=a.default,t=new n(s);document.querySelector('[data-from="watch"]').textContent=r(s.currency,l(s,t.values,t.meta).total)});c(()=>import("./panels.config-CCnPk3Z-.js"),[],import.meta.url).then(a=>{const s=a.default,t=new n(s);document.querySelector('[data-from="panels"]').textContent=r(s.currency,l(s,t.values,t.meta).total)});
