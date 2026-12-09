# SYNC Foundation website

A static website that follows the *SYNC Foundation Brand & Website Guidelines v1.0* (colours, type, leaf shape, `sy-` components, page structure).

## Folders

| Path | What it is |
|---|---|
| `src/pages/*.html` | The content of each page. **Edit these.** |
| `build.js` | Adds the shared head, header (navigation) and footer to every page. |
| `index.html`, `about/`, `programs/` … | The finished website (generated). Each page lives in its own folder as `index.html`, so addresses have no `.html`: `/about/`, `/programs/`. |
| `assets/css/styles.css` | All styles and design tokens (CSS variables from the guidelines). |
| `assets/js/main.js` | Icons (Lucide), mobile menu, Programs dropdown, tabs and form checks. |
| `assets/img/` | SYNC logo (`logo.jpg`), mark and favicons. |
| `assets/img/photos/` | Photographs (WebP), made by `tools/fetch_photos.py`. |
| `tools/fetch_photos.py` | Downloads the open-licence South Sudan photos, crops them and writes the Photo credits page. |

## Making changes

1. Edit a page in `src/pages/`, or the header and footer in `build.js`.
2. Run `node build.js`.
3. Preview it with a local server (clean addresses need one): in VS Code use **Live Server** on the project folder, or run `npx serve .` and open the address it prints.

Don't edit the generated `index.html` files or the page folders directly: the next build overwrites them. Edit `src/pages/` and `build.js` instead.

## Pages

Home, About (including Team & governance), Programs (all seven pillars, with an anchor for each), Impact, News, Get involved (Partner, Volunteer, Careers), Contact, Donate.

## Before launch (open items from the guidelines)

- [x] **Logo:** the real SYNC logo is installed. Ask for the original vector files (SVG/AI/EPS) to replace `logo.jpg` and keep it sharp on large screens.
- [ ] **Photos:** the photographs are open-licence images from South Sudan (credited on the Photo credits page). They are not photos of SYNC's own activities. Replace them with SYNC's own photos, with consent recorded, by dropping WebP files over the same names in `assets/img/photos/`. Never use identifiable photos for the GBV & Protection pillar.
- [ ] **Contact details:** address, phone, email, office hours and social links (`src/pages/contact.html`, then the footer in `build.js`).
- [ ] **Team:** Board names and the five department names (`src/pages/about.html`).
- [ ] **Donations:** bank and mobile-money details and any donor-compliance wording (`src/pages/donate.html`).
- [ ] **Forms:** add `data-endpoint="https://…"` to each `<form>` so messages are sent, using a form service such as Formspree or Netlify Forms, or a WordPress handler. Until then, the forms check what visitors type and then tell them the message was **not** sent.
- [ ] **Domain:** set `SITE.url` in `build.js` once the domain is confirmed.
- [ ] **Impact figures:** add program results only after M&E has verified them.
- [ ] **RRC certificate** expires on 3 February 2027. Update the registration details after it is renewed.

## Hosting

Upload or publish the project folder as it is (for example GitHub Pages, Netlify or any static host). Pages are served at `/about/` and so on; `/about` without the slash also works on these hosts. Links are relative, so the site also works when published in a sub-folder.
