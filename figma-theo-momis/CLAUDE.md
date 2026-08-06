# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Mandatory rules

- **RESPECT MY CHANGES** — never overwrite, revert, or silently discard work the user has already done. Before editing a file, diff/review what's already there (especially uncommitted changes) and build on it, not on top of it. If a change looks intentional or conflicts with the current task, stop and ask instead of clobbering. Committed and uncommitted user work are both off-limits for blind overwrite.
- If the user's own change broke something — conflicts with the code, breaks what it should do, or causes a regression — you may fix it, but you must report it: say clearly that the user's change was the problem, what it broke, and what you changed to fix it. Don't silently absorb the failure into your own work.
- When the user's working tree has uncommitted changes, treat those files as user-owned state: preserve them unless the user explicitly asks you to change them.
- **VISION VIA SUBAGENT** — if the current model is not vision-capable (e.g. `deepseek-v4-flash`/haiku tier), never describe or judge an image from the base64 bytes alone. To actually see an image, spawn a subagent with `model: "sonnet"` (currently maps to `minimax-m3`, which is vision-capable) and have it Read the image path and describe it in detail. This is mandatory whenever a task requires reading a screenshot, image, or visual comparison.

## Visual references & pixel-1:1 verification

- Reference screenshots for the actual Framer site live in `img/` at the repo root (baselines = pre-conversion Framer mirror, `post-*` = converted React build). These are the source of truth when checking that the React rebuild matches the Framer layout **1:1**.
- Live Framer website (ground truth for layout/content): `https://nasywaaurellia.framer.website/`
- When taking fresh comparison screenshots during conversion/verification work, save them into `references/` (create the dir if missing) instead of scattering new PNGs in the repo root.

## What this repo is

Static marketing site for **Yoju Cold-Pressed** (`https://nasywaaurellia.framer.website/`), rebuilt from a Framer export. Two projects live in one repo:

| Directory | What | Command |
|-----------|------|---------|
| `.` (root) | Framer static mirror — raw export HTML + assets, served by a plain Node static server | `npm run serve` (port 3000) |
| `converted-react-vite/` | The production rebuild — React 19 + Vite 8 + TypeScript | `cd converted-react-vite && npm run dev` (port 4322) |

The authoritative project doc is `framer/AGENTS.md`. `converted-react-vite/AGENTS.md`, `converted-react-vite/DESIGN.md`, and `AGENTS.sync-conflict-*` describe a **different** project (GUMIJUS Astro) and are stale — ignore them.

## Commands

Framer mirror (root):
```bash
npm install
npm run serve    # node serve.js, static server on :3000 (PORT env overrides)
```

React rebuild:
```bash
cd converted-react-vite
npm install
npm run dev      # Vite dev server on :4322 (--host 0.0.0.0)
npm run build    # tsc -b && vite build
npm run lint     # oxlint
npm run preview  # preview production build
```
There is no test suite.

## React rebuild structure (`converted-react-vite/`)

- `src/App.tsx` — `BrowserRouter` with 5 routes under a shared `<Layout>`: `/` Home, `/menu` Menu, `/about` About, `/location` Location, `/contact` Contact.
- `src/components/` — `Layout`, `Navbar`, `Footer` (each paired with a `.css` file).
- `src/pages/` — one `Page.tsx` + `Page.css` pair per route.
- `src/styles/theme.css` — all brand CSS variables (colors, fonts, radii, spacing) extracted from the Framer export's inline styles. Theme changes go here.
- `src/styles/global.css` — reset + font declarations.
- `public/assets/` — copied static assets (32 images, 2 local fonts, misc). Referenced in components as `/assets/images/...`. **Do not rename asset files** — original Framer filenames are kept for traceability to the export.
- `vite.config.ts` — only non-default config is `server.allowedHosts` (tailscale hostname for LAN access).

The Framer source of truth for page content is `framer/raw/<page>/index.html` and `framer/subpages/*.html` (captured rendered HTML with local fonts/images). Menu data lives inline in `src/pages/Menu.tsx`.

## Known conversion limitations

- **Menu items**: all 7 items (Red Ocean, Bloody Marrie, Yellow Fighter, Green Honey, Dragonberry, Hawaiian Breeze, Mango Plum) have identical ingredient lines in the export (`"Semangka, Anggur, Pear, Mint"`) — per-item ingredients were never confirmed. Real values need the owner.
- **Contact form**: client-side only, no backend endpoint.
- **Location data** (addresses/phones/maps, Booth PVJ + Rumah Produksi) came from `framer/subpages/location.html`.
- Framer appear animations were recreated as simpler CSS transitions.
- Framer analytics, runtime, and editor badges are all stripped.
