#!/usr/bin/env node
/*
  SYNC Foundation static site builder.
  Wraps each page in src/pages/ with the shared head, header and footer,
  and writes the finished pages next to src/: index.html, about/index.html, and so on.  Run:  node build.js

  Each page starts with a settings block:
    <!--
    title: About us
    description: One sentence for search results.
    nav: about
    -->
*/
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src', 'pages');
const OUT = __dirname;

// Change these once the open items in README.md are confirmed.
const SITE = {
  name: 'SYNC Foundation',
  url: '', // e.g. 'https://www.syncfoundation.org' once the domain is confirmed
  description:
    'SYNC Foundation is a youth-led South Sudanese organisation that inspires, equips and supports youth and communities to lead sustainable development.',
};

const PILLARS = [
  ['health', 'Community Health', 'heart-pulse', 'Immunization, surveillance, maternal and child health.'],
  ['wash', 'Water, Sanitation & Hygiene', 'droplet', 'Clean water, safe sanitation and hygiene for dignity.'],
  ['food', 'Food Security & Livelihoods', 'sprout', 'Climate-smart farming, savings groups and nutrition.'],
  ['youth', 'Youth Empowerment & Skills', 'users', 'Skills, leadership and civic participation.'],
  ['data', 'Data & Digital Innovation', 'bar-chart', 'Data, digital tools and stronger systems.'],
  ['culture', 'Culture, Arts & Heritage', 'palette', 'Heritage, arts and traditional knowledge.'],
  ['gbv', 'GBV Prevention & Peacebuilding', 'shield-check', 'Prevention, survivor support and peace.'],
];

const NAV = [
  ['home', 'Home', 'index.html'],
  ['about', 'About', 'about.html'],
  ['programs', 'Programs', 'programs.html'],
  ['impact', 'Impact', 'impact.html'],
  ['news', 'News', 'news.html'],
  ['contact', 'Contact', 'contact.html'],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function parse(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^<!--\s*\n([\s\S]*?)\n-->\s*\n/);
  const meta = {};
  if (m) {
    m[1].split('\n').forEach((line) => {
      const i = line.indexOf(':');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    });
  }
  return { meta, body: m ? raw.slice(m[0].length) : raw };
}

function navHtml(current) {
  return NAV.map(([key, label, href]) => {
    const cur = key === current ? ' aria-current="page"' : '';
    if (key !== 'programs') return `          <li><a href="${href}"${cur}>${label}</a></li>`;
    const items = PILLARS.map(
      ([k, l, icon, d]) => `                    <li><a href="programs.html#${k}" class="is-${k}"><span class="sy-icon-tile"><span data-icon="${icon}"></span></span><span class="sy-mega__text"><strong>${esc(l)}</strong><small>${esc(d)}</small></span></a></li>`
    ).join('\n');
    return `          <li class="sy-nav__item--has-menu">
            <a href="${href}"${cur}>${label}</a>
            <button class="sy-nav__toggle" type="button" aria-expanded="false" aria-controls="sy-programs-menu" aria-label="Show the seven program pillars"><span data-icon="chevron-down"></span></button>
            <div class="sy-mega" id="sy-programs-menu">
              <div class="sy-mega__grid">
                <div class="sy-mega__main">
                  <div class="sy-mega__head"><p class="sy-mega__label">Our seven program pillars</p><a class="sy-mega__all" href="programs.html">See all programs <span data-icon="arrow-right"></span></a></div>
                  <ul class="sy-mega__list">
${items}
                  </ul>
                </div>
                <aside class="sy-mega__feature">
                  <div class="sy-mega__feature-body">
                    <p class="sy-eyebrow">One connected approach</p>
                    <h3>Seven pillars, led by young people</h3>
                    <p>Health, water, food, skills, data, culture and protection work together.</p>
                    <div class="sy-btn-row"><a class="sy-pill-btn sy-pill-btn--sm" href="get-involved.html#partner">Partner with us</a><a class="sy-pill-btn sy-pill-btn--sm sy-pill-btn--outline" href="donate.html">Donate</a></div>
                  </div>
                </aside>
              </div>
            </div>
          </li>`;
  }).join('\n');
}

function orgSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: SITE.name,
    alternateName: 'Sustaining Youth, Nature & Communities',
    description: SITE.description,
    foundingDate: '2026-02-03',
    address: { '@type': 'PostalAddress', addressLocality: 'Juba', addressCountry: 'SS' },
    areaServed: { '@type': 'Country', name: 'South Sudan' },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Relief and Rehabilitation Commission (RRC) registration number',
      value: '6257',
    },
  };
  if (SITE.url) data.url = SITE.url;
  return `\n  <script type="application/ld+json">${JSON.stringify(data)}</script>`;
}


// Elements that fade up when they scroll into view (see main.js and the Motion section of styles.css).
const REVEAL = new Set(['sy-section-head', 'sy-ocard', 'sy-camp', 'sy-card', 'sy-vcard', 'sy-media-card', 'sy-involve', 'sy-person', 'sy-soft', 'sy-quote-card', 'sy-impactpanel', 'sy-signup', 'sy-statscard', 'sy-copy', 'sy-faq', 'sy-form-card', 'sy-callout', 'sy-cta', 'sy-pillar__goal', 'sy-tile', 'sy-frameworks', 'sy-steps', 'sy-values', 'sy-facts', 'sy-help__photo', 'sy-faq-photo', 'sy-collage3', 'sy-strip', 'sy-impact', 'sy-contact-list', 'sy-org']);
function addReveal(html) {
  return html.replace(/<(\w+)([^>]*?)class="([^"]*)"([^>]*)>/g, (m, tag, a, cls, b) => {
    if (m.includes('data-reveal')) return m;
    return cls.split(/\s+/).some((c) => REVEAL.has(c)) ? `<${tag}${a}class="${cls}"${b} data-reveal>` : m;
  });
}

