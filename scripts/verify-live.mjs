// Post-deploy check: proves the live HTML carries real content, in both languages, without a browser.
// Usage: node scripts/verify-live.mjs [base-url]
const SITE = (process.argv[2] || "https://yassersaid.vercel.app").replace(/\/$/, "");

const pages = [
  { path: "/", lang: "en", dir: "ltr", must: ["Yasser Said", "Websites that", "ITIDA", "Life Makers"] },
  { path: "/ar/", lang: "ar", dir: "rtl", must: ["ياسر سعيد", "مواقع تدفع", "ITIDA", "العمل التطوعي"] },
];

let failed = 0;
const ok = (condition, label, detail = "") => {
  if (!condition) failed += 1;
  console.log(`${condition ? "ok  " : "FAIL"} ${label}${detail ? ` — ${detail}` : ""}`);
};

for (const page of pages) {
  const url = SITE + page.path;
  const res = await fetch(url, { redirect: "follow" });
  const html = await res.text();
  const body = html.split('<div id="root">')[1] ?? "";
  const text = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  console.log(`\n${url}`);
  ok(res.status === 200, "status 200", String(res.status));
  ok(/<html[^>]*lang="[a-z]{2}"/.test(html), "html lang set", html.match(/<html[^>]*>/)?.[0] ?? "");
  ok(html.includes(`lang="${page.lang}"`), `lang is ${page.lang}`);
  ok(html.includes(`dir="${page.dir}"`), `dir is ${page.dir}`);
  ok(text.length > 2500, "served HTML carries text", `${text.length} chars`);
  for (const needle of page.must) ok(text.includes(needle), `text has "${needle}"`);
  ok(/<link rel="canonical" href="https:\/\/[^"]+"/.test(html), "canonical present", html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "");
  ok(html.includes('hreflang="ar" href="https://yassersaid.vercel.app/ar/"'), "hreflang ar -> /ar/");
  ok(html.includes('hreflang="en" href="https://yassersaid.vercel.app/"'), "hreflang en -> /");
  ok((html.match(/application\/ld\+json/g) ?? []).length === 1, "one JSON-LD block");
  ok(html.includes('"alternateName": "ياسر سعيد"'), "JSON-LD alternateName in Arabic");
  ok(html.includes('"alumniOf"'), "JSON-LD alumniOf");
  ok(!/name="robots" content="noindex/.test(html), "no noindex");
}

const cert = await fetch(`${SITE}/certificates/creativa.jpg`);
ok(cert.status === 200, "certificate image 200", `${cert.headers.get("content-type")}, ${cert.headers.get("content-length")} bytes`);

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
ok(sitemap.includes(`${SITE}/ar/`), "sitemap lists /ar/");

console.log(failed === 0 ? "\nall checks passed" : `\n${failed} check(s) failed`);
process.exit(failed === 0 ? 0 : 1);
