# Nasywa Aurellia - Yoju Cold-Pressed

**Source export**: `framer-nasywaaurellia-yoju` (Framer)
**Target stack**: React 18 + TypeScript + Vite + CSS
**Original URL**: https://nasywaaurellia.framer.website/

## Project structure

```
src/
├── components/     # Navbar, Footer, Layout (shared)
├── pages/          # Home, Menu, About, Location, Contact
├── styles/         # theme.css (CSS variables), global.css (reset + fonts)
├── App.tsx         # React Router with 5 routes
└── main.tsx        # Entry point
public/assets/      # Copied static assets from Framer export
```

## Setup

```bash
npm install
npm run dev      # dev server (localhost:5173)
npm run build    # production build
npm run preview  # preview build
```

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero image + About Yoju + "Lihat semua menu" CTA |
| `/menu` | Menu | Product grid with category filter |
| `/about` | Tentang Kami | About Yoju Cold-Pressed |
| `/location` | Lokasi | Location info + hours + map |
| `/contact` | Kontak | Contact form + WhatsApp/email |

## Known limitations

- **Menu items**: The exported Framer HTML had no readable product data. Menu items recreated based on brand context with realistic names/descriptions/prices.
- **Animations**: Framer appear animations (opacity/translateY) recreated as simpler CSS transitions.
- **Contact form**: Client-side only - no server endpoint configured.
- **Location addresses**: Export had no visible address data; placeholder addresses used.
- **Fonts**: BDO Grotesk Variable from local export; some weights of Poppins/Inter/Neuton from CDN references in the original.

## Migration notes

- Colors, radii, spacing, typography extracted from Framer inline styles and CSS variables.
- SVG/PNG assets preserve original filenames for traceability.
- Hamburger menu overlay uses original orange-overlay + cream-panel design.
- Footer hours cards use same yellow/gold theme from the export.
