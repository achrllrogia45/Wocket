# GUMIJUS — Astro Rebuild from Framer Export

## Source of Truth — RAW CAPTURED PAGES (PRIMARY)

**These are the authoritative reference.** Every page rebuild MUST start from here, never from memory or webfetch.

```
src/raw/
├── tentangkami/    (31 files) — RENDERED HTML + local fonts + local images
│   ├── index.html
│   ├── fonts/
│   └── images/
├── menu/           (30 files) — RENDERED HTML + local fonts + local images
    ├── index.html
    ├── fonts/
    └── images/
├── lokasi/         — RENDERED HTML + local fonts + responsive local images
│   ├── index.html
│   ├── fonts/
│   └── images/
└── kontak/         — RENDERED HTML + local fonts + responsive local images
    ├── index.html
    ├── fonts/
    └── images/
```

**Pending captures** (user needs to provide):
- `src/raw/menu-1/`
- `src/raw/menu-2/`
- `src/raw/menu-3/`
- `src/raw/index/` (homepage)

## Source of Truth — LIVE URLs (SECONDARY)

Only use webfetch capture if raw files don't exist yet:
- `https://hauraazzahra.framer.website/tentang-kami`
- `https://hauraazzahra.framer.website/menu`
- `https://hauraazzahra.framer.website/menu-1`
- `https://hauraazzahra.framer.website/menu-2`
- `https://hauraazzahra.framer.website/menu-3`
- `https://hauraazzahra.framer.website/lokasi`
- `https://hauraazzahra.framer.website/kontak`

## Rebuild Architecture

**Each Astro page is a static Astro/Tailwind conversion grounded in the raw Framer capture:**

```
--- frontmatter ---
<Layout>
  <Navbar />
  <main class="...Tailwind responsive structure...">
    <!-- Static semantic markup derived from the captured Framer DOM -->
  </main>
  <style is:global> /* Source-derived CSS for exact geometry and motion */ </style>
  <Footer />
</Layout>
```

The conversion uses two layers:

1. **Tailwind CDN utilities** for responsive structure, spacing, grids, overflow control, and viewport adaptations.
2. **Source-derived CSS** for Framer-specific geometry, exact colors, typography, and visual-only entrance motion that cannot be expressed faithfully with ordinary utilities alone.

The final page must be static markup. Do not read `src/raw/*` or `src/data/extracted/*` at runtime and do not render captured HTML through `set:html`.

### Framer DOM Cleaning Rules

When converting the raw `index.html` content:

**STRIP (remove entirely):**
- `<script>` tags (Framer analytics, animator runtime, modulepreload links)
- `<link rel="modulepreload">` tags
- `<div id="__framer-badge-container">` (the Framer badge)
- `<div id="main" data-framer-hydrate-v2="...">` (outer wrapper — use `<main>` instead)
- `<meta>` tags that are Framer-specific (framer-search-index, framer-ssr-released-at, etc.)
- The `<svg>` template div (`id="svg-templates"`)
- `data-framer-appear-animation` attributes (Framer animation scripts)
- `<script type="framer/appear">` inline JSON

**PRESERVE AS THE VISUAL CONTRACT:**
- Exact page copy and casing
- Nunito and Baloo 2 font families, weights, and source sizes
- Framer colors, shapes, image placement, and composition
- The meaningful DOM hierarchy inside `[data-framer-root]`
- Original image dimensions and responsive `srcset` descriptors
- Visible entrance animation behavior, recreated with local CSS only

Do not copy malformed captured attributes blindly. Translate them into valid static Astro markup while retaining their visual meaning.

**PATH REWRITING (in kept content):**
- `fonts/` → `/assets/fonts/` (both in CSS @font-face and any HTML references)
- `images/` → `/assets/images/` (in `<img>` src attributes)
- Copy every referenced `_1`, `_2`, and `_3` responsive image variant, not only the base image
- Preserve the width descriptors from the raw `srcset`; do not guess them
- Remove the `http://fonts.gstatic.com` preconnect link (fonts are local)
- Remove the `framerusercontent.com` external references

### File Structure Pattern

Each rebuilt page:
```
src/pages/[route].astro
```

With corresponding assets:
```
src/raw/[pagename]/fonts/*.woff2  → copied to public/assets/fonts/
src/raw/[pagename]/images/*.png   → copied to public/assets/images/
```

**Important**: Font files from Framer use the same Google Fonts `.woff2` filenames across pages (e.g., `wXKrE3kTposypRyd51jcAA.woff2` for Baloo 2 latin). Deduplicate when copying — these are the same font files.

