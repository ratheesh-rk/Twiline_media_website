/* "Back to the Showroom" tab on every demo page. Remove this script tag before giving a site to a client. */
(() => {
  if (window.top !== window) return;
  const a = document.createElement("a");
  a.href = "../index.html#websites";
  a.className = "tw-back";
  a.setAttribute("aria-label", "Back to Twiline Showroom");
  a.textContent = "Back to Showroom";
  const style = document.createElement("style");
  style.textContent = `.tw-back{position:fixed;right:0;top:50%;z-index:2147483000;writing-mode:vertical-rl;transform:translateY(-50%) rotate(180deg);display:flex;align-items:center;justify-content:center;min-height:44px;padding:14px 8px;background:#111;color:#fff;font:600 13px/1.2 system-ui,sans-serif;letter-spacing:.02em;text-decoration:none;border-radius:0 8px 8px 0;border:1px solid #ffffff59;border-left:0;box-shadow:0 2px 10px #0003;white-space:nowrap}
.tw-back:hover{background:#ff5a1f;color:#111}.tw-back:focus-visible{outline:3px solid #ff5a1f;outline-offset:2px}
@media(max-width:700px){.tw-back{font-size:11.5px;padding:10px 5px;opacity:.92}}
@media print{.tw-back{display:none}}`;
  document.head.append(style);
  document.body.append(a);
})();
