/** Central site content — mirrors the Figma copy exactly. */

export const NAV_LINKS = [
  { label: "Beranda", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Promo", to: "/promo" },
  { label: "Gerai", to: "/gerai" },
  { label: "Kontak", to: "/kontak" },
] as const;

export const FOOTER = {
  address: "Jl. Pd. Mas Raya No.36, Leuwigajah, Kec. Cimahi Sel., Kota Cimahi, Jawa Barat 40521",
  phone: "(022) 20662373",
  phoneDisplay: "(022) 20662373)",
  links: ["Syarat & Ketentuan", "Kebijakan Privasi", "FAQ"],
  copyright: "© 2026 Momis Bakery. Seluruh Hak Cipta Dilindungi.",
} as const;

export const CONTACT = {
  address:
    "Jl. Pd. Mas Raya No.36, Leuwigajah, Kec. Cimahi Sel., Kota Cimahi, Jawa Barat 40521ntak",
  phone: "(022) 20662373",
  whatsapp: "081338701998179",
} as const;
