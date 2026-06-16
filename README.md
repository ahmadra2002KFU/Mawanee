# 2nd Global Supply Chain Forum 2026 — Landing Page

Bilingual (Arabic RTL / English LTR) static landing page for the **2nd Global Supply
Chain Forum 2026**, Riyadh (29 Nov – 1 Dec 2026) — General Authority for Ports (Mawani)
with UNCTAD.

**Static site, no build step.** Deploy this folder as-is.

## Run locally
```bash
# from this folder
python -m http.server 8123
# open http://127.0.0.1:8123
```

## Deploy to Netlify
Drag this folder onto https://app.netlify.com/drop — or `netlify deploy --prod` from here.
See `../Claude Docs/deployment.md` for all options.

## Structure
- `index.html` — markup (Arabic inline + `data-i18n` keys)
- `assets/css/styles.css` — design system, components, RTL, responsive, motion
- `assets/js/main.js` — i18n, countdown, programme/speakers/partners, animated globe
- `netlify.toml`, `robots.txt`, `sitemap.xml`, `assets/img/` — config & assets

Language toggle is top-right; choice persists in `localStorage`. Default: Arabic.
