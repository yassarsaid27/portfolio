import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const page = (file) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: process.env.SITE_BASE || "/",
  // Two pages ship: the portfolio (index.html) and the links page (links.html).
  // The SSR pass renders components only, so it takes no HTML inputs.
  build: isSsrBuild
    ? {}
    : { rollupOptions: { input: { main: page("index.html"), links: page("links.html") } } },
}));
