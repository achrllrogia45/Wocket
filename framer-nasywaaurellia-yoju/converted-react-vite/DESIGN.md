# GUMIJUS Design System

## 1. Atmosphere & Identity

Bright, playful, and fruit-forward. The signature is the contrast between a clean white canvas, oversized orange-red Baloo 2 lettering, small repeated Gumijus marks, and the original product photography. The scraped Framer page is the visual contract; implementation may adapt its geometry for smaller screens but must not invent a different aesthetic.

## 2. Color

| Role | Token | Value | Usage |
|---|---|---|---|
| Canvas | `--gumi-canvas` | `#FFFFFF` | Page background |
| Brand orange | `--gumi-orange` | `#FD4720` | Display text, body text, primary shapes |
| Brand red | `--gumi-red` | `#EE4123` | Supporting brand surfaces |
| Inverse text | `--gumi-white` | `#FFFFFF` | Text over orange-red surfaces |

No additional colors may be introduced on the Tentang Kami page unless they come from the source photography.

## 3. Typography

| Level | Desktop | Tablet | Mobile | Weight | Family | Usage |
|---|---:|---:|---:|---:|---|---|
| Display | 72px | 56px | 44px | 800 | Baloo 2 | GUMIJUS title |
| Label | 24px | 22px | 20px | 700 | Baloo 2 | Tentang Kami label |
| Body | 12px | 14px | 14px | 600 | Nunito | About copy |

Display and label text remain uppercase as captured. Body copy is justified on wide screens and left-aligned on mobile for readability.

## 4. Spacing & Layout

- Base unit: 4px.
- Breakpoints: Tailwind defaults (`sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px) plus a custom `desktop:` variant = `(min-width: 1440px) and (min-height: 900px)` (declared in `src/styles/global.css`). `lg:` is the only structural lock breakpoint; `md:` is cosmetic only.
- Desktop: preserve the scraped composition and its asymmetric image/text placement as closely as practical.
- Tablet and mobile: reflow to one readable column without horizontal scrolling.
- Page shell uses `min-height: 100dvh`; Navbar and Footer remain existing Astro components.
- The main product image keeps its natural aspect ratio. Decorative logo images may overlap the composition but must not obscure text.

## 5. Components

### Tentang Kami Composition

- **Structure**: title shape, display title, label shape, label text, about paragraph, decorative Gumijus marks, product image.
- **Variants**: desktop coordinate composition; responsive single-column composition.
- **States**: static final state and entrance state only.
- **Accessibility**: meaningful product image has descriptive alt text; repeated decorative marks use empty alt text; content remains visible with JavaScript disabled.
- **Motion**: staggered page entrance using only opacity and transform.
- **Layout**: document-flow responsive shell with source-derived absolute decoration.

## 6. Motion & Interaction

- Emphasis duration: 400ms (scale/spring) to 800ms (home fade-in-up).
- Easing: `cubic-bezier(0.34, 1.56, 0.64, 1)` (springy overshoot) for entrance pops.
- Sequence: title, label, body, product image (staggered delays 100–800ms).
- Animate only `opacity` and `transform`.
- **Entrance animations ALWAYS play — `prefers-reduced-motion: reduce` is intentionally NOT honored.** The owner's device ships with Remove-animations ON; honoring it killed every entrance animation (fixed in `b9b22c1` by deleting the kill switches). Brand intent: the Framer original animates.
- Hero `<img>` animations are decode-gated (paused via `data-anim-pending` until `img.decode()` resolves — shared script in `Layout.astro`), so images animate in exactly when they paint.
- Do not load Framer hydration, analytics, animator, or editor scripts.

## 7. Depth & Surface

Use the depth already present in the source photography and overlapping geometry. Do not add generic cards, glass effects, gradients, borders, or shadows that do not appear in the scraped design.

## 8. Accessibility Constraints & Accepted Debt

### Constraints

- WCAG 2.2 AA target.
- No primary horizontal overflow at 375px.
- Body copy is at least 14px below desktop.
- Entrance animations play for all users: `prefers-reduced-motion` is intentionally NOT honored (brand intent, see Motion & Interaction; owner device ships with Remove-animations ON).
- Images include explicit dimensions or stable aspect-ratio containers.

### Accepted Debt

| Item | Location | Why accepted | Owner / Exit |
|---|---|---|---|
| Desktop geometry originates from fixed Framer coordinates | Tentang Kami composition | Required for source fidelity | Reassess only if the user supplies alternate responsive captures |