### Tailwind Conversion Rules

- Tailwind is the structural layer, not a license to redesign the page.
- Derive colors, spacing, dimensions, and animation behavior from `src/raw/*`; never invent them from memory.
- Preserve desktop geometry closely, then adapt it into a readable single-column layout for tablet/mobile.
- Use local CSS only where the source-specific geometry or animation cannot be represented faithfully with utilities.
- Keep content visible without JavaScript. Framer initial states such as `opacity:0.001` must animate to a guaranteed visible final state.
- Respect `prefers-reduced-motion` and render the final visible state immediately.
- Do not include Framer hydration or runtime code.

## Page Inventory & Status

| Page | Raw File | Astro File | Status |
|------|----------|------------|--------|
| Homepage (`/`) | ✅ (root `index.html`) | `index.astro` | Minor source-fidelity pass applied (`gUMIJUS` casing corrected); further visual tuning still allowed |
| Tentang Kami (`/tentang-kami`) | ✅ | `tentang-kami.astro` | Minor source-fidelity pass applied (`gUMIJUS` casing corrected) after the accepted raw-capture conversion |
| Menu (`/menu`) | ✅ | `menu.astro` + `src/components/Menus.astro` | Unified route: landing design from `src/raw/menu`, then client-side menu-state switcher for menu-1/2/3 without URL changes; static asset references verified and landing→menu visibility bug fixed |
| Menu 1 (`/menu-1`) | ✅ (merged into `/menu`) | removed | Legacy route file deleted on purpose; content now rendered through `Menus.astro` client state |
| Menu 2 (`/menu-2`) | ✅ (merged into `/menu`) | removed | Legacy route file deleted on purpose; content now rendered through `Menus.astro` client state |
| Menu 3 (`/menu-3`) | ✅ (merged into `/menu`) | removed | Legacy route file deleted on purpose; content now rendered through `Menus.astro` client state |
| Lokasi (`/lokasi`) | ✅ | `lokasi.astro` | Rebuilt by Herdr `page-lokasi` on GPT-5.4 from 120 extracted raw CSS rules; Tailwind-heavy refactor applied with desktop geometry preserved and assets coordinator-verified — awaiting live visual approval |
| Kontak (`/kontak`) | ✅ | `kontak.astro` | Rebuilt by Herdr `page-kontak-tailwind` on GPT-5.4 from 123 extracted raw CSS rules; Tailwind-heavy refactor applied with desktop geometry preserved and assets coordinator-verified — awaiting live visual approval |

### Menu Route Architecture

- `/menu` is the only live menu route.
- `src/pages/menu.astro` renders the raw landing-page design from `src/raw/menu/index.html`.
- `src/components/Menus.astro` owns the client-side menu-state experience and switches among the `menu-1`, `menu-2`, and `menu-3` grids without changing the URL.
- Refresh resets the page to the landing state.
- The swapped-in `Menus.astro` view must not inherit the landing shell's clipped height; if the menu grid appears truncated, inspect `#menu-stage`, `#menu-experience`, and `.menu-stage--menus` in `menu.astro` first.
- `src/pages/menu-1.astro`, `src/pages/menu-2.astro`, and `src/pages/menu-3.astro` are intentionally deleted so direct visits to those paths no longer render standalone pages.

## Raw File Structure (reference from tentangkami)

```
src/raw/tentangkami/
├── index.html          (311 lines — full rendered page)
├── fonts/
│   ├── XRXV3I6Li01BKofINeaB.woff2   (Nunito 400/600/700/800 latin)
│   ├── XRXV3I6Li01BKofIOOaBXso.woff2 (Nunito cyrillic-ext)
│   ├── XRXV3I6Li01BKofIMeaBXso.woff2 (Nunito cyrillic)
│   ├── XRXV3I6Li01BKofIOuaBXso.woff2 (Nunito vietnamese)
│   ├── XRXV3I6Li01BKofIO-aBXso.woff2 (Nunito latin-ext)
│   ├── wXKrE3kTposypRyd51jcAA.woff2  (Baloo 2 700/800 latin)
│   ├── wXKrE3kTposypRyd51ncANwr.woff2 (Baloo 2 devanagari)
│   ├── wXKrE3kTposypRyd51fcANwr.woff2 (Baloo 2 vietnamese)
│   └── wXKrE3kTposypRyd51bcANwr.woff2 (Baloo 2 latin-ext)
└── images/
    ├── 5gTEgYt78K3smoAKsbtkGrIAMw.png     (+ _1, _2, _3 variants)
    ├── VK8rGTjnFENb8HNwj7Gc6Ir4RHg.png    (+ _1, _2 variants)
    ├── 1B32rMaeqM6ktgkYjYTRh0bZE.png      (+ _1, _2 variants)
    ├── vuE90TqY6ubYdytuFIgQyykaCk.png     (+ _1, _2 variants)
    ├── xyHp2x2OkkDhDAbBvtBh5q1UMI.png     (+ _1, _2 variants)
    ├── default-favicon-light.v1.png
    ├── default-favicon-dark.v1.png
    └── default-touch-icon.v3.png
```

