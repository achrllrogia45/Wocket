# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Working rules

- **RESPECT MY CHANGES** — never overwrite, revert, or silently discard work already done. Before editing a file, diff/review what's there (especially uncommitted changes) and build on it. If a change looks intentional or conflicts with the task, stop and ask instead of clobbering. Committed and uncommitted user work are both off-limits for blind overwrite.
- If the user's own change broke something, fix it but report it: say clearly that the user's change was the problem, what it broke, and what you changed. Don't silently absorb the failure.
- **VISION VIA SUBAGENT** — if the current model is not vision-capable (e.g. `deepseek-v4-flash`/haiku tier), never describe or judge an image from the base64 bytes alone. To actually see an image, spawn a subagent with `model: "sonnet"` and have it Read the image path and describe it in detail.
- **Commit identity** — always commit as `achrllrogia45 <116096876+achrllrogia45@users.noreply.github.com>` (already the local git config). Never add a `Co-Authored-By` trailer or any attribution other than that name.
- **File-sync hazard** — this repo is synced by a file-sync tool that creates `*.sync-conflict-*` backups and may revert/restore files. Before assuming a file reverted, re-check it. `*.sync-conflict-*` files are untracked noise — safe to delete.

## What this repo is

Static marketing site for **Momis Bakery** (Indonesian bakery), converted from a Figma design file ("THEO (Copy)") to React 18 + Vite 5 + TypeScript. All 5 pages are exported from the Figma frames; the code mirrors the design 1:1.

- Ground truth design: `https://www.figma.com/design/PmaEdXzWU7SNfx65YsXFDE/THEO--Copy-?node-id=0-1`
- Local Figma source of truth: `figma/` — decoded offline from the `.fig` (no Figma account needed):
  - `figma/DESIGN-context.md` — binding visual contract: inventory, components, color/type tokens, author notes ("extrac all pages into the website").
  - `figma/tokens.json` — color/typography tokens.
  - `figma/tree.json` — 294-node layer tree.
  - `figma/assets/` — 35 original uploaded images (hashed filenames).
  - `figma/export/*.html` — one per page (HOME, MENU, PROMO, GERAI, KONTAK), reference copy + per-frame metadata. **These carry the exact pixel positions/fonts/colors for 1:1 checks.**
  - `figma/thumbnail.png` — treat as visual ground truth.
- `meta.json` lists nodes the offline decoder couldn't render (IMAGE / GRADIENT fills). Those images live in `figma/assets/` and are mapped by hand into `public/images/`.

## Commands

```bash
npm install
npm run dev      # Vite dev server on :4322 (--host 0.0.0.0)
npm run build    # tsc && vite build
npm run preview  # preview production build
```

There is no lint script and no test suite.

## Architecture

- `src/main.tsx` — entry. Imports `styles/tokens.css` then `styles/global.css`, wraps `App` in `BrowserRouter` + `React.StrictMode`.
- `src/App.tsx` — `Routes` under a shared `<Layout>`: `/` Home, `/menu` Menu, `/promo` Promo, `/gerai` Gerai, `/kontak` Kontak; `*` fallback → HomePage.
- `src/components/` — `Layout` (site shell: Header + `<Outlet>` + Footer), `Header` (navy bar + nav), `Footer`, `Logo`.
- `src/pages/` — one `Page.tsx` per route. Every page mirrors a specific Figma frame: the top doc-comment records the frame id and canvas size (e.g. `HOME — Figma frame 1:680 (1920 × 2843)`). Page structure is consistent: a full-bleed hero (photo + navy overlay + script/serif headline + shared `deco-side` right bar) followed by content sections.
- `src/data/site.ts` — central site copy that mirrors the Figma text exactly: `NAV_LINKS`, `FOOTER`, `CONTACT`.
- `src/styles/tokens.css` — ALL design tokens extracted from `figma/tokens.json`: colors, font families, and layout constants (`--page-max`, `--header-bar-h`, `--section-pad-x`). Theme changes go here. Also defines the shared `.deco-side` decorative right bar, the shared `.hero-overlay` navy gradient veil, and the global focus ring.
- `src/styles/global.css` — reset + base element styles only.
- `public/images/` — the site's raster assets, referenced as `/images/<name>.png`. Names are humanized (not the hashed `figma/assets/` names) and must not be renamed — traceability to the Figma export.
- `index.html` — loads the four Google Fonts (Belanosima, Do Hyeon, Festive, Sora) via `fonts.googleapis.com`, plus the **Tailwind CSS v4 browser CDN** (`@tailwindcss/browser@4`) with a `<style type="text/tailwindcss">` `@theme` block defining the Momis color/font tokens. No other external deps.
- `vite.config.ts` — stock `@vitejs/plugin-react` only; no custom config.

## Styling: Tailwind v4 CDN + shared CSS

- Components and pages are styled with **Tailwind utility classes** (not per-file CSS). Custom tokens become Tailwind colors/fonts via `@theme` in `index.html`: `bg-navy`, `bg-blush`, `bg-accent`, `bg-beranda`, `bg-cocoa`, `bg-coffee`, `bg-grey`, `text-ink`, `font-display`, `font-body`, `font-script`, `font-pill`.
- Keep only the genuinely shared CSS in `tokens.css` (`.deco-side`, `.hero-overlay`, reset, focus ring). Don't reintroduce per-page `.css` files.
- Follow the sibling project's convention: `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4` in `<body>`.

## Design language

- Fonts: **Do Hyeon** (display/headings, ~32px), **Sora** (body, ~20px), **Festive** (script accents like "Roti", "Momis..."), **Belanosima** (pill buttons, ~32px).
- Colors: navy `#243e70` (header bar, bands), blush `#f4d7d7` (section bands), accent yellow `#ffc64c`, cocoa `#926558` (promo band), off-white `#fff1f1` (page bg), coffee `#522115` (deco-side bar).
- Typography pattern: serif-style static words in `font-body` (bold) plus script words in `font-script`, composed into multi-line headlines.

## Conversion conventions & known caveats

- Page copy is hardcoded in each `Page.tsx` (hero + section text), with shared bits (nav/footer/contact) in `src/data/site.ts`. Copy must match the Figma text exactly — check `figma/DESIGN-context.md` / `figma/export/*.html` when in doubt.
- Contact form, pills (Cimahi/Bandung, Terlaris/Semua Produk), and store links are presentational; there is no backend and no real navigation/filter behavior.
- Figma appear/effects are recreated as plain CSS; Figma runtime/layout glue is stripped.
- Known data oddities to preserve: `site.ts` `FOOTER.phoneDisplay` has a stray `)` and `CONTACT.address` ends in `ntak` — these mirror the Figma copy and are not typos to "fix" unless the owner confirms.
- **Hero headline placement differs per page in Figma**: HOME + PROMO headline anchors right (over the navy gradient, `left:1050`); MENU/GERAI/KONTAK anchor left (`left:115-124`). Check `figma/export/*.html` before changing alignment.
- **`.deco-side`**: keep as the right-edge vertical strip (matches the Figma thumbnail), not the rotated `left:-13/214` bar in the export HTML — the rotation is an export artifact.
