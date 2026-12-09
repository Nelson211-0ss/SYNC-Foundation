# SYNC Foundation website

A static website built from the *SYNC Foundation Brand & Website Guidelines v1.0*. Content lives in small data files and page files; a build script assembles the finished site. Every fact or repeated block is written **once**.

## How it is organised

| Path | What it holds |
|---|---|
| `src/pages/*.html` | One file per page: a settings block, then the page's own content. Repeated blocks are written as `{{tokens}}`. |
| `src/data/site.js` | Site-wide facts: name, location, **registration details**, main menu, footer links. |
| `src/data/pillars.js` | The seven program pillars (names, goals, focus areas, photos and the short card texts used on other pages). |
| `src/data/content.js` | Values, frameworks, hero slides, FAQ, news, forms, call-to-action banners and other shared lists. |
| `src/lib/` | The page frame (`layout.js`), generators for repeated blocks (`partials.js`), the token renderer and helpers. |
| `src/css/*.css` | Styles, one module per area (tokens, base, typography, layout, buttons, ... motion). |
| `src/js/*.js` | Scripts, one module per feature (icons, header and menus, forms, motion, hero slider). |
| `tools/fetch_photos.py` | Downloads the open-licence South Sudan photos, crops them and writes the Photo credits page. |
| `index.html`, `about/`, `programs/` ... | **Generated.** The finished site. Each page sits in its own folder so addresses have no `.html`. |
| `assets/` | Generated `css/styles.css` and `js/main.js`, plus the logo and photos in `img/`. |

Never edit the generated files (`index.html`, the page folders, `assets/css/styles.css`, `assets/js/main.js`): the next build overwrites them.

## Everyday tasks

1. Edit a file in `src/`.
2. Run `node build.js` (or `npm run build`).
3. Preview with a local server, because clean addresses need one: use VS Code **Live Server** on the project folder, or run `npm start` (`npx serve .`).

| To change... | Edit |
|---|---|
| The registration number or any site fact | `src/data/site.js` (used as `{{reg.number}}`, `{{site.location}}` and so on) |
| A pillar's text, focus areas or photo | `src/data/pillars.js` |
| The hero slides | `slides` in `src/data/content.js` |
| Values, FAQ, news, forms, call-to-action banners | `src/data/content.js` |
| Menu or footer links | `src/data/site.js` |
| The look of one area | the matching module in `src/css/` |

### Page settings block

```
<!--
title: About us                  browser title
crumb: About                     breadcrumb label (defaults to the title)
description: ...                 search-result text
nav: about                       which menu item is current
banner: banner-about             photo in assets/img/photos (omit for a plain banner)
eyebrow: About SYNC Foundation   small label above the heading
heading: Youth-led, community-first
lead: One or two sentences.
hero-extra: pillar-nav           optional extra block inside the banner
-->
```

The home page leaves out `heading` because it has its own hero slider.

### Blocks you can place with `{{...}}`

`{{values}}` `{{stats}}` `{{frameworks}}` `{{reg-table}}` `{{board}}` `{{org-chart}}` `{{faq}}` `{{news}}` `{{pillar-sections}}` `{{pillar-cards report}}` `{{pillar-cards gift}}` `{{help-cards}}` `{{support-cards}}` `{{ticker}}` `{{hero-slider}}` `{{strip}}` `{{mosaic}}` `{{newsletter}}` `{{form partner|volunteer|contact}}` `{{cta involved|pillar}}`. See `src/lib/partials.js`.

## Before launch (open items from the guidelines)

- [ ] **Logo:** the real SYNC logo is installed. Ask for the original vector files (SVG/AI/EPS) to keep it sharp on large screens.
- [ ] **Photos:** the photographs are open-licence images from South Sudan (credited on the Photo credits page). They are not photos of SYNC's own activities. Replace them with SYNC's own photos, with consent recorded, by dropping WebP files over the same names in `assets/img/photos/`. Never use identifiable photos for the GBV & Protection pillar.
- [ ] **Contact details:** address, phone, email, office hours and social links (`src/pages/contact.html`).
- [ ] **Team:** Board roles (`boardRoles`) and the number of departments (`departmentCount`) in `src/data/content.js`; department names in `orgChart` in `src/lib/partials.js`.
- [ ] **Donations:** bank and mobile-money details and any donor-compliance wording (`src/pages/donate.html`).
- [ ] **Forms:** add `data-endpoint="https://..."` to each `<form>` (in `form()` in `src/lib/partials.js`) so messages are sent, using a form service such as Formspree or Netlify Forms. Until then, the forms check what visitors type and then tell them the message was **not** sent.
- [ ] **Domain:** set `url` in `src/data/site.js` once the domain is confirmed.
- [ ] **Impact figures:** add program results only after M&E has verified them.
- [ ] **RRC certificate** expires on 3 February 2027. Update `reg` in `src/data/site.js` after it is renewed.

## Hosting

Publish the project folder as it is (GitHub Pages, Netlify or any static host). Pages are served at `/about/` and so on; `/about` without the slash also works on these hosts. Links are relative, so the site also works in a sub-folder.
