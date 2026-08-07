import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  server: { allowedHosts :["catred.motmot-kanyu.ts.net"]},
  plugins: [react()],
});
