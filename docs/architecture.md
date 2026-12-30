# Architecture

Static portfolio site. **No build step** for local work, no submodules, no frameworks.
Plain HTML + CSS + vanilla JavaScript (ES6+), deployed to GitHub Pages. The deploy
workflow only minifies the copied CSS/JS (see [deployment.md](deployment.md)).

## File Layout

```
.
├── index.html              Homepage: hero, projects, about, stack, services, contact
├── impressum.html          Legal info
├── datenschutz.html        Privacy policy
├── CNAME                   maximilianhaak.de
├── projects/               Project detail pages (one HTML per project)
│   └── main.css            Detail-page-specific styles
├── assets/                    Static assets (images only)
│   ├── backgrounds/        Hero backgrounds (WebP)
│   ├── favicons/           Site favicon
│   ├── icons/              Tech-stack icons (PNG/WebP)
│   ├── profile/            Portrait photos
│   ├── projects/           Project hero images (WebP)
│   └── screenshots/        Project screenshots
├── assets/
│   ├── css/main.css        Main stylesheet (all components of homepage and legal pages)
│   ├── js/main.js          All JS (single IIFE, shared by all pages)
│   └── img/                Static assets (images only)
├── tools/                  Local dev tooling (NOT deployed)
├── docs/                   This folder
└── .github/workflows/      CI: deploy.yml
```

## Key Concepts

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

### Theming

`data-color-scheme` on `<html>` is `light` (default) or `dark`, switched by `#themeToggle` and stored in
`localStorage('color-scheme')`. A small inline script in every page head applies a stored `dark` before the first paint.
`data-project-theme` only sets the accent colours of a project detail page (`projects/main.css`) and never changes at runtime.

### i18n

All user-visible text uses `data-i18n="key"` attributes. The dictionary lives in
`translations.de` and `translations.en` inside [assets/js/main.js](../assets/js/main.js).

**Critical:** When changing visible text, update **both** the inline HTML
default **and** the matching key in both language objects. Otherwise the JS
overwrites your HTML change on next page load.

Language is persisted in `localStorage('lang')`.

### Performance gates

- The mountains are static SVG. Motion is limited to a CSS scroll-driven shift and the river glints, which only run while visible
  (`IntersectionObserver`). `prefers-reduced-motion` turns all of it off.
- Card covers use `srcset` with the `-800` / `-1200` variants from `tools/responsive-images.py` and load lazily.
- **Inter** ships as a Latin subset (`InterVariable-subset.woff2`, 114 KB instead of 344 KB).
- Measure scroll and idle cost before and after visual changes:
  `node tools/perf-bench/bench.mjs --url <local server> --throttle 4`.

### Price and scope

`#preis` shows the starting price and what it covers. The owner confirmed the amount on 29 December 2026. It appears in the
hero and in `#preis`: change the inline German text and the `price` key in both dictionaries together. Do not add further
packages or prices without an explicit request.

### Contact form

The form prepares a `mailto:` draft and opens the visitor's email app. Nothing is sent to a server.
