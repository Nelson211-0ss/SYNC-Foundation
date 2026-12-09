/* Partials: generators for blocks that appear more than once, or that are lists of similar items.
   In a page, write {{name}} or {{name argument}}. Each partial returns an HTML string.
   Text comes from src/data, so a fact is written in one place only. */
const site = require('../data/site');
const pillars = require('../data/pillars');
const content = require('../data/content');
const { esc, icon, pill, arrowLink } = require('./html');

const byId = (id) => pillars.find((p) => p.id === id);
const join = (items) => items.join('\n');
const pad2 = (n) => String(n).padStart(2, '0');
const photo = (file, alt, w, h, cls = '') =>
  `<img ${cls ? `class="${cls}" ` : ''}src="assets/img/photos/${file}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy">`;
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];

/* ---------- Forms ---------- */

function field(prefix, f) {
  const id = `${prefix}-${f.id || f.name}`;
  const message = f.required || f.error;
  const label = `<label for="${id}">${esc(f.label)}${f.required ? ' <span class="sy-req" aria-hidden="true">*</span>' : ''}</label>`;
  if (f.select) {
    const options = f.select.map((o) => `<option>${esc(o)}</option>`).join('');
    return `<div class="sy-field">\n  ${label}\n  <select id="${id}" name="${f.name}">${options}</select>\n</div>`;
  }
  const described = [f.help && `${id}-help`, `${id}-err`].filter(Boolean).join(' ');
  const common = `id="${id}" name="${f.name}"${f.required ? ' required' : ''}${message ? ` data-error="${esc(message)}"` : ''} aria-describedby="${described}"`;
  const control = f.area
    ? `<textarea ${common}></textarea>`
    : `<input ${common} type="${f.type || 'text'}"${f.auto ? ` autocomplete="${f.auto}"` : ''}>`;
  const help = f.help ? `\n  <p class="sy-field__help" id="${id}-help">${esc(f.help)}</p>` : '';
  return `<div class="sy-field">\n  ${label}\n  ${control}${help}\n  <p class="sy-field__error" id="${id}-err" aria-live="polite"></p>\n</div>`;
}

function form(key) {
  const f = content.forms[key];
  if (!f) throw new Error(`Unknown form: ${key}`);
  const rows = f.rows.map((r) =>
    Array.isArray(r) ? `<div class="sy-form__row">\n${join(r.map((x) => field(f.prefix, x)))}\n</div>` : field(f.prefix, r)
  );
  const choices = f.choices
    ? `<fieldset class="sy-field">\n  <legend>${esc(f.choices.legend)}</legend>\n${join(
        f.choices.options.map(([v, l]) => `  <label class="sy-choice"><input type="checkbox" name="${f.choices.name}" value="${esc(v)}"> ${esc(l)}</label>`)
      )}\n</fieldset>`
    : '';
  return `<div class="sy-form-card">
  <h3>${esc(f.title)}</h3>
  <form class="sy-form" data-sy-form novalidate>
    <input type="hidden" name="form" value="${key}">
${join([...rows, choices].filter(Boolean))}
    <div class="sy-form__status" role="status" tabindex="-1" hidden></div>
    <div><button class="sy-btn sy-btn--primary" type="submit">${esc(f.submit)}</button></div>
  </form>
</div>`;
}

const newsletter = () => `<div class="sy-signup sy-mt-12">
  <div>
    <h2>Thanks to our partners and supporters</h2>
    <p>Join our email list for news from ${esc(site.name)} and the communities we work with.</p>
  </div>
  <form data-sy-form novalidate>
    <input type="hidden" name="form" value="newsletter">
    <label for="n-email">Your email address</label>
    <div class="sy-signup__row">
      <input id="n-email" name="email" type="email" autocomplete="email" required data-error="Enter a full email address, like name@example.org" aria-describedby="n-email-err">
      <button class="sy-pill-btn" type="submit">Subscribe</button>
    </div>
    <div class="sy-field"><p class="sy-field__error" id="n-email-err" aria-live="polite"></p></div>
    <div class="sy-form__status" role="status" tabindex="-1" hidden></div>
  </form>
</div>`;

