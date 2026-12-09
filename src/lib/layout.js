/* The page frame shared by every page: <head>, info bar, header with the Programs mega menu,
   page banner, footer. Content that changes per page comes from the page file (src/pages). */
const site = require('../data/site');
const pillars = require('../data/pillars');
const { esc, icon, pill, indent } = require('./html');
const { render } = require('./render');

/* ---------- Head ---------- */

function orgSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: site.name,
    alternateName: site.tagline,
    description: site.description,
    foundingDate: '2026-02-03',
    address: { '@type': 'PostalAddress', addressLocality: 'Juba', addressCountry: 'SS' },
    areaServed: { '@type': 'Country', name: 'South Sudan' },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Relief and Rehabilitation Commission (RRC) registration number',
      value: site.reg.number,
    },
  };
  if (site.url) data.url = site.url;
  return `\n  <script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function head(meta) {
  const title = meta.nav === 'home' ? `${site.name} | ${site.tagline}` : `${meta.title} | ${site.name}`;
  const desc = meta.description || site.description;
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:type" content="website">
  <meta name="theme-color" content="#00444C">
  <script>document.documentElement.classList.add('js')</script>
  <link rel="icon" href="assets/img/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">${meta.nav === 'home' ? orgSchema() : ''}
</head>`;
}

/* ---------- Info bar and header ---------- */

const topbar = () => `<div class="sy-topbar">
  <div class="sy-container sy-topbar__inner">
    <span class="sy-topbar__item">${icon('map-pin')}${esc(site.location)}</span>
    <span class="sy-topbar__item sy-topbar__item--end">${icon('shield-check')}${esc(site.reg.status)} · RRC Reg. No. ${esc(site.reg.number)}</span>
  </div>
</div>`;

function megaMenu() {
  const items = pillars.map(
    (p) => `<li><a href="programs.html#${p.id}" class="is-${p.id}"><span class="sy-icon-tile">${icon(p.icon)}</span><span class="sy-mega__text"><strong>${esc(p.name)}</strong><small>${esc(p.summary)}</small></span></a></li>`
  );
  return `<div class="sy-mega" id="sy-programs-menu">
  <div class="sy-mega__grid">
    <div class="sy-mega__main">
      <div class="sy-mega__head"><p class="sy-mega__label">Our seven program pillars</p><a class="sy-mega__all" href="programs.html">See all programs ${icon('arrow-right')}</a></div>
      <ul class="sy-mega__list">
${indent(items.join('\n'), 8)}
      </ul>
    </div>
    <aside class="sy-mega__feature">
      <div class="sy-mega__feature-body">
        <p class="sy-eyebrow">One connected approach</p>
        <h3>Seven pillars, led by young people</h3>
        <p>Health, water, food, skills, data, culture and protection work together.</p>
        <div class="sy-btn-row">${pill('Partner with us', 'get-involved.html#partner', { size: 'sm' })}${pill('Donate', 'donate.html', { size: 'sm', kind: 'outline' })}</div>
      </div>
    </aside>
  </div>
</div>`;
}

function navItems(current) {
  return site.nav
    .map(({ key, label, href, mega }) => {
      const cur = key === current ? ' aria-current="page"' : '';
      if (!mega) return `<li><a href="${href}"${cur}>${label}</a></li>`;
      return `<li class="sy-nav__item--has-menu">
  <a href="${href}"${cur}>${label}</a>
  <button class="sy-nav__toggle" type="button" aria-expanded="false" aria-controls="sy-programs-menu" aria-label="Show the seven program pillars">${icon('chevron-down')}</button>
${indent(megaMenu(), 2)}
</li>`;
    })
    .join('\n');
}

const header = (meta) => `<header class="sy-header">
  <div class="sy-container sy-header__inner">
    <a class="sy-logo" href="index.html"><img src="assets/img/logo.jpg" alt="${esc(site.name)}: ${esc(site.tagline)}. Go to home page" width="1080" height="408"></a>
    <nav class="sy-nav" id="sy-nav" aria-label="Main">
      <ul class="sy-nav__list">
${indent(navItems(meta.nav), 8)}
      </ul>
    </nav>
    <div class="sy-header__actions">
      <a class="sy-pill-btn sy-pill-btn--sm" href="donate.html"${meta.nav === 'donate' ? ' aria-current="page"' : ''}>Donate now</a>
      <button class="sy-menu-btn" type="button" aria-expanded="false" aria-controls="sy-nav" aria-label="Open menu">${icon('menu')}</button>
    </div>
  </div>
</header>`;

/* ---------- Page banner (built from the page header) ---------- */

