# Gumijus Astro rebuild

Source export folder: `E:\@CatredServer\repos\FramerExport\framer-hauraazzahra-gumijus`

Target stack: Astro + TypeScript

## Setup

```bash
npm install
npm run dev
npm run build
```

## Notes

- Built from the Framer export in the parent folder.
- Real assets were copied into `public/assets` and reused directly.
- Framer runtime scripts, editor bar, badge, and analytics are removed.
- For fidelity, the page bodies now render sanitized Framer SSR markup inside Astro routes.
- Internal links and image references are rewritten to local Astro paths where possible.

## Known limitations

- Page-entry motion scripts are not executed, so Framer appear animations are rendered as static layout.
- This version prioritizes source fidelity over deep structural refactoring of the Framer DOM.
