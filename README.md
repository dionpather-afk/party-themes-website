# Party Themes Classic — website concept (TLC)

Concept site for Party Themes Classic, 25 Peter Road, Springfield Park, Durban.
Designed and built by Talent Learn Consult.

- `index.html`, `assets/` — the published site (GitHub Pages, from the root of `main`).
- `src/` — source for `assets/js/app.js` (bundled with esbuild, includes three.js for the 3D balloons).
- `make-logo.mjs` — generates the new logo set in `assets/brand/`.

Rebuild: `npm i && npx esbuild src/app.js --bundle --minify --format=esm --splitting --target=es2020 --outdir=assets/js && node make-logo.mjs` (the logo script writes to `site/assets/brand`, so copy across).

WhatsApp, calls and customer care: 031 577 0202 (set in `src/app.js` → `SHOP.whatsapp`).
Opening hours come from public listings and must be confirmed with the client before go-live.