**About image variants**: The `_1`, `_2`, `_3` suffixes are Framer's responsive image pipeline. Copy every variant referenced by the captured `srcset` into `public/assets/images/` and preserve its original width descriptor.

## Tentang Kami Page Analysis

The raw `tentangkami/index.html` reveals Framer uses absolute-positioned shapes:

| Framer Node | Content | Style |
|-------------|---------|-------|
| `.framer-18iywkp` ("Rectangle 110") | Empty shape div | Red/orange background element |
| `.framer-187ypq0` ("gUMIJUS") | Text "gUMIJUS" | 72px, Baloo 2 weight 800, `rgba(253,71,32,1)` (orange-red), uppercase, `translateY(-50%)` |
| `.framer-stok93` ("Rectangle 111") | Empty shape div | Subtitle background bar |
| `.framer-bklqkk` ("TentanG Kami") | Text "TentanG Kami" | 24px, Baloo 2 weight 700, `rgba(255,255,255,1)` (white), uppercase |
| `.framer-9wngvh` | Long description text | 12px, Nunito weight 600, `rgba(253,71,32,1)`, justified |

The appear animation is a Framer spring: `opacity 0.001→1, scale 0.5→1, bounce 0.2, duration 0.4s, transformTemplate translateY(-50%)`.

## Development Rules

### Respect live user changes

- **MANDATORY: respect user edits.** Before editing any file that the user may have touched, re-read the current file and preserve the user's latest changes.
- Never restore an older version, revert a recent user tweak, or overwrite an in-progress user edit unless the user explicitly asks for that exact revert.
- If a value looks unexpected but may be intentional (for example `p-[5vh]` instead of `p-[10px]`), treat it as user-owned. Ask before changing it.
- Make the smallest targeted edit around the requested behavior. Do not reformat, reorganize, or rewrite surrounding code while touching a component.
- When multiple agents are active, every agent must own non-overlapping files or explicit line ranges. If a file changed since assignment, the agent must stop, re-read, and merge around the new state instead of replacing it.
- Coordinator must inspect diffs before accepting delegated work and reject any output that rewrites unrelated or user-owned changes.

### Mandatory Herdr page delegation

Multi-page work MUST be coordinated through the globally installed `herdr` skill and the live Herdr session.

- Load the global `herdr` skill before issuing any Herdr command. The installed skill is the authority for current CLI syntax and safety rules.
- Verify `HERDR_ENV=1` before inspecting or controlling Herdr. If the check fails, stop and report that the agent is not running inside Herdr.
- The project workspace is named `vibe-gumijus`. Use the current Herdr workspace context rather than guessing workspace IDs from labels or sidebar order.
- Delegate different pages to different Herdr agent sessions. One agent session owns one page route and its page-local assets/styles.
- Default to creating a separate tab for each page-sized task. Use a sibling pane only for a narrow supporting command or review task in the same page context.
- Herdr work is asynchronous by default. Start agents in separate tabs/panes and do not block the coordinator session waiting on one agent unless the next coordinator action truly depends on that exact result.
- Do not use long blocking waits/timeouts for Herdr agents as the normal workflow. After launching an agent, continue other non-overlapping work, create another tab for another task, or return control to the user.
- Use explicit status checks (`herdr agent get/read` or the current Herdr skill equivalents) only when ready to integrate that agent's output. Prefer polling later over waiting idly.
- If the user gives a new command while a Herdr agent is running, keep the running agent alive and work on the new command in a separate non-overlapping tab/session unless there is a write-target conflict.
- Start delegated sessions in the repository root and give each agent an explicit unique name derived from the route, for example `page-menu`, `page-lokasi`, or `page-kontak`.
- Every page-agent prompt MUST name:
  - the route and exact page file it owns
  - the matching `src/raw/*` source capture
  - allowed asset destinations
  - the Tailwind/source-CSS conversion rules in this file
  - forbidden files and shared components
  - required verification and completion report
