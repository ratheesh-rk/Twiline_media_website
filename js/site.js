(async function () {
  const root = document.documentElement;
  const page = document.body.dataset.page || '';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const motion = hasGsap && !reduce;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const DATA = window.TWILINE || { config: {}, projects: [], team: [], testimonials: [] };
  const CFG = DATA.config || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Projects live in data/projects.json, which is edited through Pages CMS (app.pagescms.org).
  // Only pages that show projects wait for it.
  if (document.querySelector('[data-render="work-preview"], [data-render="work-grid"], [data-render="project"]')) {
    try {
      const res = await fetch('data/projects.json', { cache: 'no-cache' });
      if (res.ok) DATA.projects = ((await res.json()).projects || []).filter(p => p && p.slug && p.hidden !== true);
    } catch (e) { /* keep whatever content.js had */ }
  }

  if (!motion) root.classList.add('no-motion');
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ════════════════════════════════════════════════════
     CONTACT LINKS FROM CONFIG
     ════════════════════════════════════════════════════ */
  const waNumber = String(CFG.whatsapp || '').replace(/\D/g, '');
  const waText = 'Hi Twiline Media, I\'d like to book a free consultation.';
  const waUrl = waNumber ? 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(waText) : '';
  $$('[data-wa-link]').forEach(a => { if (waUrl) a.href = waUrl; else a.hidden = true; });

  // "Book a call" goes to the booking link when one is set, otherwise to the contact page
  if (CFG.bookingUrl) {
    $$('[data-book]').forEach(a => { a.href = CFG.bookingUrl; a.target = '_blank'; a.rel = 'noopener'; });
  }
  $$('[data-book-or-wa]').forEach(a => {
    if (CFG.bookingUrl) { a.href = CFG.bookingUrl; a.target = '_blank'; a.rel = 'noopener'; }
    else if (waUrl) { a.href = waUrl; a.target = '_blank'; a.rel = 'noopener'; a.querySelector('span').firstChild.textContent = 'Chat on WhatsApp '; }
  });

  // Social links in the footer
  const social = $('[data-social]');
  if (social) {
    const links = [['LinkedIn', CFG.linkedin], ['Instagram', CFG.instagram]].filter(l => l[1]);
    links.forEach(([label, url]) => {
      const a = document.createElement('a');
      a.href = url; a.textContent = label; a.target = '_blank'; a.rel = 'noopener';
      social.appendChild(a);
    });
    social.hidden = !links.length;
  }

  /* ════════════════════════════════════════════════════
     CONTENT RENDERING (projects, team, testimonials)
     ════════════════════════════════════════════════════ */
  const projects = DATA.projects || [];
  const sampleTag = item => item.sample ? '<span class="sample-tag">Sample</span>' : '';
  // image: a full file path ('assets/img/work/acme.jpg') is used as is;
  // a path without an extension expects the pair  name-sm.webp + name.webp
  const img = (base, alt, sizes) => /\.(jpe?g|png|webp|avif|gif)$/i.test(base || '')
    ? `<img src="${esc(base)}" alt="${esc(alt)}" loading="lazy" width="720" height="480">`
    : `<img src="${esc(base)}-sm.webp" srcset="${esc(base)}-sm.webp 720w, ${esc(base)}.webp 1400w" sizes="${sizes}" alt="${esc(alt)}" loading="lazy" width="720" height="480">`;

  // every project has its own static page (built by scripts/build-projects.js)
  const projectUrl = p => `work-${encodeURIComponent(p.slug)}`; // clean URL (vercel.json cleanUrls)

  function workCard(p) {
    return `<a class="work-card reveal" href="${projectUrl(p)}" data-tags="${esc((p.tags || []).join('|'))}">
      <div class="work-media">${img(p.image, '', '(max-width: 900px) 92vw, 33vw')}${sampleTag(p)}</div>
      <div class="work-body">
        <div class="work-meta"><span>${esc(p.client)}</span><span>${esc((p.tags || []).join(' · '))}</span></div>
        <h3 class="work-title">${esc(p.title)}</h3>
        <p class="work-summary">${esc(p.summary)}</p>
      </div>
    </a>`;
  }

  const wp = $('[data-render="work-preview"]');
  if (wp) {
    // optional data-tags="Websites|E-commerce" shows only matching projects (used on service pages)
    const want = (wp.dataset.tags || '').split('|').filter(Boolean);
    const list = want.length ? projects.filter(p => (p.tags || []).some(t => want.includes(t))) : projects;
    wp.innerHTML = list.slice(0, Number(wp.dataset.limit) || 3).map(workCard).join('');
    if (!list.length) { const sec = wp.closest('[data-hide-empty]'); if (sec) sec.hidden = true; }
  }

  const wg = $('[data-render="work-grid"]');
  if (wg) {
    wg.innerHTML = projects.map(workCard).join('') || '<p class="empty">Projects are coming soon.</p>';
    const filters = $('[data-render="work-filters"]');
    const tags = [...new Set(projects.flatMap(p => p.tags || []))];
    if (filters && tags.length > 1) {
      filters.innerHTML = ['All', ...tags].map((t, i) =>
        `<button type="button" class="filter${i === 0 ? ' active' : ''}" data-filter="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('');
      filters.addEventListener('click', e => {
        const b = e.target.closest('.filter');
        if (!b) return;
        $$('.filter', filters).forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
        const f = b.dataset.filter;
        $$('.work-card', wg).forEach(card => {
          const show = f === 'All' || card.dataset.tags.split('|').includes(f);
          card.hidden = !show;
        });
        if (hasGsap) ScrollTrigger.refresh();
      });
    }
  }

  function teamCard(m) {
    const initials = (m.name || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const photo = m.photo
      ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" width="400" height="400">`
      : `<span class="team-initials" aria-hidden="true">${esc(initials)}</span>`;
    const li = m.linkedin ? `<a class="team-link" href="${esc(m.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>` : '';
    return `<article class="team-card reveal">
      <div class="team-photo">${photo}${sampleTag(m)}</div>
      <h3 class="team-name">${esc(m.name)}</h3>
      <p class="team-role">${esc(m.role)}</p>
      <p class="team-bio">${esc(m.bio)}</p>${li}
    </article>`;
  }
  // Founders section only shows when switched on in content.js
  $$('[data-team-section]').forEach(sec => { sec.hidden = !CFG.showTeam; });
  const team = DATA.team || [];
  const tp = $('[data-render="team-preview"]');
  if (tp) tp.innerHTML = team.slice(0, 3).map(teamCard).join('');
  const tg = $('[data-render="team"]');
  if (tg) tg.innerHTML = team.map(teamCard).join('');

  const quotes = DATA.testimonials || [];
  const qs = $('[data-render="testimonials"]');
  if (qs && quotes.length) {
    qs.innerHTML = quotes.map(q => `<figure class="quote reveal">
      <blockquote>“${esc(q.quote)}”</blockquote>
      <figcaption><strong>${esc(q.name)}</strong><span>${esc(q.role)}</span></figcaption>
    </figure>`).join('');
    $('#testimonials').hidden = false;
  }

  // Case-study page
  const caseEl = $('[data-render="project"]');
  if (caseEl) {
    const slug = new URLSearchParams(location.search).get('p');
    const i = projects.findIndex(p => p.slug === slug);
    const p = projects[i];
    if (!p) {
      $('.case-missing', caseEl).hidden = false;
    } else {
      const next = projects[(i + 1) % projects.length];
      document.title = `${p.title} — ${p.client} · Twiline Media`;
      const md = $('meta[name="description"]'); if (md) md.content = p.summary;
      const section = (label, text) => text ? `<div class="case-block reveal"><h2>${label}</h2><p>${esc(text)}</p></div>` : '';
      $('.case-inner', caseEl).insertAdjacentHTML('beforeend', `
        <header class="case-head">
          <div class="case-tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}${p.sample ? '<span class="sample-tag sample-inline">Sample</span>' : ''}</div>
          <h1 class="case-title">${esc(p.title)}</h1>
          <p class="case-client">${esc(p.client)}${p.year ? ' · ' + esc(p.year) : ''}</p>
          <p class="case-summary">${esc(p.summary)}</p>
        </header>
        <figure class="case-media reveal">${img(p.image, p.title, '92vw')}</figure>
        <div class="case-body">
          ${section('The challenge', p.challenge)}
          ${section('What we did', p.approach)}
          ${section('The outcome', p.outcome)}
          ${(p.deliverables || []).length ? `<div class="case-block reveal"><h2>Deliverables</h2><ul class="case-list">${p.deliverables.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>` : ''}
        </div>
        ${next && next !== p ? `<a class="case-next" href="${projectUrl(next)}"><span>Next project</span><strong>${esc(next.title)} — ${esc(next.client)} →</strong></a>` : ''}`);
    }
  }

  /* ════════════════════════════════════════════════════
     CONTACT FORM
     Web3Forms when a key is set; otherwise the visitor's email app
     ════════════════════════════════════════════════════ */
  const form = $('#brief');
  if (form) {
    const topic = new URLSearchParams(location.search).get('topic');
    if (topic && form.topic) {
      const opt = [...form.topic.options].find(o => o.value === topic);
      if (opt) form.topic.value = topic;
    }
    const status = $('.form-status', form);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (form.botcheck && form.botcheck.checked) return;
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const d = Object.fromEntries(new FormData(form));
      const subject = `New brief from ${d.name}${d.company ? ' (' + d.company + ')' : ''} — ${d.topic}`;
      // Google Apps Script (emails from our own Gmail + saves to a sheet) when set,
      // then Web3Forms when a key is set, otherwise FormSubmit
      if (CFG.googleScriptUrl || CFG.web3formsKey || CFG.email) {
        const btn = $('button[type="submit"]', form);
        btn.disabled = true; status.textContent = 'Sending…'; status.className = 'form-status';
        try {
          const { botcheck, consent, ...fields } = d;
          const res = CFG.googleScriptUrl
            // URL-encoded body keeps this a "simple" request, so no CORS preflight
            ? await fetch(CFG.googleScriptUrl, { method: 'POST', body: new URLSearchParams(fields) })
            : CFG.web3formsKey
            ? await fetch('https://api.web3forms.com/submit', {
                // Same as the Web3Forms sample: send the form as FormData with the access key added
                method: 'POST',
                body: (() => {
                  const fd = new FormData();
                  Object.entries(fields).forEach(([k, v]) => fd.append(k, v));
                  fd.append('access_key', CFG.web3formsKey);
                  fd.append('subject', subject);
                  fd.append('from_name', 'Twiline website');
                  return fd;
                })(),
              })
            : await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(CFG.email), {
                method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ _subject: subject, _template: 'table', _replyto: fields.email, ...fields }),
              });
          const out = await res.json();
          if (!res.ok || !(out.success === true || out.success === 'true')) throw new Error(out.message || 'Failed');
          form.reset();
          status.textContent = 'Thank you. Your brief has been sent and we will be in touch soon.';
          status.classList.add('ok');
        } catch (err) {
          status.innerHTML = 'Your brief could not be sent just now. Please try again in a few minutes, or reach us at '
            + `<a href="mailto:${CFG.email}">${CFG.email}</a>`
            + (CFG.whatsapp ? ` or on <a href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>` : '') + '.';
          status.classList.add('err');
        } finally { btn.disabled = false; }
      } else {
        const body = `Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company || '-'}\nWebsite: ${d.website || '-'}\nNeed: ${d.topic}\n\n${d.message}`;
        location.href = `mailto:${CFG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        status.textContent = 'Your email app should open with your brief ready to send.';
        status.className = 'form-status ok';
      }
    });
  }

  /* ════════════════════════════════════════════════════
     ANALYTICS (only with an ID set, and only after consent)
     ════════════════════════════════════════════════════ */
  function loadGA() {
    if (!CFG.gaId || window.gtag) return;
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CFG.gaId);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', CFG.gaId, { anonymize_ip: true });
    // Count enquiries as events
    document.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a) return;
      if (a.href.startsWith('mailto:')) gtag('event', 'contact_email');
      else if (a.href.includes('wa.me')) gtag('event', 'contact_whatsapp');
      else if (a.hasAttribute('data-book')) gtag('event', 'book_call_click');
    });
    if (form) form.addEventListener('submit', () => gtag('event', 'brief_submit'));
  }
  if (CFG.gaId) {
    let choice = null;
    try { choice = localStorage.getItem('tm-consent'); } catch (e) {}
    if (choice === 'yes') loadGA();
    else if (choice !== 'no') {
      const box = $('#consent');
      if (box) {
        box.hidden = false;
        box.addEventListener('click', e => {
          const b = e.target.closest('[data-consent]');
          if (!b) return;
          try { localStorage.setItem('tm-consent', b.dataset.consent); } catch (err) {}
          box.hidden = true;
          if (b.dataset.consent === 'yes') loadGA();
        });
      }
    }
  }

  /* ════════════════════════════════════════════════════
     ALWAYS ON
     ════════════════════════════════════════════════════ */
  // FAQ: smooth open / close on native <details>
  $$('.faq-item').forEach(item => {
    const summary = item.querySelector('summary');
    const body = item.querySelector('.faq-a');
    if (reduce || !body.animate) return;
    let anim = null;
    summary.addEventListener('click', e => {
      e.preventDefault();
      if (anim) anim.cancel();
      if (item.open) {
        anim = body.animate({ height: [body.offsetHeight + 'px', '0px'], opacity: [1, 0] }, { duration: 340, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
        anim.onfinish = () => { item.open = false; anim = null; };
      } else {
        item.open = true;
        anim = body.animate({ height: ['0px', body.offsetHeight + 'px'], opacity: [0, 1] }, { duration: 460, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
        anim.onfinish = () => { anim = null; };
      }
    });
  });

  // Services: one row open at a time; with a mouse, a photo follows the cursor
  $$('[data-sx]').forEach(box => {
    const items = Array.from(box.querySelectorAll('.sx-item'));
    const refresh = () => setTimeout(() => {
      if (window.__lenis && window.__lenis.resize) window.__lenis.resize();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, 750);
    const setOpen = (item, open) => {
      item.classList.toggle('is-open', open);
      item.querySelector('.sx-btn').setAttribute('aria-expanded', String(open));
    };
    items.forEach(item => {
      item.querySelector('.sx-btn').addEventListener('click', () => {
        const open = !item.classList.contains('is-open');
        items.forEach(o => setOpen(o, o === item ? open : false));
        refresh();
      });
    });

    const float = box.closest('section') && box.closest('section').querySelector('.sx-float');
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)');
    if (!float) return;
    const img = float.querySelector('img');
    items.forEach(item => { const p = new Image(); p.src = item.dataset.img; }); // warm the cache
    let tx = 0, ty = 0, x = 0, y = 0, rot = 0, raf = 0, on = false;
    const loop = () => {
      const k = reduce ? 1 : 0.16;
      const px = x;
      x += (tx - x) * k; y += (ty - y) * k;
      rot += ((x - px) * 0.35 - rot) * 0.12;
      rot = Math.max(-8, Math.min(8, rot));
      float.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
      raf = on || Math.abs(tx - x) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const place = e => {
      const w = float.offsetWidth, h = float.offsetHeight;
      tx = Math.min(e.clientX + 28, window.innerWidth - w - 16);
      ty = Math.max(16, Math.min(e.clientY - h / 2, window.innerHeight - h - 16));
    };
    const hide = () => { on = false; float.classList.remove('show'); };
    items.forEach(item => {
      const btn = item.querySelector('.sx-btn');
      btn.addEventListener('mouseenter', e => {
        if (!mouse.matches) return;
        if (img.getAttribute('src') !== item.dataset.img) img.src = item.dataset.img;
        place(e);
        if (!on && !float.classList.contains('show')) { x = tx; y = ty; }
        on = true; float.classList.add('show');
        if (!raf) raf = requestAnimationFrame(loop);
      });
      btn.addEventListener('mousemove', e => { if (on) place(e); });
      btn.addEventListener('mouseleave', hide);
    });
    window.addEventListener('scroll', () => { if (on) hide(); }, { passive: true });
  });

  const yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();

  // Our local time in India (header + contact page)
  if (window.Intl) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
    const tick = () => {
      const t = fmt.format(new Date()) + ' IST';
      const n = $('#nav-time'); if (n) n.textContent = 'India · ' + t;
      $$('[data-time]').forEach(el => { el.textContent = t; });
    };
    tick();
    setInterval(tick, 30000);
  }

  // Header: highlight the home-page section in view
  const navLinks = $$('.nav-links a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    const byId = {};
    navLinks.forEach(a => { byId[a.getAttribute('href').slice(1)] = a; });
    const secObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const link = byId[e.target.id];
        if (!link) return;
        if (e.isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(id => { const sec = document.getElementById(id); if (sec) secObs.observe(sec); });
  }

  // Mobile menu
  const toggle = $('.nav-toggle');
  const menu = $('#mobile-menu');
  if (toggle && menu) {
    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
      if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('open')));
      } else {
        menu.classList.remove('open');
        setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, reduce ? 0 : 700);
      }
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  // WhatsApp button: appears after the first screen
  const wa = $('.wa-float');
  if (wa && waUrl) {
    wa.href = waUrl;
    wa.hidden = false;
    const waToggle = () => wa.classList.toggle('show', window.scrollY > window.innerHeight * 0.6);
    window.addEventListener('scroll', waToggle, { passive: true });
    waToggle();
  }

  // Header: fixed and always visible; turns into a frosted pill once you scroll
  const nav = $('#nav');
  const onNav = () => {
    const on = window.scrollY > 20;
    if (nav.classList.contains('scrolled') !== on) nav.classList.toggle('scrolled', on);
  };
  window.addEventListener('scroll', onNav, { passive: true });
  onNav();

  /* Without motion everything is already visible — stop here. */
  if (!motion) {
    $$('.ps-step').forEach(s => s.classList.add('on'));
    $$('.draw').forEach(el => el.classList.add('drawn'));
    const intro = $('.intro'); if (intro) intro.remove();
    return;
  }

  /* ════════════════════════════════════════════════════
     SMOOTH SCROLL
     ════════════════════════════════════════════════════ */
  let lenis = null;
  if (window.Lenis && fine) {   // touch devices keep their native scrolling
    lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    window.__lenis = lenis; // handy for testing in the console
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = id.length > 1 && $(id);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }));
  // Arriving from another page at index.html#services etc.
  if (location.hash && $(location.hash)) {
    window.addEventListener('load', () => setTimeout(() => {
      const t = $(location.hash);
      if (lenis) lenis.scrollTo(t, { immediate: true }); else t.scrollIntoView();
    }, 60));
  }

  /* Magnetic buttons (mouse only) */
  if (fine) {
    $$('.magnetic').forEach(el => {
      const inner = el.querySelector('span');
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        gsap.to(el, { x: dx * 0.22, y: dy * 0.32, duration: 0.6, ease: 'power3.out' });
        if (inner) gsap.to(inner, { x: dx * 0.1, y: dy * 0.14, duration: 0.6, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' });
        if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' });
      });
    });
  }

  /* Headings with masked lines rise in */
  $$('.reveal-lines').forEach(h => {
    const lines = h.querySelectorAll('.line-in');
    gsap.set(lines, { yPercent: 112 });
    gsap.set(h, { visibility: 'visible' });
    ScrollTrigger.create({
      trigger: h, start: 'top 88%', once: true,
      onEnter: () => gsap.to(lines, { yPercent: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out' }),
    });
  });

  /* Blocks fade up as they arrive */
  $$('.reveal').forEach(el => {
    gsap.fromTo(el, { y: 36, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  /* ── PILLARS: earlier cards sink back as the next one stacks on top ── */
  const pcards = $$('.pcard');
  pcards.forEach((card, i) => {
    const next = pcards[i + 1];
    if (next) {
      gsap.to(card, {
        scale: 0.92 + i * 0.025, filter: 'brightness(0.72)', ease: 'none',
        scrollTrigger: { trigger: next, start: 'top 70%', end: 'top 18%', scrub: true },
      });
    }
    gsap.from(card.querySelector('.pcard-letter'), {
      yPercent: 35, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 30%', scrub: true },
    });
    gsap.from(card.querySelector('.pcard-bar'), {
      scaleX: 0, duration: 1.2, ease: 'expo.out',
      scrollTrigger: { trigger: card, start: 'top 60%', once: true },
    });
  });

  /* ── PROCESS: timeline fills as you read ─────────────── */
  if ($('.ps-wrap')) {
    gsap.to('.ps-fill', {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.ps-wrap', start: 'top 62%', end: 'bottom 62%', scrub: true },
    });
    $$('.ps-step').forEach(step => {
      ScrollTrigger.create({
        trigger: step, start: 'top 64%',
        onEnter: () => step.classList.add('on'),
        onLeaveBack: () => step.classList.remove('on'),
      });
    });
  }

  /* ── FAQ items rise in ────────────────────────────────── */
  if ($('.faq-list')) {
    gsap.from('.faq-item', {
      y: 30, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out',
      scrollTrigger: { trigger: '.faq-list', start: 'top 85%', once: true },
    });
  }

  /* ── CTA + FOOTER ─────────────────────────────────────── */
  if ($('.cta-inner')) {
    gsap.from(['.cta-sub', '.cta-btns', '.cta-alt'], {
      y: 30, opacity: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out',
      scrollTrigger: { trigger: '.cta-inner', start: 'top 75%', once: true },
    });
  }
  gsap.from('.footer-word span', {
    yPercent: 60, opacity: 0, duration: 1.4, stagger: 0.06, ease: 'expo.out',
    scrollTrigger: { trigger: '.footer-word', start: 'top 95%', once: true },
  });

  /* ════════════════════════════════════════════════════
     HOME: intro, hero, manifesto
     ════════════════════════════════════════════════════ */
  if (page === 'index') homeScenes();

  function homeScenes() {
    const heroLines = $$('.hero-h1 .line-in');
    const cardsIn = $$('.hc-in');
    const baseRot = { 'hc-a': -7, 'hc-e': 6, 'hc-c': 0, 'hc-b': -4, 'hc-d': 5 };
    const key = el => [...el.classList].find(c => c in baseRot);

    gsap.set(heroLines, { yPercent: 112 });
    gsap.set('.mf-headline .line-in', { yPercent: 112 });
    gsap.set(['.hero-h1', '.mf-headline'], { visibility: 'visible' });
    gsap.set(['.hero-kicker', '.hero-sub', '.hero-ctas'], { y: 24, opacity: 0 });
    gsap.set('.hero-strip', { y: 16, opacity: 0 });
    gsap.set('.hero-badge', { scale: 0.4, rotation: -60, opacity: 0 });
    $$('.hc').forEach(c => gsap.set(c, { rotation: baseRot[key(c)] }));
    gsap.set(cardsIn, { y: 140, opacity: 0, scale: 0.94 });

    // Wait for the web font and the card photos (max ~1.2s) so nothing reflows or pops in mid-animation
    const imgUrls = $$('.hc-img').map(el => (el.style.backgroundImage.match(/url\(['"]?([^'")]+)/) || [])[1]).filter(Boolean);
    const assetsReady = Promise.race([
      Promise.all([
        document.fonts ? document.fonts.ready : Promise.resolve(),
        ...imgUrls.map(src => new Promise(res => { const i = new Image(); i.onload = i.onerror = res; i.src = src; })),
      ]),
      new Promise(res => setTimeout(res, 1200)),
    ]);

    function heroIn(delay) {
      assetsReady.then(() => heroTimeline(delay));
    }
    function heroTimeline(delay) {
      gsap.timeline({ delay, defaults: { ease: 'expo.out' } })
        .to('.hero-kicker', { y: 0, opacity: 1, duration: 1 }, 0)
        .to(heroLines, { yPercent: 0, duration: 1.3, stagger: 0.09 }, 0.05)
        .add(() => { const t = $('.thread-word'); if (t) t.classList.add('drawn'); }, 0.85)
        .to(['.hero-sub', '.hero-ctas'], { y: 0, opacity: 1, duration: 1.1, stagger: 0.1 }, 0.45)
        .to(cardsIn, { y: 0, opacity: 1, scale: 1, duration: 1.5, stagger: { each: 0.08, from: 'center' } }, 0.25)
        .to('.hero-badge', { scale: 1, rotation: 0, opacity: 1, duration: 1.3, ease: 'back.out(1.6)' }, 0.8)
        .to('.hero-strip', { y: 0, opacity: 1, duration: 1 }, 0.9)
        .add(startParallax);
    }

    // Intro: a short monogram reveal, once per visitor
    const intro = $('.intro');
    const playIntro = intro && !root.classList.contains('no-intro') && getComputedStyle(intro).display !== 'none';
    if (playIntro) {
      try { localStorage.setItem('tm-intro', '1'); } catch (e) {}
      if (lenis) lenis.stop();
      const stroke = $('.intro-stroke');
      const L = stroke.getTotalLength();
      gsap.set(stroke, { strokeDasharray: L, strokeDashoffset: L });
      gsap.set('.intro-caption', { display: 'none' });
      gsap.timeline({ defaults: { ease: 'power2.inOut' } })
        .to(stroke, { strokeDashoffset: 0, duration: 0.8 })
        .to('.intro-fill', { opacity: 1, duration: 0.3 }, 0.65)
        .to('.intro-mark', { scale: 0.9, opacity: 0, duration: 0.35, ease: 'power3.in' }, 0.95)
        .to(intro, { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, 1.05)
        .add(() => heroIn(0), 1.3)
        .add(() => { intro.remove(); if (lenis) lenis.start(); });
    } else {
      if (intro) intro.remove();
      heroIn(0.1);
    }

    function startParallax() {
      if (!fine) return;
      const hero = $('#hero');
      const movers = cardsIn.map(el => {
        const d = parseFloat(el.parentElement.dataset.depth) || 1;
        return { d, x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' }),
                    y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' }),
                    r: gsap.quickTo(el, 'rotation', { duration: 1.1, ease: 'power3.out' }) };
      });
      hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width * 2 - 1;
        const py = (e.clientY - r.top) / r.height * 2 - 1;
        movers.forEach(m => { m.x(px * 16 * m.d); m.y(py * 10 * m.d); m.r(px * 1.6 * m.d); });
      });
      hero.addEventListener('mouseleave', () => movers.forEach(m => { m.x(0); m.y(0); m.r(0); }));
    }

    // Collage opens up as you scroll away
    $$('.hc').forEach(c => {
      const spread = parseFloat(c.dataset.spread) || 0;
      const depth = parseFloat(c.dataset.depth) || 1;
      gsap.to(c, {
        x: spread * 40, y: -80 * depth, rotation: baseRot[key(c)] * 1.5, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });
    });
    gsap.to('.hc-img', { scale: 1, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.hero-badge > svg:first-child', {
      rotation: 160, ease: 'none', transformOrigin: '50% 50%',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 },
    });
    gsap.to('.hero-copy', {
      y: -70, opacity: 0.3, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: '25% top', end: 'bottom top', scrub: 1 },
    });

    // Manifesto
    gsap.to('#manifesto', {
      borderTopLeftRadius: 0, borderTopRightRadius: 0, ease: 'none',
      scrollTrigger: { trigger: '#manifesto', start: 'top bottom', end: 'top top', scrub: true },
    });
    gsap.fromTo('.mf-mark', { yPercent: -8 }, {
      yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: '#manifesto', start: 'top bottom', end: 'bottom top', scrub: true },
    });
    gsap.set('.mf-cap', { opacity: 0, y: 20 });
    ScrollTrigger.create({
      trigger: '#manifesto', start: 'top 55%', once: true,
      onEnter: () => {
        gsap.to('.mf-cap', { opacity: 1, y: 0, duration: 1, ease: 'expo.out' });
        gsap.to('.mf-headline .line-in', { yPercent: 0, duration: 1.3, stagger: 0.12, ease: 'expo.out', delay: 0.1 });
        gsap.delayedCall(1, () => { const s = $('#mf-strike'); if (s) s.classList.add('drawn'); });
      },
    });
    const para = $('#mf-words');
    if (para) {
      para.innerHTML = para.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
      gsap.fromTo(para.querySelectorAll('.w'), { opacity: 0.15 }, {
        opacity: 1, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: para, start: 'top 85%', end: 'bottom 55%', scrub: true },
      });
    }
  }

  // Heights can change once images and fonts load
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
