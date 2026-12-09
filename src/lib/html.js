/* Small helpers shared by the layout and the partials. */

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// An icon placeholder. assets/js (icons module) swaps it for an inline SVG in the browser.
const icon = (name) => `<span data-icon="${name}"></span>`;

// A pill button. kind: '' (gold), 'outline', 'deep', 'light'. size: '' or 'sm'.
const pill = (label, href, { kind = '', size = '', arrow = false } = {}) => {
  const cls = ['sy-pill-btn', kind && `sy-pill-btn--${kind}`, size && `sy-pill-btn--${size}`].filter(Boolean).join(' ');
  return `<a class="${cls}" href="${href}">${esc(label)}${arrow ? ' ' + icon('arrow-right') : ''}</a>`;
};

// A text link with an arrow.
const arrowLink = (label, href) => `<a class="sy-link-arrow" href="${href}">${esc(label)} ${icon('arrow-right')}</a>`;

// Indent a block of lines (keeps the generated HTML readable).
const indent = (text, spaces) => text.split('\n').map((l) => (l ? ' '.repeat(spaces) + l : l)).join('\n');

/* Clean URLs. Pages other than Home are written to <name>/index.html and served at /<name>/.
   Links written as "about.html#team" in the source become "../about/#team" (relative, so the
   site also works in a sub-folder), and "assets/..." gets the right prefix for the page depth. */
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

module.exports = { esc, icon, pill, arrowLink, indent, cleanLinks };
