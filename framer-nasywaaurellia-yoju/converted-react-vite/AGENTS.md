# AGENTS.md — Yoju Cold-Pressed (React + Vite)

Working rules for converting the Framer scrape to a production React/Vite build.

## CODEGRAPH — MANDATORY

Always use CodeGraph. This repo has `.codegraph/` indexes at the root and in `converted-react-vite/`. Before grep/find or reading files to understand or locate code, query the index first:

- `codegraph_explore "<symbols or question>"` (MCP), or
- `codegraph explore "<query>"` (shell)

Use it for any code question, architecture lookups, or before editing — not just big tasks.

## Workflow (React + Vite)

1. **Sources of truth** for the Framer site, all inside `framer/`:
   - `framer/` — full export (assets, index.html, subpages, raw scrape).
   - `framer/ai/opencode-react-vite-clean-rebuild-prompt.md` — the FramerExport conversion prompt; read it before doing conversion work.
   - `framer/raw/<page>/` — offline scrape of each page (index.html + local fonts/images). Use this first; it is the primary source.
   - Live online fallback (only if raw files are missing): `https://nasywaaurellia.framer.website`
2. **All production/dev work happens in `converted-react-vite/`.** Never edit `framer/` as production output.
3. Convert the raw Framer scrape into clean React + Vite + TypeScript components.
4. Use only real content found in the export — do not invent brand names, copy, images, links, animations, colors, or sections. If a detail is missing, inspect more files instead of guessing.
5. Preserve the full page experience: spacing, typography, images, viewport behavior, and motion. Do not simplify or flatten complex exported sections.

## Commands

```bash
cd converted-react-vite
npm install
npm run dev      # Vite dev server on :4322
npm run build    # tsc -b && vite build
npm run lint     # oxlint
npm run preview  # preview production build
```
