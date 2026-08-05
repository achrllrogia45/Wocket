# Nasywa Aurellia – Yoju Cold-Pressed

Framer export + React/Vite conversion. The root is a **Framer static mirror**; converted-react-vite/ is the production rebuild.

## Two projects in one repo

| Directory | What | Commands |
|-----------|------|----------|
| . (root) | Framer export – static HTML mirror. Serve via 
ode serve.js | 
pm run serve or 
pm run dev |
| converted-react-vite/ | React 19 + Vite 8 + TypeScript rebuild | cd converted-react-vite && npm run dev |

## Converted project structure

`
converted-react-vite/
├── src/
│   ├── components/   Navbar, Footer, Layout
│   ├── pages/        Home, Menu, About, Location, Contact
│   ├── styles/       theme.css (variables), global.css (reset + fonts)
│   ├── App.tsx       React Router with 5 routes
│   └── main.tsx      Entry point
└── public/assets/    Copied static assets (32 images, 2 local fonts)
`

## Exact dev commands

`ash
# Converted project
cd converted-react-vite
npm install            # done once
npm run dev            # Vite dev server on :5173
npm run build          # tsc -b && vite build
npm run preview        # preview production build

# Framer mirror (root)
npm run serve          # node serve.js, static server on :3000
`

## Key facts

- **React Router** routing: / Home, /menu Menu, /about About, /location Location, /contact Contact.
- **CSS variables** in src/styles/theme.css — all colors, radii, spacing extracted from Framer inline styles. Change theme here.
- **Fonts**: BDO Grotesk Variable (local), Poppins/Neuton/Inter (local + CDN fallback). Declared in global.css.
- **Assets** in public/assets/ — referenced as /assets/images/... in components. Do not change filenames (preserves traceability to export).
- **No analytics, no Framer runtime, no editor badges** — all stripped during conversion.

## Conversion limitations

- Menu product data (7 items: Red Ocean, Bloody Marrie, Yellow Fighter, Green Honey, Dragonberry, Hawaiian Breeze, Mango Plum) extracted from export subpages/menu.html; all ingredient lines identical in the export ("Semangka, Anggur, Pear, Mint") — real per-item ingredients need confirmation.
- Location addresses/phones/maps links extracted from export subpages/location.html (Booth PVJ + Rumah Produksi).
- Contact form is client-side only.
- Framer appear animations replaced with CSS transitions.

## Export source

Original URL: https://nasywaaurellia.framer.website/
Export tool: framer-export v5 (parent repo at FramerExport/)
