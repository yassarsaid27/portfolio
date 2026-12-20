// Build-time renderer: turns the client app into static HTML for the prerendered pages.
// Used only by scripts/prerender.mjs during `npm run build`; it never ships to the browser.
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import LinksPage from "./LinksPage.jsx";
import { content } from "./content.js";
import { linksCopy } from "./links-data.js";

export function render(lang) {
  return renderToString(<App forcedLang={lang} />);
}

export function meta(lang) {
  return { title: content[lang].meta.title, description: content[lang].meta.description };
}

export function renderLinks(lang) {
  return renderToString(<LinksPage lang={lang} />);
}

export function linksMeta(lang) {
  return { title: linksCopy[lang].pageTitle, description: linksCopy[lang].description };
}
