// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  server: {
    allowedHosts: ['catred.motmot-kanyu.ts.net'],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
