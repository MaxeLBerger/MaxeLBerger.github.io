# Development Guide

## Local development

The site is plain static files. Run any HTTP server in the repo root.

```powershell
# Python (built-in)
python -m http.server 8000

# Node (if installed)
npx serve .

# PHP (if installed)
php -S localhost:8000
```

Open <http://localhost:8000>.

### Enable the pre-commit hook

The repo ships a hook in `.githooks/` that rejects a commit whose staged content
contains an em dash (U+2014) or an en dash (U+2013). Git does not look in
`.githooks/` on its own, so a fresh clone has to point it there once:

```powershell
git config core.hooksPath .githooks
```

The hook reads the staged blobs, not the working tree, so it judges exactly what
is about to be committed. It skips binaries and everything under `assets/img/`,
tolerates a BOM and CRLF, and names the file and line it objects to. Plain
hyphens in compound words and numeric ranges stay legal. For a deliberate
exception, `git commit --no-verify` skips it.

## Conventions

### CSS

- Use CSS custom properties from `:root` (design tokens).
- Accent colours of detail pages go under `[data-project-theme="..."]` in `projects/main.css`.
- Light is the default; dark overrides go under `[data-color-scheme="dark"]`.
- Mobile-first media queries.
- No inline `style="..."` for state changes: use CSS classes
  (`.is-success`, `.is-error`, `.active`, …).

### JavaScript

- ES6+ (const/let, arrow functions, template literals, optional chaining).
- All module-level code lives in the existing IIFE in `assets/js/main.js`.
- Cache DOM lookups; prefer event delegation.
- Use `IntersectionObserver` to gate scroll-driven work.
- Use `transitionend` / `animationend` instead of `setTimeout` magic numbers.
- No `console.log` in production code.

### Images

- WebP preferred. Target **< 300 KB per image**.
- CI rejects any image > 600 KB (see [deployment.md](deployment.md)).
- Optimize new tech-stack icons aggressively (target < 30 KB each).

### i18n

When adding or changing visible text:

1. Set `data-i18n="section.key"` and put the German text inline in HTML.
2. Add the same key to **both** `translations.de` and `translations.en` in
   `assets/js/main.js`.

## Common tasks

### Add a new project

1. Copy an `<article>` in `#work` in [index.html](../index.html), set `data-kind` and give card and dialog matching ids.
2. Add the image to `assets/img/projects/` (WebP, < 300 KB), run
   `python tools/responsive-images.py assets/img/projects/<slug>.webp` and copy `srcset` / `sizes` from a neighbouring card.
3. Add the cover class to one of the four `--land` rules in [assets/css/main.css](../assets/css/main.css).
4. Add `<slug>.type`, `<slug>.text` and `<slug>.alt` to both dictionaries in [assets/js/main.js](../assets/js/main.js).
5. Optional: create `projects/<slug>.html`, put its texts in `assets/js/projects-i18n.js` and add it to `sitemap.xml`.
6. Test locally in light, dark and on a phone width.

### Update an image

- Optimize first (WebP, < 300 KB).
- Update the `<img src>` reference in `index.html` and any project detail page.
- Regenerate its width variants with `python tools/responsive-images.py <file>`
  so `srcset` never serves the old picture.
- Delete the old image from `assets/img/`.

### Change a translation

Update **both** the inline HTML default **and** both language objects in
`assets/js/main.js`.

## What NOT to do

- ❌ Don't introduce a build tool (Webpack, Vite, etc.). The site is intentionally
  buildless.
- ❌ Don't add inline `style="..."` for hover/active/state styling.
- ❌ Don't commit images > 500 KB.
- ❌ Don't add new top-level documentation files; extend a file in `docs/`
  or `README.md` instead.
- ❌ Don't use `setTimeout` to wait for CSS transitions; use `transitionend`.
- ❌ Don't query the DOM inside animation frames or mousemove handlers;
  cache references.
- ❌ Don't add tracking, analytics, or third-party scripts without updating
  `datenschutz.html`.

## Contact and privacy baseline

The website names one starting price (see "Price and scope" in [architecture.md](architecture.md)). Keep the German
HTML and DE/EN translations aligned. The old price artwork was removed and is only in git
history (tools/archive/pay-packets/).

Inter is served locally with its license notice in assets/fonts/. Animations are
plain CSS, no third-party library. The contact form only prepares an email in the visitor's email app.
There is no analytics integration, external font loading, form service or consent banner.
Language and appearance preferences are stored only after the visitor actively selects them.
If any data processing changes, update datenschutz.html to match before publishing.
