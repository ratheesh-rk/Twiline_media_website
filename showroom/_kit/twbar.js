/* Twiline Media site header, shown on every Showroom page. */
(() => {
  if (window.top !== window) return;
  const H = 64;
  const css = `
html{padding-top:${H}px!important;scroll-padding-top:${H + 80}px}
.twb,.twb *{box-sizing:border-box;margin:0;padding:0}
.twb{position:fixed;top:0;left:0;right:0;height:${H}px;z-index:2147483001;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 clamp(16px,4vw,48px);background:rgba(248,247,244,.94);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid rgba(37,35,33,.12);font-family:"Host Grotesk",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#252321}
.twb a{color:inherit;text-decoration:none}
.twb-logo{display:flex;align-items:center;gap:10px;font-size:18px;letter-spacing:-.01em;white-space:nowrap}
.twb-logo svg{height:19px;width:auto;flex-shrink:0}
.twb-logo i{font-style:italic;color:rgba(37,35,33,.55)}
.twb ul{display:flex;gap:2px;list-style:none;padding:4px;border-radius:100px;background:rgba(255,255,255,.7);border:1px solid rgba(37,35,33,.12)}
.twb ul a{display:block;font-size:13px;font-weight:500;padding:9px 17px;border-radius:100px;transition:background .3s ease,color .3s ease}
.twb ul a:hover{background:rgba(37,35,33,.07)}
.twb ul a[aria-current="true"]{background:#252321;color:#eeece7}
.twb-cta{background:#FFD700;color:#252321;font-size:14px;font-weight:600;padding:11px 22px;border-radius:100px;white-space:nowrap;transition:background .3s ease}
.twb-cta:hover{background:#FFB200}
.twb-burger{display:none;width:44px;height:44px;border:0;background:transparent;cursor:pointer;color:#252321}
.twb-burger span{display:block;width:20px;height:2px;background:currentColor;margin:5px auto;transition:transform .4s cubic-bezier(.22,1,.36,1),opacity .3s}
.twb.open .twb-burger span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.twb.open .twb-burger span:nth-child(2){opacity:0}
.twb.open .twb-burger span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.twb a:focus-visible,.twb button:focus-visible{outline:2px solid #252321;outline-offset:2px}
@media(max-width:860px){
  .twb-cta{display:none}
  .twb-burger{display:block}
  .twb ul{position:absolute;top:${H}px;left:0;right:0;flex-direction:column;gap:0;padding:12px 16px 20px;border-radius:0;border:0;border-bottom:1px solid rgba(37,35,33,.12);background:rgba(248,247,244,.98);display:none}
  .twb.open ul{display:flex}
  .twb ul a{font-size:18px;padding:14px 12px}
}
@media print{.twb{display:none}html{padding-top:0!important}}
@media(prefers-reduced-motion:reduce){.twb *{transition:none!important}}
`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);

  const bar = document.createElement("header");
  bar.className = "twb";
  bar.innerHTML = `
<a class="twb-logo" href="/" aria-label="Twiline Media home"><svg viewBox="0 0 630 291" aria-hidden="true"><path fill="currentColor" d="M0 0H134V90L217 0H332V90L416 0H630V291H531V98H432V291H333V98H233V291H134V98H0Z"/></svg><span>Twiline <i>Media</i></span></a>
<nav aria-label="Main"><ul>
<li><a href="/work">Work</a></li>
<li><a href="/showroom/" aria-current="true">Showroom</a></li>
<li><a href="/#services">Services</a></li>
<li><a href="/about">About</a></li>
<li><a href="/contact">Contact</a></li></ul></nav>
<a class="twb-cta" href="/contact">Book a call ↗</a>
<button class="twb-burger" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>`;
  const btn = bar.querySelector(".twb-burger");
  btn.addEventListener("click", () => {
    const o = bar.classList.toggle("open");
    btn.setAttribute("aria-expanded", o);
  });
  document.body.prepend(bar);

  // The Showroom home page has its own small header; the Twiline header replaces it.
  const own = document.querySelector("body > header.wrap.top");
  if (own) own.style.display = "none";

  // Demo pages pin their own headers at the top. Move them below the Twiline header.
  const seen = new WeakSet();
  const shift = (el) => {
    if (!(el instanceof HTMLElement) || seen.has(el) || bar.contains(el) || el.classList.contains("tw-back")) return;
    const cs = getComputedStyle(el);
    if ((cs.position === "fixed" || cs.position === "sticky") && cs.top === "0px") {
      seen.add(el);
      el.style.setProperty("top", H + "px", "important");
    }
  };
  const scan = (root) => { shift(root); root.querySelectorAll && root.querySelectorAll("*").forEach(shift); };
  const run = () => scan(document.body);
  if (document.readyState === "complete") run(); else addEventListener("load", run);
  setTimeout(run, 600);
  let queued = false;
  new MutationObserver((muts) => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => { queued = false; muts.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && scan(n))); });
  }).observe(document.body, { childList: true, subtree: true });
})();
