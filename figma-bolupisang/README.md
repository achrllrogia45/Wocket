# Bolu Pisang Bu Wita - Homepage

React + Vite homepage built from Figma design with 100% 1:1 accuracy.

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Top navigation bar
│   │   ├── Footer.tsx          # Footer section
│   │   ├── Button.tsx          # Reusable button component
│   │   ├── HeroSection.tsx     # Hero section
│   │   ├── OurStorySection.tsx # Our story section
│   │   ├── FeaturedProductsSection.tsx # Products bento grid
│   │   └── TestimonialsSection.tsx # Customer testimonials
│   ├── theme.ts                # Design tokens from Figma
│   ├── index.css               # Global styles
│   ├── main.tsx                # React entry point
│   └── App.tsx                 # Main app component
├── figma/                      # Figma import data
│   ├── assets/                 # Image assets
│   ├── DESIGN-context.md       # Design documentation
│   ├── tokens.json             # Design tokens
│   └── tree.json               # Component tree
├── index.html                  # HTML entry point
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── tsconfig.node.json          # Node TypeScript config
└── vite.config.ts              # Vite configuration

```

## Design Tokens

The design uses exact tokens from Figma:
- **Colors**: Primary (#755b00), Accent (#f4c430), Brown (#a03f26)
- **Typography**: Plus Jakarta Sans (body), Merriweather (display), Literata (accent)
- **Spacing**: Consistent spacing scale from design system
- **Border Radius**: 4px, 8px, 12px, 16px

## Setup & Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Components

### Header
Sticky navigation bar with logo and links (Beranda, Katalog, Profil, Kontak).

### Hero Section
Main hero with heading "Pilihan Untuk Kehangatan", description, and two CTA buttons.

### Our Story Section
Story content with "Sejarah: Sepotong kecil di keranjang warung" heading and company history.

### Featured Products Section
Bento-style grid layout showcasing:
- Large card (Bolu Pisang Besar)
- Small cards (Bolu Pisang Sedang, Bolu Onjtbekoek)
- Banner card with CTA

### Testimonials Section
Customer reviews from Google Maps and Go-Food users.

### Footer
Footer with logo, quick links, contact info, and copyright.

## Design Specifications

- **Layout**: Max-width 1440px, centered
- **Colors**: Exact match to Figma tokens
- **Typography**: Google Fonts (Plus Jakarta Sans, Merriweather, Literata)
- **Components**: Clean, reusable React components in separate files
- **File Structure**: Organized by component type

## Notes

- Built with TypeScript for type safety
- Inline styles for 100% design accuracy
- No external CSS frameworks (pure React + CSS)
- All design tokens extracted from Figma import
