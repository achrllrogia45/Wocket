import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: { allowedHosts :["catred.motmot-kanyu.ts.net"]},
  plugins: [react()],
})
