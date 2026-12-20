// Build-time renderer: turns the client app into static HTML for the prerendered pages.
// Used only by scripts/prerender.mjs during `npm run build`; it never ships to the browser.
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { content } from "./content.js";

export function render(lang) {
  return renderToString(<App forcedLang={lang} />);
}

export function meta(lang) {
  return { title: content[lang].meta.title, description: content[lang].meta.description };
}
