/* Replaces {{tokens}} in a page.
     {{site.location}}  {{reg.number}}   a fact from src/data/site.js (written as plain text)
     {{values}}  {{form partner}}        a partial from src/lib/partials.js, with optional arguments
   A partial may itself contain tokens (for example in FAQ answers); they are resolved too. */
const site = require('../data/site');
const partials = require('./partials');
const { esc } = require('./html');

const roots = { site, reg: site.reg };

function lookup(path) {
  const [first, ...rest] = path.split('.');
  let value = roots[first];
  for (const key of rest) value = value == null ? value : value[key];
  if (value == null || typeof value === 'object') throw new Error(`Unknown token: {{${path}}}`);
  return esc(value);
}

function render(html) {
  const token = /\{\{\s*([\w.-]+)([^}]*)\}\}/g;
  for (let pass = 0; pass < 4 && token.test(html); pass++) {
    token.lastIndex = 0;
    html = html.replace(token, (m, name, rest) => {
      if (name.includes('.')) return lookup(name);
      const partial = partials[name];
      if (!partial) throw new Error(`Unknown partial: {{${name}}}`);
      return partial(rest.trim() ? rest.trim().split(/\s+/) : []);
    });
    token.lastIndex = 0;
  }
  return html;
}

module.exports = { render };