/* ---------- Pillars ---------- */

const pillarCard = (p, kind) => {
  const d = p[kind];
  const tag = kind === 'report' ? `<span class="sy-tag">${esc(p.tag)}</span>` : '';
  return `<article class="sy-card sy-card--program is-${p.id}">${`<span class="sy-icon-tile">${icon(p.icon)}</span>`}${tag}<h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></article>`;
};

const pillarSection = (p, i) => `<article class="sy-pillar is-${p.id}" id="${p.id}" aria-labelledby="p${i + 1}">
  <div>
    <div class="sy-pillar__head">
      <span class="sy-icon-tile sy-icon-tile--lg">${icon(p.icon)}</span>
      <div><p class="sy-eyebrow">Pillar ${pad2(i + 1)} · ${esc(p.tag)}</p><h2 id="p${i + 1}">${esc(p.title)}</h2></div>
    </div>
    <div class="sy-pillar__goal"><p class="sy-lead">${esc(p.goal)}</p></div>
    <h3>Focus areas</h3>
    <ul class="sy-focus">
${join(p.focus.map((f) => `      <li>${esc(f)}</li>`))}
    </ul>
  </div>
  <figure class="sy-figure">
    ${photo(p.photo, p.alt, 1200, 900, 'sy-pillar__img')}${p.note ? `\n    <figcaption class="sy-caption">${esc(p.note)}</figcaption>` : ''}
  </figure>
</article>`;

const supportCard = (p) => `<article class="sy-camp is-${p.id}">
  <div class="sy-camp__media">${photo(p.support.photo, p.support.alt, 1000, 700)}<span class="sy-camp__badge">${icon(p.icon)}</span></div>
  <div class="sy-camp__body">
    <span class="sy-tag">${esc(p.tag)}</span>
    <h3>${esc(p.support.title)}</h3>
    <p>${esc(p.support.text)}</p>
    <div class="sy-camp__foot">${pill('Donate now', 'donate.html', { size: 'sm' })}<a class="sy-link-arrow" href="programs.html#${p.id}">Learn more</a></div>
  </div>
</article>`;

const tickerList = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>
${join(pillars.map((p) => `  <li class="is-${p.id}">${icon(p.icon)}${esc(p.tag)}</li>`))}
</ul>`;

/* ---------- Home page ---------- */

function heroSlider() {
  const slides = content.slides;
  const title = (t) => esc(t).replace(/\*(.+?)\*/, '<span class="sy-scribble">$1</span>');
  const slide = (s, i) => {
    const heading = i === 0 ? 'h1' : 'h2';
    return `<div class="sy-slide${i === 0 ? ' is-active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}"${i === 0 ? '' : ' aria-hidden="true"'}>
  <img class="sy-slide__bg" src="assets/img/photos/${s.img}.webp" alt="${esc(s.alt)}" width="1920" height="960" style="object-position: ${s.pos}"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>
  <div class="sy-container">
    <p class="sy-eyebrow">${esc(s.eyebrow)}</p>
    <${heading} class="sy-display"${i === 0 ? ' id="hero-title"' : ''}>${title(s.title)}</${heading}>
    <p class="sy-hero3__lead">${esc(s.lead)}</p>
    <div class="sy-btn-row">
      ${pill(s.primary[0], s.primary[1])}
      ${pill(s.secondary[0], s.secondary[1], { kind: 'outline', arrow: true })}
    </div>
  </div>
</div>`;
  };
  const dots = slides.map((_, i) => `<li><button class="sy-dot-btn" type="button" aria-label="Go to slide ${i + 1}"${i === 0 ? ' aria-current="true"' : ''}></button></li>`);
  return `<section class="sy-hero3 sy-slider" data-slider aria-roledescription="carousel" aria-label="Our work" aria-labelledby="hero-title">
  <div class="sy-slides" aria-live="off">