- Page agents MUST NOT edit `Navbar.astro`, `Footer.astro`, `Layout.astro`, `DESIGN.md`, `AGENTS.md`, shared scripts, or another page's files unless the coordinator explicitly grants ownership.
- The coordinator session owns shared components, design tokens, cross-page asset deduplication, route inventory, integration, and final verification.
- Never assign two live agents overlapping write targets. If two pages need the same shared change, page agents report the dependency and the coordinator applies it once.
- Use agent names or explicit pane IDs returned by Herdr JSON. Do not target agents using sidebar position, terminal ID, or a guessed ID.
- Use `--no-focus` when creating background tabs or panes so the user's current view is not stolen.
- Read delegated output through `herdr agent get`, `herdr agent read`, and settled lifecycle states. Do not assume an `unknown` state means completion.
- Do not close, move, or kill tabs, panes, agents, workspaces, or sessions that the coordinator did not create unless the user explicitly requests it.
- After a page agent finishes, the coordinator MUST inspect every changed file, verify ownership boundaries, check local asset references, and run the page's final diagnostics and visual QA before accepting the work.

Recommended page ownership:

| Agent name | Route | Owned page file | Primary source |
|---|---|---|---|
| `page-home` | `/` | `src/pages/index.astro` | `src/raw/index/` when available |
| `page-menu` | `/menu` | `src/pages/menu.astro` | `src/raw/menu/` |
| `page-menu-1` | `/menu-1` | `src/pages/menu-1.astro` | `src/raw/menu-1/` when available |
| `page-menu-2` | `/menu-2` | `src/pages/menu-2.astro` | `src/raw/menu-2/` when available |
| `page-menu-3` | `/menu-3` | `src/pages/menu-3.astro` | `src/raw/menu-3/` when available |
| `page-lokasi` | `/lokasi` | `src/pages/lokasi.astro` | `src/raw/lokasi/` when available |
| `page-kontak` | `/kontak` | `src/pages/kontak.astro` | `src/raw/kontak/` when available |

`/tentang-kami` remains coordinator-owned until the user explicitly delegates further fidelity work on that page.

### Commit identity convention

Every commit must carry the identity of the actor who created it. Set the machine/global default in `~/.gitconfig` and override per-repo (`git config --local`) when another actor commits.

| Identity | Git config (name / email) | Used by |
|---|---|---|
| `catred` | `catred <home@catred.web.id>` | This server machine — global/unattributed default |
| `hilman-pc` | `hilman-pc <hilman@pc.local>` | Manz's local PC commits |
| `sisyphus` | `sisyphus <sis@catred.web.id>` | Sisyphus agent commits |
| `claudecode` | `claudecode <claude@catred.web.id>` | Claude Code agent commits |

Rules:
- Before committing, check `git config user.name && git config user.email` and confirm it matches who is committing.
- Add new rows to the table when a new machine or agent starts committing.
- Do not reuse another actor's identity for attribution clarity.

### User's build system
- User handles builds themselves (`npm run dev` / `npm run preview`)
- **NEVER run `npm run build`** unless explicitly asked
- The `dist/` folder exists but is user-managed

### Dev vs preview

- Use `npm run dev` while checking source edits. Astro hot reloads `src/pages/*.astro` changes.
- `npm run preview` serves the existing `dist/` output and will look stale after source edits until the user rebuilds.
- If a page appears unchanged, first verify the route and server mode:
  - `/` maps to `src/pages/index.astro`
  - `/tentang-kami` maps to `src/pages/tentang-kami.astro`
  - A stale preview is not evidence that the source edit failed.

### Astro dev server
```
astro dev --background     # start
astro dev stop             # stop
astro dev status           # check
astro dev logs             # view logs
```

## ⛔ ANTI-PATTERNS (DO NOT REPEAT)

1. **Do NOT rebuild Framer pages from memory or webfetch output** — use `src/raw/*` files
2. **Do NOT freestyle a Tailwind redesign** — use Tailwind for structure and preserve source-derived visual CSS
3. **Do NOT run `npm run build`** — user manages their own builds
4. **Do NOT use runtime raw/extracted-file readers or `set:html`** — pages must contain static Astro markup
5. **Do NOT guess colors, spacing, or animations** — they're all in the raw HTML inline styles
6. **Do NOT copy malformed Framer markup blindly** — translate it into valid Astro while preserving visual intent
7. **Do NOT skip pages** — all pages from the site need rebuilding (check the Page Inventory table)
8. **Do NOT copy only base images** — include every responsive variant referenced by the raw capture
9. **Do NOT evaluate source changes through stale `npm run preview` output** — use `npm run dev`