function layout({ meta, body }) {
  const title = meta.nav === 'home' ? `${SITE.name} | Sustaining Youth, Nature & Communities` : `${meta.title} | ${SITE.name}`;
  const desc = meta.description || SITE.description;
  return `<!DOCTYPE html>
<html lang="en">
<head>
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
</head>
<body>
  <a class="sy-skip" href="#main">Skip to content</a>

  <div class="sy-topbar">
    <div class="sy-container sy-topbar__inner">
      <span class="sy-topbar__item"><span data-icon="map-pin"></span>Juba, South Sudan</span>
      <span class="sy-topbar__item sy-topbar__item--end"><span data-icon="shield-check"></span>Registered National Organization · RRC Reg. No. 6257</span>
    </div>
  </div>

  <header class="sy-header">
    <div class="sy-container sy-header__inner">
      <a class="sy-logo" href="index.html"><img src="assets/img/logo.jpg" alt="SYNC Foundation: Sustaining Youth, Nature &amp; Communities. Go to home page" width="1080" height="408"></a>
      <nav class="sy-nav" id="sy-nav" aria-label="Main">
        <ul class="sy-nav__list">
${navHtml(meta.nav)}
        </ul>
      </nav>
      <div class="sy-header__actions">
        <a class="sy-pill-btn sy-pill-btn--sm" href="donate.html"${meta.nav === 'donate' ? ' aria-current="page"' : ''}>Donate now</a>
        <button class="sy-menu-btn" type="button" aria-expanded="false" aria-controls="sy-nav" aria-label="Open menu"><span data-icon="menu"></span></button>
      </div>
    </div>
  </header>

  <main id="main">
${addReveal(body.trim())}
  </main>

  <footer class="sy-footer">
    <div class="sy-container">
      <div class="sy-footer__grid">
        <div class="sy-footer__brand">
          <div class="sy-footer__mark"><img src="assets/img/mark.png" alt="" width="52" height="52"></div>
          <p class="sy-footer__name">SYNC Foundation</p>
          <p>Sustaining Youth, Nature &amp; Communities. A youth-led South Sudanese national organisation based in Juba.</p>
          <p class="sy-footer__line"><span data-icon="map-pin"></span>Juba, South Sudan</p>
          <p class="sy-footer__line"><span data-icon="shield-check"></span>RRC Reg. No. 6257</p>
        </div>
        <nav aria-labelledby="ft-org">
          <h2 id="ft-org">Organisation</h2>
          <ul>
            <li><a href="about.html"><span data-icon="info"></span><span>About us</span></a></li>
            <li><a href="about.html#team"><span data-icon="users"></span><span>Team &amp; governance</span></a></li>
            <li><a href="impact.html"><span data-icon="bar-chart"></span><span>Impact</span></a></li>
            <li><a href="news.html"><span data-icon="newspaper"></span><span>News &amp; stories</span></a></li>
            <li><a href="get-involved.html#careers"><span data-icon="briefcase"></span><span>Careers</span></a></li>
          </ul>
        </nav>
        <nav aria-labelledby="ft-prog">
          <h2 id="ft-prog">Programs</h2>
          <ul>
            <li><a href="programs.html#health"><span data-icon="heart-pulse"></span><span>Health</span></a></li>
            <li><a href="programs.html#wash"><span data-icon="droplet"></span><span>WASH</span></a></li>
            <li><a href="programs.html#food"><span data-icon="sprout"></span><span>Food Security</span></a></li>
            <li><a href="programs.html#youth"><span data-icon="users"></span><span>Youth</span></a></li>
            <li><a href="programs.html"><span data-icon="leaf"></span><span>All seven pillars</span></a></li>
          </ul>
        </nav>
        <nav aria-labelledby="ft-inv">
          <h2 id="ft-inv">Get involved</h2>
          <ul>
            <li><a href="get-involved.html#partner"><span data-icon="handshake"></span><span>Partner with us</span></a></li>
            <li><a href="get-involved.html#volunteer"><span data-icon="users"></span><span>Volunteer</span></a></li>
            <li><a href="donate.html"><span data-icon="heart"></span><span>Donate</span></a></li>
            <li><a href="contact.html"><span data-icon="mail"></span><span>Contact</span></a></li>
          </ul>
        </nav>
      </div>
      <div class="sy-footer__legal">
        <p>© <span data-year>2026</span> SYNC Foundation · Registered National Organization, Relief and Rehabilitation Commission (RRC), Republic of South Sudan, Reg. No. 6257 · Juba, South Sudan</p>
        <p><a href="credits.html">Photo credits</a></p>
      </div>
    </div>
  </footer>

  <script src="assets/js/main.js" defer></script>
</body>
</html>
`;
}

// Clean URLs: every page except Home is written to <name>/index.html, so it is served as /<name>/
// with no ".html". Links are rewritten to relative paths (so the site also works in a sub-folder).
function cleanLinks(html, base) {
  return html.replace(/\b(href|src)="([^"]*)"/g, (m, attr, value) => {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(value)) return m;
    const page = value.match(/^([\w-]+)\.html(#[\w-]*)?$/);
    if (page) {
      const target = page[1] === 'index' ? base || './' : `${base}${page[1]}/`;
      return `${attr}="${target}${page[2] || ''}"`;
    }
    if (value.startsWith('assets/')) return `${attr}="${base}${value}"`;
    return m;
  });
}

// Remove the previous build (old .html files and page folders) before writing the new one.
const KEEP = new Set(['src', 'tools', 'assets', 'node_modules', '.git']);
fs.readdirSync(__dirname, { withFileTypes: true }).forEach((e) => {
  if (e.isFile() && e.name.endsWith('.html')) fs.rmSync(path.join(__dirname, e.name));
  if (e.isDirectory() && !KEEP.has(e.name) && fs.existsSync(path.join(__dirname, e.name, 'index.html'))) {
    fs.rmSync(path.join(__dirname, e.name), { recursive: true });
  }
});

const pages = fs.readdirSync(SRC).filter((f) => f.endsWith('.html'));
pages.forEach((f) => {
  const slug = f.replace(/\.html$/, '');
  const home = slug === 'index';
  const html = cleanLinks(layout(parse(path.join(SRC, f))), home ? '' : '../');
  const dir = home ? OUT : path.join(OUT, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('built ' + (home ? '/' : '/' + slug + '/'));
});
