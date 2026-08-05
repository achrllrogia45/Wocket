# Gumijus — Astro rebuild

Static Astro rebuild of the Framer export (`framer-hauraazzahra-gumijus`), converted to
Tailwind v4 + source-derived CSS. The Framer runtime, editor bar, badge, and analytics
are removed; entrance animations are recreated with local CSS.

## Setup

```bash
npm install
npm run dev        # dev server → http://localhost:4320 (host 0.0.0.0)
npm run build      # user-managed production build
npm run preview    # serves dist/ on :4320
```

Agent-side verification builds use bun (not on default PATH):
`export PATH="$HOME/.bun/bin:$PATH" && bun run build`

## Stack

- Astro 7, Tailwind v4 compiled at build time via `@tailwindcss/vite` — **no browser CDN**.
- `desktop:` custom variant (`@media (min-width: 1440px) and (min-height: 900px)`) for the
  fixed full-viewport composition; below that, pages flow and scroll (tablet never locks).
- Hero images: AVIF (quality 78, ≈1200px), entrance animation decode-gated by a shared
  script in `src/layouts/Layout.astro`.

## Notes

- Built from the Framer export in the parent folder; real assets copied into `public/assets`.
- Pages are static Astro markup — no Framer hydration, no `set:html`, no runtime readers.
- Entrance animations always play; `prefers-reduced-motion` is intentionally NOT honored
  (brand intent — see `AGENTS.md` for the full policy).
- Page inventory, conversion rules, and development rules: see `AGENTS.md`.
