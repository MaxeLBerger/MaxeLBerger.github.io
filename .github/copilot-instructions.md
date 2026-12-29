# GitHub Copilot Instructions for MaxeLBerger.github.io

## Overview

Personal portfolio site for Maximilian Haak, fullstack web developer and AI specialist from Bruckmühl/Rosenheim. Static site (HTML + CSS + vanilla JavaScript), deployed to GitHub Pages.

**Live:** [maximilianhaak.de](https://maximilianhaak.de)

## Architecture

Plain static site, **no build step**, no submodules, no frameworks.

```
.
├── index.html              # Homepage 
├── impressum.html          # Legal info
├── datenschutz.html        # Privacy policy
├── assets/
│   ├── css/
│   │   └── main.css        # Stylesheet (design tokens, light and dark)
│   ├── js/
│   │   └── main.js         # Projects, colour scheme, i18n, contact form
│   └── img/                # Backgrounds, favicons, icons, profile, projects, screenshots
├── projects/               # Project detail pages (10 files)
│   ├── main.css            # Project-page-specific styles
│   ├── aicaptain.html      albert.html            coha.html
│   ├── danielbrecheis.html e46-studio.html        imkerei-feuerstein.html
│   ├── jkentertainment.html kayaseeds.html        shookroko.html
│   └── soundoflvke.html
├── docs/                   # architecture / development / deployment guides
├── tools/                  # Local dev tooling (NOT deployed)
└── .github/workflows/
    └── deploy.yml          # Two-job validate and deploy to GitHub Pages
```

## Writing rule that applies to every file

**Never use an em dash (U+2014) or an en dash (U+2013)**, in any file type: HTML, CSS, JS, comments, i18n strings,
Markdown, commit messages. Use a colon, comma, parentheses, semicolon or a separate sentence instead. Plain hyphens
in compound words and numeric ranges (`2-4 Wochen`, `1-8 Seiten`) are fine. When you copy text from an old file or
an external source that contains one, replace it while copying. The `.githooks/pre-commit` hook
enforces this; a fresh clone enables it with `git config core.hooksPath .githooks` (see
[docs/development.md](../docs/development.md)).

## Tech Stack

- **HTML5 / CSS3 / vanilla JavaScript (ES6+)**: no React, no Vue, no bundler
- **Animations**: plain CSS on `transform`/`opacity`, no animation library
- **Inter**: served locally from assets/fonts/InterVariable-subset.woff2 (SIL OFL, subset, see assets/fonts/Inter-SOURCE.txt)
- **i18n**: custom DE/EN dictionary in [assets/js/main.js](../assets/js/main.js) (DE is default)
- **Hosting**: GitHub Pages with custom domain (`CNAME` → `maximilianhaak.de`)

## Core Architectural Concepts

### Homepage hero

The owner chose this version on 29 December 2026. Text left, cut-out portrait (`maxlerseite_no_bg.webp`) in a blue circle right, stacked
on phones. The order is greeting, name as `h1`, `.claim`, `.bio`, contact button with phone number and social links, `.price-hint`,
client logos. Do not add gradient text, credibility badges or a second pill button.

### Projects and the mountains

`#work` holds one `<article>` per project: a card button plus a native `<dialog>` with the details. Three articles carry
`data-featured` and show at first; "Alle Projekte" opens the full list with filters on `data-kind` (`customers`, `own`).

Behind them `.landscape` draws the view south from Rosenheim as SVG (`assets/img/backgrounds/rosenheim.svg`, terrain credits in
`impressum.html`). Everything in it is painted with `currentColor` and the variables `--land`, `--sky`, `--ice` and `--pines`,
so one custom property recolours the whole range:

- Pointing at or focusing a card sets `--land` through the `#projects:has(...)` rules in `main.css`.
- Touch screens in the one-column layout have no hover. There `colourMountains()` in `main.js` marks the card nearest the middle
  of the screen as `.current`, and `#projects` gets `.by-scroll` so a sticky touch hover cannot win.

A new project joins one of the four colour groups by adding the class of its `.cover` to the matching rule.

### Client projects

`Daniel Brecheis`: [projects/danielbrecheis.html](../projects/danielbrecheis.html) stays unlinked, `noindex` and out of `sitemap.xml`
until the client's site is live.

`Imkerei Feuerstein` is shown as an **MVP**, not as a finished shop. Verified state (September 2026): an Astro 4 site,
statically generated, 122 pages (19 page types plus 103 product pages), 103 products in 9 categories with search,
filters, sorting and a browser-side cart, a gallery of 128 images in 13 topics, 45 FAQ entries, built January to
March 2026. The contact, guestbook and order forms are finished in the front end but have no server connection, so
no real orders are possible; the new site is not live on the client's domain yet. The dialog and
[projects/imkerei-feuerstein.html](../projects/imkerei-feuerstein.html) link to the Vercel demo with "Demo ansehen". Do not claim a finished online shop, an ordering function, live operation, sales, visitor numbers or
revenue, do not write "seit 1982" (the verified wording is "seit über 40 Jahren"), and it is built with Astro, not
Next.js or React. The screenshot `assets/img/projects/imkerei-feuerstein.webp` is the demo's home page hero, chosen by the site owner:
it shows the client himself, Robert Feuerstein, and the demo's own "seit 1982" badge. Never use a screenshot that
shows names from the guestbook or testimonials.

### Price and scope

`#preis` shows the starting price and what it covers. The owner confirmed the amount on 29 December 2026. It appears in the
hero and in `#preis`: change the inline German text and the `price` key in both dictionaries together. Do not add further
packages or prices without an explicit request.

### Tech stack

`#skills` shows three rows ("Web, 3D & Games", "KI & Agents", "Sprachen & Tools"). The owner chose these entries and their order in
September 2026, so keep them. All other tools sit in the fold-out "Außerdem im Einsatz". Logos in `assets/img/tech/` are the brands'
originals; one-colour marks are CSS masks. Replace a logo only with a sanitized SVG that keeps a viewBox.

### Theming

`data-color-scheme` on `<html>` is `light` (default) or `dark`, set by `#themeToggle`. `data-project-theme` only colours the detail
pages and never changes at runtime.

### i18n

All user-visible text uses `data-i18n="key"` attributes. The dictionary lives in `translations.de` and `translations.en` inside [main.js](../assets/js/main.js). On load and on language toggle, `translate()` overwrites the inline HTML text.

**Critical:** when changing visible text, update **both** the inline HTML default **and** the matching key in both language objects, or the JS will overwrite your HTML change on next load.

Language-neutral technology, product, and tool names in `.stack-item` / `.stack-chip` / `.tech-badge` labels stay inline as brand
labels. Keep i18n keys for surrounding headings, descriptions, and copy that changes between DE and EN.

Language is persisted in `localStorage('lang')`.

### Performance gates

- **No blurred or endlessly animated layers** over large areas. They once made rendering so expensive that nothing below the hero
    was painted. The river glints are small and pause off screen.
- **Fonts** are served locally and there is no animation library. There is no cookie banner or third-party runtime import.
- **Contact location** uses a lightweight external Google Maps link card, not an embedded iframe. Do not reintroduce a
    map iframe on the homepage unless there is a strong product reason and it remains opt-in/lazy.

### Contact form

The form prepares a mailto draft locally. It does not submit to a server or a form provider.
The button says "E-Mail vorbereiten" and explains that the visitor sends it in their mail application.
Do not add a form backend without updating the privacy notice.


## Deployment

[.github/workflows/deploy.yml](workflows/deploy.yml): two jobs, `build` ("Validate and assemble") and `deploy`
("Deploy to GitHub Pages"). The workflow also runs on pull requests, where `build` validates but nothing is
uploaded or deployed.

`build`:

1. Checkout
2. **Validation 1:** required entry points exist (`index.html`, `assets/css/main.css`, `assets/js/main.js`,
   `CNAME`, `impressum.html`, `datenschutz.html`)
3. **Validation 2:** no shipped image, video or SVG under `assets/` and `projects/` exceeds `MAX_ASSET_KB`
   (currently 600 KB)
4. Assemble `dist/`: `*.html`, `CNAME`, `robots.txt`, `sitemap.xml`, `assets/`, `projects/`, plus `.nojekyll`
5. **Validation 3:** every `src=` and `href=` in the assembled HTML resolves to a file that exists in `dist/`
   (external schemes and pure `#fragment` links are skipped)
6. Build size report into the job summary
7. Upload as Pages artifact (skipped on pull requests)

`deploy` (needs `build`, skipped on pull requests): deploys to the `github-pages` environment and appends a
deployment summary.

Any of the three validations failing blocks the deploy. Push to `main` goes live in about 1 to 2 minutes.
There is **no build step** for the site itself and **no matrix**.

## Coding Guidelines

### General

- Keep it simple, vanilla HTML/CSS/JS only
- Mobile-first responsive design
- Optimize images: WebP preferred, target <300 KB each
- Asset paths must match the exact on-disk filename casing; GitHub Pages is case-sensitive even if local Windows dev is not
- Use semantic HTML and ARIA where appropriate
- No `console.log` in production code
- No inline `style="..."` for state changes, use CSS classes (`.is-success`, `.is-error`, `.active`, etc.)

### CSS

- Use CSS custom properties from `:root` (design tokens)
- Accent colours of detail pages go under `[data-project-theme="..."]` in `projects/main.css`
- Light is the default; dark overrides go under `[data-color-scheme="dark"]`
- Mobile-first media queries

### JavaScript

- ES6+ (const/let, arrow functions, template literals, optional chaining)
- Wrap all module-level code in the existing IIFE in `assets/js/main.js`
- Cache DOM lookups; prefer event delegation
- Use `IntersectionObserver` to gate scroll-driven work
- Use `transitionend` / `animationend` instead of `setTimeout` magic numbers

### i18n

When adding or changing visible text:

1. Set `data-i18n="section.key"` and put the German text inline in HTML
2. Add the same key to both `translations.de` and `translations.en` in `assets/js/main.js`

## Files NOT Tracked in Git

See [.gitignore](../.gitignore). Important exclusions:

- `node_modules/`, `dist/`, `build/` (build output)
- `.env*` (secrets)
- `.vscode/`, `.idea/` (IDE)
- Internal planning markdowns (`ANIMATION_PLAN.md`, `LLM_REFACTORING_PLAN.md`, etc.)
- `diff.txt`, `git_log_output.txt` (debug dumps)
- `desktop.ini` (Windows folder metadata)
- `.github/agents/`, `.github/instructions/`, `.github/skills/` (local Copilot config)

## Common Tasks

### Add a new project

Follow the steps in [docs/development.md](../docs/development.md#add-a-new-project).



### Update an image

- Always optimize first (WebP, <300 KB target)
- Update the `<img src>` reference in `index.html` and any project detail page
- Delete the old image from `assets/img/projects/`

### Change a translation

- Update both the inline HTML default and both language objects in `assets/js/main.js`

## Local Development

```powershell
python -m http.server 8000
# or
npx serve .
```

Open http://localhost:8000.

## What NOT to Do

- ❌ Don't introduce a build tool (Webpack, Vite and so on); the site is intentionally buildless
- ❌ Don't add inline `style="..."` for hover/active/state styling
- ❌ Don't commit images >500 KB
- ❌ Don't add new top-level documentation files: extend this file or `README.md` instead
- ❌ Don't use `setTimeout` to wait for CSS transitions: use `transitionend`
- ❌ Don't query the DOM inside animation frames or mousemove handlers: cache references
- ❌ Don't add tracking, analytics, or third-party scripts without updating `datenschutz.html`
- ❌ Don't use an em dash or en dash anywhere, in any file
- ❌ Don't reintroduce decorative layers: glow orbs, grid overlays, blur filters, endless keyframe animations
- ❌ Don't bring back the navbar color picker or the locked customer-projects tab
- ❌ Don't publish a photo of the E46 without retouching the number plate in every image size

---

**Last updated:** September 2026
