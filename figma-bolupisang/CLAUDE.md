# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Working rules

- **RESPECT MY CHANGES** — never overwrite, revert, or silently discard work already done. Before editing a file, diff/review what's there (especially uncommitted changes) and build on it. If a change looks intentional or conflicts with the task, stop and ask instead of clobbering. Committed and uncommitted user work are both off-limits for blind overwrite.
- If the user's own change broke something, fix it but report it: say clearly that the user's change was the problem, what it broke, and what you changed. Don't silently absorb the failure.
- **VISION VIA SUBAGENT** — if the current model is not vision-capable (e.g. `deepseek-v4-flash`/haiku tier), never describe or judge an image from the base64 bytes alone. To actually see an image, spawn a subagent with `model: "sonnet"` and have it Read the image path and describe it in detail.
- **Commit identity** — always commit as `achrllrogia45 <116096876+achrllrogia45@users.noreply.github.com>` (already the local git config). Never add a `Co-Authored-By` trailer or any attribution other than that name.
- **File-sync hazard** — this repo is synced by a file-sync tool that creates `*.sync-conflict-*` backups and may revert/restore files. Before assuming a file reverted, re-check it. `*.sync-conflict-*` files are untracked noise — safe to delete.
- **CodeGraph** — this repo is indexed (`.codegraph/` at root). Use `codegraph_explore` before grep/Read when locating or understanding code.

## What this repo is

React 18 + Vite 6 + TypeScript static site for **Bolu Pisang Bu Wita** (Indonesian banana-bread bakery, Bandung), converted from a Figma design ("Untitled" file `UIYuln7cFhAJBi0SpDD9GP`, HOMEPAGE.fig). SPA with 5 views, styled via the **Tailwind browser CDN** with a config theme in `index.html`. No backend, no tests, no lint script.

- Ground truth design: `https://www.figma.com/design/UIYuln7cFhAJBi0SpDD9GP/Untitled?node-id=0-1`
- Figma source of truth: `figma/` — decoded offline from the `.fig` (no Figma account needed):
  - `figma/DESIGN-context.md` — binding visual contract: inventory, components, color tokens, author notes.
  - `figma/tokens.json`, `figma/tree.json` (269-node layer tree), `figma/thumbnail.png` (visual ground truth).
  - `figma/assets/` — 14 original uploaded images (hashed filenames), mapped by hand to `public/assets/`.
  - `figma/meta.json` — nodes the decoder couldn't render.
- `design/` — **parsed per-page design JSON**, the machine-readable layout contract: `_index.json` (master index + design tokens), `_assets.json` (image hash → local path map), plus one file per page (`home.json`, `katalog.json`, `profile.json`, `kontak*.json`, `item-1..6.json`). Regenerate with `node parse-figma-to-design-json.cjs` (reads `figma_response.json` + `figma_images.json`).
- `figma_images.json` — imageRef → local asset map; `parse-figma-to-design-json.cjs` — parser script for the above.

## Commands

```bash
npm install
npm run dev      # Vite dev server (port 5173)
npm run build    # tsc && vite build
npm run preview  # preview production build
```

There is no lint script and no test suite. `vite.config.ts` is stock `@vitejs/plugin-react` with `base: './'` only.

## Architecture

- `src/main.tsx` — entry. Imports `index.css` (reset + base element styles), renders `<App />` in `React.StrictMode`.
- `src/App.tsx` — **hand-rolled SPA, no router**: `useState` holds `currentPage` (`'home' | 'katalog' | 'profile' | 'kontak'`) and `selectedProduct`. A `switch` renders the page component; Header + Footer are shared around it, `onPageChange` callbacks bubble up from children (Footer can navigate too). Scroll-to-top effect on every page/selection change.
- `src/components/` — all pages and sections live here (no `src/pages/`):
  - Layout shell: `Header` (sticky nav + mobile hamburger, `navLinks` const), `Footer`.
  - Pages: `HomePage` (sections: `HeroSection`, `OurStorySection`, `FeaturedProductsSection`, `TestimonialsSection`), `KatalogPage`, `ItemDetailPage`, `ProfilePage`, `KontakPage`.
  - Shared: `Button`, `ArrowButton`, `FilterTabs` (pill tabs, `variant` prop: `'default' | 'outlet'`), `GradientHero` (banner image + gradient veil wrapper, `containerPadding` prop).
  - **Product data is duplicated, not shared**: catalog cards live in the `products` const inside `KatalogPage.tsx:17`, but full detail (badges, nutrition, uniqueness) lives in the separate `itemDetailsData` const inside `ItemDetailPage.tsx:22`, keyed by the same ids. Changing a product means editing both files — keep ids, names, prices, and descriptions in sync.
  - **Outlets live in `KontakPage.tsx`**: `outlets` const (12 outlets: PUSAT Arcamanik + CABANG, region `'Bandung kota' | 'Kabupaten Bandung' | 'Cimahi'`), filtered by FilterTabs with `variant="outlet"`.
- `src/theme.ts` — design tokens extracted from `figma/tokens.json` (colors, fonts, spacing). Theme changes go here.
- `public/assets/` — 32 raster assets + SVGs, referenced as `/assets/<name>.png`. **Do not rename** — original Figma export names kept for traceability.

## Styling: Tailwind CDN + theme tokens

- **Tailwind utility classes** everywhere (no per-component CSS files). The **Tailwind browser CDN** (`https://cdn.tailwindcss.com`) is loaded in `index.html` with an inline `tailwind.config` `theme.extend` — the single source of truth for the color palette (`primary #755b00`, `accent #f4c430`, `brown #a03f26`, `bg-cream`, `bg-page`, text/border/badge variants) and fonts (`display` Merriweather, `body` Plus Jakarta Sans, `accent` Literata).
- **CDN caveat**: the CDN engine only generates classes it sees in the DOM at runtime — it cannot pick up classes introduced after load (e.g. by client-side re-renders of new markup). Tailwind 4 (`@tailwindcss/browser`) is not yet adopted here; keep the current CDN version unless asked.
- Add new colors/fonts to the `tailwind.config` in `index.html`, not to `index.css` (reset + base element styles only).

## Conversion conventions & known caveats

- Copy and data are hardcoded per component — mirror `figma/DESIGN-context.md` / `design/*.json` exactly when in doubt.
- "Keranjang" buttons and "Semua Produk" filters are presentational — no cart, no backend.
- Placeholder image concern (from README): some images may still be placeholder-colored divs in the Figma data — cross-check `public/assets/` against `design/_assets.json`.
- Figma appear/effects recreated as plain CSS; Figma runtime/editor glue stripped.
- Contact form is client-side only (no endpoint).

## Sibling projects

This repo lives in the Wocket monorepo (`E:\@CatredServer\repos\Wocket\`, see `AGENTS.md` there): `framer-hauraazzahra-gumijus/` (GUMIJUS, Astro rebuild, live) and `framer-nasywaaurellia-yoju/` (YOJU, React 19 rebuild, parked). Those are **separate repos/projects** — do not apply their conventions here, and do not cross-import their assets. The sibling figma repo `figma-theo-momis/` was the previous iteration of this same Figma workflow.
