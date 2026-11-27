(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ── CURSOR ──────────────────────────────────────────── */
  const csr = document.getElementById('csr');
  if (csr && finePointer && !reduceMotion) {
    root.classList.add('has-csr');
    let mx = -100, my = -100, cx = -100, cy = -100;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function lerp() {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      csr.style.left = cx + 'px';
      csr.style.top  = cy + 'px';
      requestAnimationFrame(lerp);
    })();
    document.querySelectorAll('a, button, .hc').forEach(el => {
      el.addEventListener('mouseenter', () => csr.classList.add('grow'));
      el.addEventListener('mouseleave', () => csr.classList.remove('grow'));
    });
    document.addEventListener('mouseleave', () => csr.classList.add('hide'));
    document.addEventListener('mouseenter', () => csr.classList.remove('hide'));
  }

  /* ── WORD SPLIT ANIMATION ────────────────────────────── */
  function splitWords(el) {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map((w, i) =>
      '<span class="sw" aria-hidden="true" style="transition-delay:' + (i * 0.075) + 's"><span>' + w + '</span></span>'
    ).join(' ');
  }
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const wordObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('split-in'); wordObs.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('[data-split]').forEach(el => {
      splitWords(el);
      if (el.closest('#hero')) {
        setTimeout(() => el.classList.add('split-in'), 350);
      } else {
        wordObs.observe(el);
      }
    });
  }

  /* ── SCROLL REVEAL ───────────────────────────────────── */
  const revEls = document.querySelectorAll('.rev');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
    revEls.forEach(el => revObs.observe(el));
  } else {
    revEls.forEach(el => el.classList.add('in'));
  }

  /* ── REGIONAL IMAGE PARALLAX ─────────────────────────── */
  const regImg = document.querySelector('.regional-bg');
  const regSec = document.getElementById('regional');
  if (regImg && regSec && !reduceMotion) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = regSec.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const prog = -rect.top / (rect.height + window.innerHeight);
        regImg.style.transform = 'translateY(' + (prog * 50 - 8) + 'px)';
      }
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ── NAV: scrolled state + gold thread progress ──────── */
  const nav = document.getElementById('nav');
  const thread = nav && nav.querySelector('.nav-thread');
  if (nav) {
    let navTick = false;
    const onScroll = () => {
      navTick = false;
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (thread) thread.style.setProperty('--progress', max > 0 ? Math.min(y / max, 1) : 0);
    };
    window.addEventListener('scroll', () => {
      if (!navTick) { navTick = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  }

  /* ── NAV: highlight the section in view ─────────────── */
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    const byId = {};
    navLinks.forEach(a => { byId[a.getAttribute('href').slice(1)] = a; });
    const secObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const link = byId[e.target.id];
        if (!link) return;
        if (e.isIntersecting) {
          navLinks.forEach(a => a.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'true');
        } else if (link.getAttribute('aria-current')) {
          link.removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(id => {
      const sec = document.getElementById(id);
      if (sec) secObs.observe(sec);
    });
  }

  /* ── MOBILE MENU ─────────────────────────────────────── */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => menu.classList.add('open'));
      } else {
        menu.classList.remove('open');
        setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, reduceMotion ? 0 : 350);
      }
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 769px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  /* ── HERO CARDS: pointer parallax ───────────────────── */
  const hero = document.getElementById('hero');
  const cards = document.querySelectorAll('.hc');
  if (hero && cards.length && finePointer && !reduceMotion) {
    // depth per card: centre card moves least, outer cards most
    const depth = { 'hc-a': 1.4, 'hc-b': 1, 'hc-c': 0.5, 'hc-d': 1, 'hc-e': 1.4 };
    let px = 0, py = 0, cardTick = false;
    const apply = () => {
      cardTick = false;
      cards.forEach(c => {
        const d = depth[[...c.classList].find(k => depth[k])] || 1;
        c.style.setProperty('--tx', (px * 14 * d).toFixed(1) + 'px');
        c.style.setProperty('--ty', (py * 10 * d).toFixed(1) + 'px');
        c.style.setProperty('--tr', (px * 1.6 * d).toFixed(2) + 'deg');
      });
    };
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width * 2 - 1;   // -1 … 1
      py = (e.clientY - r.top) / r.height * 2 - 1;
      if (!cardTick) { cardTick = true; requestAnimationFrame(apply); }
    });
    hero.addEventListener('mouseleave', () => { px = 0; py = 0; requestAnimationFrame(apply); });
  }

  /* ── STAT COUNT-UP ───────────────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && !reduceMotion) {
    const run = el => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dur = 1600;
      let start = null;
      const step = t => {
        if (start === null) start = t;
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    counters.forEach(el => {
      el.textContent = '0' + (el.dataset.suffix || '');
      setTimeout(() => run(el), 1000);
    });
  }

  /* ── PROCESS: draw the thread when the steps come into view ── */
  const steps = document.querySelector('.process-steps');
  if (steps) {
    if ('IntersectionObserver' in window) {
      const stepObs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { steps.classList.add('drawn'); stepObs.disconnect(); }
      }, { threshold: 0.35 });
      stepObs.observe(steps);
    } else {
      steps.classList.add('drawn');
    }
  }

  /* ── FAQ: smooth open / close on native <details> ───── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const summary = item.querySelector('summary');
    const body = item.querySelector('.faq-a');
    if (!summary || !body || reduceMotion || !body.animate) return;
    let anim = null;
    summary.addEventListener('click', e => {
      e.preventDefault();
      if (anim) anim.cancel();
      if (item.open) {
        anim = body.animate({ height: [body.offsetHeight + 'px', '0px'], opacity: [1, 0] },
                            { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
        anim.onfinish = () => { item.open = false; anim = null; };
      } else {
        item.open = true;
        anim = body.animate({ height: ['0px', body.offsetHeight + 'px'], opacity: [0, 1] },
                            { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
        anim.onfinish = () => { anim = null; };
      }
    });
  });

  /* ── WHATSAPP: enabled only once a number is set in the HTML ── */
  const wa = document.querySelector('.wa-float');
  const waNumber = wa && (wa.dataset.number || '').replace(/\D/g, '');
  if (wa && waNumber) {
    wa.href = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(wa.dataset.text || '');
    wa.hidden = false;
    const waToggle = () => wa.classList.toggle('show', window.scrollY > window.innerHeight * 0.6);
    window.addEventListener('scroll', waToggle, { passive: true });
    waToggle();
  }

  /* ── FOOTER YEAR ─────────────────────────────────────── */
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