${join(slides.map(slide))}
  </div>
  <div class="sy-floaters" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="sy-slider__ui">
    <div class="sy-container sy-slider__row">
      <div class="sy-slider__left">
        <ul class="sy-pager">
${join(dots)}
        </ul>
        <p class="sy-slider__count" aria-hidden="true"><span data-now>01</span> / ${pad2(slides.length)}</p>
      </div>
      <div class="sy-slider__ctrl">
        <button class="sy-arrow" type="button" data-pause aria-label="Pause slideshow">${icon('pause')}</button>
        <button class="sy-arrow sy-arrow--nav" type="button" data-prev aria-label="Previous slide">${icon('chevron-left')}</button>
        <button class="sy-arrow sy-arrow--nav" type="button" data-next aria-label="Next slide">${icon('chevron-right')}</button>
      </div>
    </div>
  </div>
</section>`;
}

const strip = () =>
  `<div class="sy-strip">\n${join(content.strip.map((s) => '  ' + photo(s.file, s.alt, 640, 640)))}\n</div>`;

// The same four photos, in a different order, with no alt text (decorative).
const mosaic = () =>
  `<div class="sy-mosaic" aria-hidden="true">\n${join([2, 0, 3, 1].map((i) => '  ' + photo(content.strip[i].file, '', 640, 640)))}\n</div>`;

/* ---------- About, Impact, News ---------- */

const values = () => `<div class="sy-vcards">
${join(content.values.map((v, i) => `  <div class="sy-vcard"><div class="sy-vcard__num">${i + 1}</div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div>`))}
</div>`;

const stats = () => `<div class="sy-statscard">
${join(content.stats(site).map((s) => `  <div><strong data-countup>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`))}
</div>`;

const frameworks = () => `<ul class="sy-frameworks sy-mt-8">
${join(content.frameworks.map((f) => `  <li>${icon(f.icon)}${esc(f.label)}</li>`))}
</ul>`;

const regTable = () => {
  const r = site.reg;
  const rows = [
    ['Status', r.status], ['Registered with', r.body], ['Registration no.', r.number],
    ['Legal basis', r.act], ['Registered on', r.date], ['Head office', site.location],
  ];
  return `<table class="sy-facts">
  <caption class="sy-visually-hidden">Registration details</caption>
  <tbody>
${join(rows.map(([k, v]) => `    <tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`))}
  </tbody>
</table>`;
};

const board = () => `<div class="sy-grid sy-grid--4 sy-mt-8">
${join(content.boardRoles.map((r) => `  <div class="sy-person"><div class="sy-person__avatar">${icon('user')}</div><h3>${esc(r)}</h3><p>Name to be announced</p></div>`))}
</div>`;

const orgChart = () => {
  const n = content.departmentCount;
  return `<div class="sy-org sy-mt-8" role="img" aria-label="Organisation chart: the Board of Directors oversees the Executive Director, who leads ${words[n]} departments and units.">
  <div class="sy-org__node sy-org__node--top">Board of Directors</div>
  <div class="sy-org__node sy-org__node--ed">Executive Director</div>
  <div class="sy-org__units">
${join(Array.from({ length: n }, (_, i) => `    <div class="sy-org__unit">Department / unit ${i + 1}</div>`))}
  </div>
</div>`;
};

const news = () => {
  const card = (n) => {
    const m = n.media;
    const media = m.brand
      ? `<div class="sy-media-card__brand"><img src="assets/img/mark.png" alt="" width="96" height="96"></div>`
      : photo(m.photo, m.alt, m.width, m.height);
    return `<article class="sy-media-card" id="${n.id}">
  ${media}
  <div class="sy-media-card__body">
    <div class="sy-media-card__meta"><span class="sy-tag is-data">${esc(n.tag)}</span><span>${icon('calendar')}${esc(n.date)}</span></div>
    <h2 class="sy-h-card">${esc(n.title)}</h2>
    <p>${esc(n.text)}</p>
  </div>
