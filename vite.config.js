import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const page = (file) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: process.env.SITE_BASE || "/",
  // One page ships: the portfolio (index.html). The links page moved to its own site.
  // The SSR pass renders components only, so it takes no HTML inputs.
  build: isSsrBuild ? {} : { rollupOptions: { input: { main: page("index.html") } } },
}));
