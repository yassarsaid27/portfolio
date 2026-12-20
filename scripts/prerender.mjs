// Prerender each page into static HTML, one file per language, so the served HTML carries the
// real content and head tags before any JavaScript runs.
//   dist/index.html          English, /
//   dist/ar/index.html       Arabic,  /ar/
//   dist/links/index.html    English, /links/
//   dist/ar/links/index.html Arabic,  /ar/links/
// Runs after `vite build` (client) and `vite build --ssr` (src/entry-server.jsx -> .ssr/).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { SITE, structuredData, structuredDataLinks } from "./schema.mjs";

const DIST = path.resolve("dist");
const SSR_ENTRY = path.resolve(".ssr/entry-server.js");

const { render, meta, renderLinks, linksMeta } = await import(pathToFileURL(SSR_ENTRY).href);

const BASE = process.env.SITE_BASE || "/";
const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
// The hardcoded relative links in index.html (icons) must be absolute: /ar/ is a directory down,
// and the GitHub Pages copy is served under a subpath.
const absolutes = template.replaceAll('="./', `="${BASE}`);

const pages = [
  { lang: "en", dir: "ltr", file: "index.html", url: `${SITE}/`, ogLocale: "en_US", ogAlt: "ar_EG", ogImageAlt: "Yasser Said, frontend developer in Beni Suef: websites that move business forward." },
  { lang: "ar", dir: "rtl", file: "ar/index.html", url: `${SITE}/ar/`, ogLocale: "ar_EG", ogAlt: "en_US", ogImageAlt: "ياسر سعيد، مطوّر واجهات أمامية في بني سويف: مواقع تدفع أعمالك إلى الأمام." },
];

const swap = (html, pattern, replacement) => {
  const next = html.replace(pattern, replacement);
  if (next === html) throw new Error(`prerender: pattern not found: ${pattern}`);
  return next;
};

for (const page of pages) {
  const { title, description } = meta(page.lang);
  let html = absolutes
    .replace('<html lang="en">', `<html lang="${page.lang}" dir="${page.dir}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${description}"`)
    .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${page.url}"`)
    .replace(/<meta property="og:locale" content="[^"]*"/, `<meta property="og:locale" content="${page.ogLocale}"`)
    .replace(/<meta property="og:locale:alternate" content="[^"]*"/, `<meta property="og:locale:alternate" content="${page.ogAlt}"`)
    .replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${title}"`)
    .replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${description}"`)
    .replace(/<meta property="og:image:alt" content="[^"]*"/, `<meta property="og:image:alt" content="${page.ogImageAlt}"`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*"/, `<meta name="twitter:image:alt" content="${page.ogImageAlt}"`);

  // One structured-data graph per page, from scripts/schema.mjs, replacing the template's copy.
  html = swap(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(structuredData(page.lang), null, 2).replace(/\n/g, "\n    ")}\n    </script>`,
  );

  // One canonical + one clean hreflang set per page, replacing whatever the template carried.
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, "");
  html = swap(
    html,
    "</head>",
    `  <link rel="canonical" href="${page.url}" />\n    <link rel="alternate" hreflang="en" href="${SITE}/" />\n    <link rel="alternate" hreflang="ar" href="${SITE}/ar/" />\n    <link rel="alternate" hreflang="x-default" href="${SITE}/" />\n  </head>`,
  );

  html = swap(html, '<div id="root"></div>', `<div id="root">${render(page.lang)}</div>`);

  const out = path.join(DIST, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  const text = html.split('<div id="root">')[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  console.log(`prerendered ${page.file} (${page.lang}) ${Buffer.byteLength(html)} bytes, ${text.length} chars of text`);
}

// ---- The links page: /links/ (English) and /ar/links/ (Arabic) ----
// links.html is the template vite builds; each language becomes a directory page and the raw
// template is removed so the site never serves an unprefetched copy of the same page.
const linksTemplate = fs.readFileSync(path.join(DIST, "links.html"), "utf8");
const linksAbsolutes = linksTemplate.replaceAll('="./', `="${BASE}`);

const linksPages = [
  { lang: "en", dir: "ltr", file: "links/index.html", url: `${SITE}/links/`, ogLocale: "en_US", ogAlt: "ar_EG", ogImageAlt: "Yasser Said, frontend developer in Beni Suef: every link in one place." },
  { lang: "ar", dir: "rtl", file: "ar/links/index.html", url: `${SITE}/ar/links/`, ogLocale: "ar_EG", ogAlt: "en_US", ogImageAlt: "ياسر سعيد، مطوّر واجهات أمامية في بني سويف: كل الروابط في مكان واحد." },
];

for (const page of linksPages) {
  const { title, description } = linksMeta(page.lang);
  let html = linksAbsolutes
    .replace('<html lang="en">', `<html lang="${page.lang}" dir="${page.dir}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${description}"`)
    .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${page.url}"`)
    .replace(/<meta property="og:locale" content="[^"]*"/, `<meta property="og:locale" content="${page.ogLocale}"`)
    .replace(/<meta property="og:locale:alternate" content="[^"]*"/, `<meta property="og:locale:alternate" content="${page.ogAlt}"`)
    .replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${title}"`)
    .replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${description}"`)
    .replace(/<meta property="og:image:alt" content="[^"]*"/, `<meta property="og:image:alt" content="${page.ogImageAlt}"`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*"/, `<meta name="twitter:image:alt" content="${page.ogImageAlt}"`);

  html = swap(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(structuredDataLinks(page.lang), null, 2).replace(/\n/g, "\n    ")}\n    </script>`,
  );

  html = swap(
    html,
    "</head>",
    `  <link rel="canonical" href="${page.url}" />\n    <link rel="alternate" hreflang="en" href="${SITE}/links/" />\n    <link rel="alternate" hreflang="ar" href="${SITE}/ar/links/" />\n    <link rel="alternate" hreflang="x-default" href="${SITE}/links/" />\n  </head>`,
  );

  html = swap(html, '<div id="root"></div>', `<div id="root">${renderLinks(page.lang)}</div>`);

  const out = path.join(DIST, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`prerendered ${page.file} (${page.lang}) ${Buffer.byteLength(html)} bytes`);
}

fs.unlinkSync(path.join(DIST, "links.html"));