</article>`;
  };
  return `<div class="sy-grid sy-grid--3">
${join(content.news.map(card))}
<div class="sy-media-card sy-media-card--soon">
  <span class="sy-icon-tile is-food">${icon('sprout')}</span>
  <h2 class="sy-h-card">Field stories coming soon</h2>
  <p>Stories from the communities we work with will appear here as our programs grow.</p>
  ${arrowLink('Share a story idea', 'contact.html')}
</div>
</div>`;
};

const faq = () => `<div class="sy-faq">
${join(content.faq.map((f, i) => `  <details${i === 0 ? ' open' : ''}>
    <summary>${esc(f.q)}</summary>
    <div><p>${f.html ? f.a : esc(f.a)}</p></div>
  </details>`))}
</div>`;

/* ---------- Calls to action ---------- */

function cta(key) {
  const c = content.ctas[key];
  if (!c) throw new Error(`Unknown cta: ${key}`);
  return `<section class="sy-section sy-section--tight" aria-labelledby="cta-title">
  <div class="sy-container">
    <div class="sy-banner">
      <div>
        <p class="sy-eyebrow">${esc(c.eyebrow)}</p>
        <h2 id="cta-title">${esc(c.title)}</h2>
        <p>${esc(c.text)}</p>
      </div>
      <div class="sy-btn-row">
        ${pill(c.primary[0], c.primary[1], { arrow: true })}
        ${pill(c.secondary[0], c.secondary[1], { kind: 'outline' })}
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- Page-hero extras (set with "hero-extra:" in a page header) ---------- */

const pillarNav = () => `<nav class="sy-pillar-nav sy-mt-8" aria-label="Jump to a pillar">
${join(pillars.map((p) => `  <a class="sy-tag is-${p.id}" href="#${p.id}">${esc(p.tag)}</a>`))}
</nav>`;

const involveNav = () => `<div class="sy-btn-row sy-mt-8">
  <a class="sy-btn sy-btn--primary" href="#partner">Partner with us</a>
  <a class="sy-btn sy-btn--secondary" href="#volunteer">Volunteer</a>
  <a class="sy-btn sy-btn--secondary" href="#careers">Careers</a>
</div>`;

module.exports = {
  // forms
  form: (args) => form(args[0]),
  newsletter,
  // pillars
  'pillar-sections': () => join(pillars.map(pillarSection)),
  'pillar-cards': (args) => `<div class="sy-grid sy-grid--3">\n${join(pillars.filter((p) => p[args[0]]).map((p) => pillarCard(p, args[0])))}\n</div>`,
  'help-cards': () =>
    `<div class="sy-help__cards sy-help__cards--wide">\n${join(
      pillars.filter((p) => p.home).map((p) => `  <a class="sy-ocard is-${p.id}" href="programs.html#${p.id}">${icon(p.icon)}<h3>${esc(p.home.title)}</h3><p>${esc(p.home.text)}</p></a>`)
    )}\n</div>`,
  'support-cards': () => `<div class="sy-grid sy-grid--3">\n${join(content.supportOrder.map(byId).map(supportCard))}\n</div>`,
  ticker: () => `<div class="sy-ticker-wrap">
  <div class="sy-ticker" role="group" aria-label="Our ${words[pillars.length]} program pillars">
    <div class="sy-ticker__track">
${tickerList(false)}
${tickerList(true)}
    </div>
  </div>
</div>`,
  'pillar-nav': pillarNav,
  // home
  'hero-slider': heroSlider,
  strip,
  mosaic,
  // about / impact / news
  values,
  stats,
  frameworks,
  'reg-table': regTable,
  board,
  'org-chart': orgChart,
  news,
  faq,
  cta: (args) => cta(args[0]),
  'involve-nav': involveNav,
};