function pageHero(meta) {
  if (!meta.heading) return '';
  const extra = meta['hero-extra'] ? `\n    {{${meta['hero-extra']}}}` : '';
  const bg = meta.banner
    ? `\n  <img class="sy-page-hero__bg" src="assets/img/photos/${meta.banner}.webp" alt="" width="1600" height="560" fetchpriority="high">`
    : '';
  return `<section class="sy-page-hero" aria-labelledby="page-title">${bg}
  <div class="sy-container">
    <ol class="sy-breadcrumb" aria-label="Breadcrumb"><li><a href="index.html">Home</a></li><li aria-current="page">${esc(meta.crumb || meta.title)}</li></ol>
    <p class="sy-eyebrow">${esc(meta.eyebrow)}</p>
    <h1 id="page-title">${esc(meta.heading)}</h1>
    <p class="sy-lead">${esc(meta.lead)}</p>${extra}
  </div>
</section>`;
}

/* ---------- Footer ---------- */

const footerColumn = (id, heading, links) => `<nav aria-labelledby="${id}">
  <h2 id="${id}">${heading}</h2>
  <ul>
${links.map((l) => `    <li><a href="${l.href}">${icon(l.icon)}<span>${esc(l.label)}</span></a></li>`).join('\n')}
  </ul>
</nav>`;

function footer() {
  const programLinks = [
    ...pillars.filter((p) => p.footer).map((p) => ({ label: p.footer, href: `programs.html#${p.id}`, icon: p.icon })),
    { label: 'All seven pillars', href: 'programs.html', icon: 'leaf' },
  ];
  const r = site.reg;
  return `<footer class="sy-footer">
  <div class="sy-container">
    <div class="sy-footer__grid">
      <div class="sy-footer__brand">
        <div class="sy-footer__mark"><img src="assets/img/mark.png" alt="" width="52" height="52"></div>
        <p class="sy-footer__name">${esc(site.name)}</p>
        <p>${esc(site.tagline)}. A youth-led South Sudanese national organisation based in Juba.</p>
        <p class="sy-footer__line">${icon('map-pin')}${esc(site.location)}</p>
        <p class="sy-footer__line">${icon('shield-check')}RRC Reg. No. ${esc(r.number)}</p>
      </div>
${indent(footerColumn('ft-org', 'Organisation', site.footer.organisation), 6)}
${indent(footerColumn('ft-prog', 'Programs', programLinks), 6)}
${indent(footerColumn('ft-inv', 'Get involved', site.footer.getInvolved), 6)}
    </div>
    <div class="sy-footer__legal">
      <p>© <span data-year>${r.year}</span> ${esc(site.name)} · ${esc(r.status)}, ${esc(r.body)}, Reg. No. ${esc(r.number)} · ${esc(site.location)}</p>
      <p><a href="credits.html">Photo credits</a></p>
    </div>
  </div>
</footer>`;
}

/* ---------- Scroll reveal markers ----------
   Elements with these classes fade up when they scroll into view (see src/js/motion.js). */
const REVEAL = new Set([
  'sy-section-head', 'sy-ocard', 'sy-camp', 'sy-card', 'sy-vcard', 'sy-media-card', 'sy-involve', 'sy-person', 'sy-soft',
  'sy-quote-card', 'sy-impactpanel', 'sy-signup', 'sy-statscard', 'sy-copy', 'sy-faq', 'sy-form-card', 'sy-callout',
  'sy-banner', 'sy-pillar__goal', 'sy-frameworks', 'sy-steps', 'sy-facts', 'sy-faq-photo', 'sy-collage3', 'sy-strip',
  'sy-contact-list', 'sy-org',
]);

function addReveal(html) {
  return html.replace(/<(\w+)([^>]*?)class="([^"]*)"([^>]*)>/g, (m, tag, a, cls, b) => {
    if (m.includes('data-reveal')) return m;
    return cls.split(/\s+/).some((c) => REVEAL.has(c)) ? `<${tag}${a}class="${cls}"${b} data-reveal>` : m;
  });
}

/* ---------- Whole page ---------- */

// The first section after the page banner curls up over it.
const overlapFirstSection = (body) => body.replace(/<section class="/, '<section class="sy-overlap ');

function layout({ meta, body }) {
  const hero = pageHero(meta);
  const content = hero ? `${hero}\n\n${overlapFirstSection(body.trim())}` : body.trim();
  return `<!DOCTYPE html>
<html lang="en">
${head(meta)}
<body>
  <a class="sy-skip" href="#main">Skip to content</a>

${indent(topbar(), 2)}

${indent(header(meta), 2)}

  <main id="main">
${addReveal(render(content))}
  </main>

${indent(footer(), 2)}

  <script src="assets/js/main.js" defer></script>
</body>
</html>
`;
}

module.exports = { layout };
