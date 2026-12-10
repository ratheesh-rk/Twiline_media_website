// Builds one static page per project (work-<slug>.html) from data/projects.json,
// using project.html as the template, and rewrites sitemap.xml.
// Run: node scripts/build-projects.js   (Vercel runs it on every deploy, see vercel.json)
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://twilinemediawebsite.vercel.app/'; // change to the real domain when it is connected
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const projects = (JSON.parse(read('data/projects.json')).projects || []).filter(p => p && p.slug && !p.hidden);
const pageOf = p => `work-${p.slug.toLowerCase().replace(/[^a-z0-9-]+/g, '-')}.html`;

// service page each project tag links to
const tagPage = {
  'Strategy': 'business-strategy.html', 'Branding': 'branding.html',
  'Websites': 'website-design-development.html', 'E-commerce': 'website-design-development.html',
  'Social Media': 'digital-marketing.html', 'Content': 'digital-marketing.html', 'Meta Ads': 'digital-marketing.html',
  'Google Ads': 'digital-marketing.html', 'Google Business Profile': 'digital-marketing.html',
  'Video': 'video-production.html', 'AI Video': 'video-production.html',
  'AEO & GEO': 'ai-search-optimisation.html', 'Data & Analytics': 'data-analytics.html',
};

const img = (base, alt) => /\.(jpe?g|png|webp|avif|gif)$/i.test(base || '')
  ? `<img src="${esc(base)}" alt="${esc(alt)}" width="1400" height="930">`
  : `<img src="${esc(base)}-sm.webp" srcset="${esc(base)}-sm.webp 720w, ${esc(base)}.webp 1400w" sizes="92vw" alt="${esc(alt)}" width="1400" height="930">`;

const tpl = read('project.html');
const setMeta = (h, re, val) => h.replace(re, m => m.replace(/content="[^"]*"|href="[^"]*"/, m.startsWith('<link') ? `href="${val}"` : `content="${val}"`));

// remove pages for projects that no longer exist
for (const f of fs.readdirSync(ROOT)) {
  if (/^work-.+\.html$/.test(f) && !projects.some(p => pageOf(p) === f)) fs.unlinkSync(path.join(ROOT, f));
}

projects.forEach((p, i) => {
  const file = pageOf(p);
  const url = SITE + file;
  const next = projects[(i + 1) % projects.length];
  const title = `${esc(p.client)}: ${esc(p.title)} | Twiline Media`;
  const desc = esc(p.summary || `${p.title} for ${p.client}, by Twiline Media.`);
  const section = (label, text) => text ? `<div class="case-block reveal"><h2>${label}</h2><p>${esc(text)}</p></div>` : '';
  const tags = (p.tags || []).map(t => tagPage[t] ? `<a href="${tagPage[t]}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('');
  const body = `
    <header class="case-head">
      <div class="case-tags">${tags}</div>
      <h1 class="case-title">${esc(p.title)}</h1>
      <p class="case-client">${esc(p.client)}${p.year ? ' · ' + esc(p.year) : ''}</p>
      <p class="case-summary">${esc(p.summary)}</p>
    </header>
    <figure class="case-media reveal">${img(p.image, `${p.client}: ${p.title}`)}</figure>
    <div class="case-body">
      ${section('The challenge', p.challenge)}
      ${section('What we did', p.approach)}
      ${section('The outcome', p.outcome)}
      ${(p.deliverables || []).length ? `<div class="case-block reveal"><h2>Deliverables</h2><ul class="case-list">${p.deliverables.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>` : ''}
    </div>
    ${next && next !== p ? `<a class="case-next" href="${pageOf(next)}"><span>Next project</span><strong>${esc(next.title)}: ${esc(next.client)} →</strong></a>` : ''}`;

  const ld = [
    { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, description: p.summary, url,
      image: SITE + (/\.\w+$/.test(p.image) ? p.image : p.image + '.webp'),
      creator: { '@type': 'ProfessionalService', '@id': SITE + '#business', name: 'Twiline Media' },
      about: p.client, keywords: (p.tags || []).join(', ') },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Work', item: SITE + 'work.html' },
      { '@type': 'ListItem', position: 3, name: `${p.client}: ${p.title}`, item: url }] },
  ].map(o => `  <script type="application/ld+json">\n${JSON.stringify(o, null, 1)}\n  </script>\n`).join('');

  let h = tpl;
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  h = h.replace(/\s*<meta name="robots" content="noindex">/, '');
  h = setMeta(h, /<meta name="description" content="[^"]*">/, desc);
  h = setMeta(h, /<link rel="canonical" href="[^"]*">/, url);
  h = setMeta(h, /<meta property="og:title" content="[^"]*">/, title);
  h = setMeta(h, /<meta property="og:description" content="[^"]*">/, desc);
  h = setMeta(h, /<meta property="og:url" content="[^"]*">/, url);
  h = setMeta(h, /<meta name="twitter:title" content="[^"]*">/, title);
  h = setMeta(h, /<meta name="twitter:description" content="[^"]*">/, desc);
  h = h.replace('  <link rel="icon" href="favicon.svg" type="image/svg+xml">\n', '  <link rel="icon" href="favicon.svg" type="image/svg+xml">\n' + ld);
  h = h.replace('<article class="case" data-render="project">', '<article class="case">');
  h = h.replace(/\s*<p class="case-missing" hidden>[\s\S]*?<\/p>/, body);
  h = h.replace('<!-- generated -->', '');
  write(file, `<!-- Generated by scripts/build-projects.js from data/projects.json. Edit the data or project.html, not this file. -->\n` + h);
});

// sitemap: every indexable page + every project page
const today = new Date().toISOString().slice(0, 10);
const pages = ['', 'work.html', 'about.html', 'contact.html',
  'business-strategy.html', 'branding.html', 'website-design-development.html', 'digital-marketing.html',
  'video-production.html', 'ai-search-optimisation.html', 'data-analytics.html', 'privacy.html',
  ...projects.map(pageOf)];
const prio = u => u === '' ? '1.0' : /^work-/.test(u) ? '0.6' : u === 'privacy.html' ? '0.2' : '0.8';
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><priority>${prio(u)}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`built ${projects.length} project pages and sitemap.xml (${pages.length} urls)`);
