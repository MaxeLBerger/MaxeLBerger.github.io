# Maximilian Haak: Portfolio

[![Deploy](https://github.com/MaxeLBerger/MaxeLBerger.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/MaxeLBerger/MaxeLBerger.github.io/actions/workflows/deploy.yml)

**Live:** [maximilianhaak.de](https://maximilianhaak.de)

Static portfolio site for Maximilian Haak, fullstack developer and AI specialist from Bruckmühl near Rosenheim. Vanilla HTML, CSS and JavaScript, no build step. Deployed to GitHub Pages on every push to `main`.

---

## Homepage sections

| Section | What it is |
|---------|------------|
| `#hero` | Name, what I build and for whom, contact button, phone number, starting price, client logos and the cut-out portrait. |
| `#projects` | Three featured cards in front of the mountains south of Rosenheim, which take the colour of the active project. "Alle Projekte" opens the full list with filters. |
| `#about` | Photo with the E46 and a short personal text. |
| `#skills` | Tech stack in three rows with the original logos, everything else in a fold-out. |
| `#services` | Three offers, then price and scope of a website (`#preis`) and how we work together. |
| `#contact` | Phone, email and a mailto form. |

---

## Projects

Every project is an `<article>` in `#work` with a card and a `<dialog>`. `data-kind` is `customers` or `own`, `data-featured` marks
the three cards shown first. Client projects that are not live yet say "In Arbeit" or "Demo" and carry no launch date.

### Client work (`data-kind="customers"`)

| Project | Type | Detail page |
|---------|------|-------------|
| Imkerei Feuerstein | MVP: relaunch site with shop interface, demo on Vercel, launch with ordering system in preparation | [imkerei-feuerstein.html](projects/imkerei-feuerstein.html) |
| Daniel Brecheis | Consultant site (Human Bridges), in progress | none while unreleased |
| Senihelp24 | Care service site, in progress | none |

Co Ha, Kaya Seeds, JK Entertainment and Sound of Lvke keep their detail pages under `projects/` but have no card.

`Senihelp24` shows its logo instead of a screenshot.
The Daniel Brecheis detail page ([danielbrecheis.html](projects/danielbrecheis.html)) still exists but is unlinked,
`noindex` and out of the sitemap until the site goes live; relink it, drop the `robots` meta and add the sitemap
entry back on launch.

### Own work (`data-kind="own"`)

| Project | Type | Detail page |
|---------|------|-------------|
| Albert Royale | 3D game with a self-built neural net | [albert.html](projects/albert.html) |
| ChartCombo (key `capitalcombo`) | Trading research and execution platform; links to the public page at auris-trading.com/start, the root redirects to the login. Images: that page and its product view with historical prices and demo data | none |
| Aurevia | Game concept, playable prototype in progress | none |
| E46 Studio | Desktop app (Electron) | [e46-studio.html](projects/e46-studio.html) |
| Haakly | Self-hosted CMS | none |
| DealHunter | Autonomous marketplace scanner | none |
| Age of Max | Browser game | none |
| Deterministische Review | Git review pipeline (developer tool) | none |
| Kundenkalender | Local-first desktop calendar (Tauri); the screenshot uses invented demo data | none |
| reachlab | Short-video analysis pipeline; the image is a rendered summary of the numbers in its README | none |
| E46 in 3D | Blender reconstruction of a BMW E46 (repo E46CustomZ); Blender renders as images | none |
| Shookroko | Browser game (Phaser 3) | [shookroko.html](projects/shookroko.html) |
| Medieval Tower Defense | Browser game | none |
| AI Captain | VS Code extension (AI agent) | [aicaptain.html](projects/aicaptain.html) |

---

## Services on the site

`#services` shows Websites & Shops, Web-Apps and KI & Automatisierung with animated SVG illustrations, then `#preis` with the starting
price for a website, what it includes and the optional extras. All copy lives in both dictionaries in
[assets/js/main.js](assets/js/main.js); change the German HTML and both dictionaries together.

---

## Tech Stack

- **Frontend:** HTML5, CSS3 with custom design tokens, vanilla JavaScript (ES6+)
- **Animations:** CSS (no animation library)
- **Fonts:** Inter, served locally as a Latin subset
- **Hosting:** GitHub Pages, custom domain via `CNAME`
- **i18n:** custom DE/EN dictionary in [assets/js/main.js](assets/js/main.js), no framework

---

## Repository Structure

```
.
├── index.html              # Homepage
├── impressum.html          # Legal info
├── datenschutz.html        # Privacy policy
├── assets/
│   ├── css/main.css        # Stylesheet (design tokens, light and dark)
│   ├── js/main.js          # Projects, colour scheme, i18n, contact form
│   └── img/                # Backgrounds, clients, icons, profile, project shots
├── projects/               # Project detail pages plus their own main.css
├── docs/                   # Architecture / development / deployment guides
├── tools/                  # Local dev tooling (NOT deployed)
└── .github/workflows/      # CI: deploy.yml
```

### Mountains

[docs/architecture.md](docs/architecture.md) explains how the panorama is drawn and coloured.

### Client logos

`assets/img/clients/` holds the three customer marks as white silhouettes. `filter: brightness(0)` renders them dark in the light
scheme, so replace them only with one-colour versions.

---

## Local Development

```powershell
python -m http.server 8000
```

Open <http://localhost:8000>. No build step.

Once per clone, point Git at the repo's hooks so the writing rule is enforced
locally:

```powershell
git config core.hooksPath .githooks
```

---

## CI / CD

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) is a two-job pipeline:

### Job `build`, runs on every push and PR

| Step | Fails the build when |
|------|----------------------|
| **Verify required entry points** | `index.html`, `assets/css/main.css`, `assets/js/main.js`, `CNAME`, `impressum.html` or `datenschutz.html` is missing |
| **Asset size guard** | any image or video under `assets/img/` or `projects/` exceeds `MAX_ASSET_KB` (600 KB); raise it only with a real reason |
| **Assemble dist/** | never (globs all top-level `*.html`, copies `assets/` and `projects/`, writes `.nojekyll`) |
| **Internal-link check** | any `src=` or `href=` in a shipped HTML file points at a local target that does not exist in `dist/` |
| **Build size report** | never (writes a per-folder and top-10-largest summary to the job page) |
| **Upload Pages artifact** | skipped on PRs |

### Job `deploy`, only on push to `main`

Gated behind `build`. Publishes to the `github-pages` environment via `actions/deploy-pages@v4`. PRs run the validators but never publish.

---

## Conventions

Full rules in [`.github/copilot-instructions.md`](.github/copilot-instructions.md):

- **No em dash and no en dash** anywhere in this repository, in any file type. Use a colon, comma, parentheses, semicolon or a separate sentence. Plain hyphens in compound words and ranges are fine.
- **Images:** convert to WebP first, keep each file at or below 600 KB, otherwise CI fails.
- **i18n:** every visible string uses `data-i18n="key"`; keep `translations.de` and `translations.en` in [assets/js/main.js](assets/js/main.js) at identical key sets.
- **Colour scheme:** `data-color-scheme` on `<html>`, light by default. Use the tokens from `:root` such as `--ink`, `--body` and `--accent`; they switch with the scheme.
- **Contrast:** run `node tools/contrast-audit.mjs` against a local server before shipping colour work. It measures every visible element across all pages, both schemes and all project themes, and exits non-zero on anything below 4.5:1 (3:1 for large text). It only stacks background colours, so it cannot see text over images: measure that against the real pixels in headless Edge (hide the text, screenshot, compare the text colour with every pixel of its box, and take the 3rd percentile as the worst case). [tools/pixel-contrast/](tools/pixel-contrast/) does that for you.
- **No inline `style="..."`** for state, use CSS classes (`.is-success`, `.is-error`, `.active` and so on).
- **No decorative layers:** no blur filters, no endless keyframe animations, no glow orbs or grid overlays. They were removed on purpose because they blocked rendering.
- **No build tools, no analytics, no third-party scripts** without updating [datenschutz.html](datenschutz.html).

---

## License

© Maximilian Haak. All rights reserved.
