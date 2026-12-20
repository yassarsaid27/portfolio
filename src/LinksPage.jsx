// The links page: one column of account buttons, the same look as the portfolio, mobile first.
// Every account comes from src/links-data.js, so adding one is a data edit, not a layout edit.
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import "./links.css";
import { accounts, linksCopy } from "./links-data.js";
import { iconPaths, iconTransform } from "./link-icons.js";
// The same file the portfolio hero serves, imported rather than copied, so both pages show one photo.
import portrait from "./assets/yasser-cutout.png";

const SITE = "https://yassersaid.vercel.app";

export default function LinksPage({ lang = "en" }) {
  const t = linksCopy[lang];
  const shown = accounts.filter((account) => account.url);
  const otherLangUrl = lang === "ar" ? `${SITE}/links/` : `${SITE}/ar/links/`;

  // Same theme choice as the portfolio: whatever the visitor picked there.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("ys-theme");
      if (stored === "light" || stored === "dark") document.documentElement.dataset.theme = stored;
    } catch (error) {
      // storage unavailable: the page keeps the designed dark theme
    }
  }, []);

  return (
    <main className="links-shell">
      <header className="links-top">
        <a className="links-logo" href={lang === "ar" ? `${SITE}/ar/` : `${SITE}/`}>
          <span>YS</span>
          <i> / </i>
          <b>{t.brand}</b>
        </a>
        <a className="links-lang" href={otherLangUrl} aria-label={t.langAria} lang={lang === "en" ? "ar" : "en"}>
          {t.langLabel}
        </a>
      </header>

      <section className="links-hero">
        <span className="links-photo"><img src={portrait} alt={t.photoAlt} /></span>
        <p className="links-eyebrow"><span className="pulse" /> {t.eyebrow}</p>
        <h1>{t.name}</h1>
        <p className="links-alias">{t.alias}</p>
        <p className="links-role">{t.role}</p>
      </section>

      <ul className="links-list">
        {shown.map((account) => (
          <li key={account.id}>
            <a
              className="link-row"
              href={account.url}
              {...(account.url.startsWith("tel:") ? {} : { target: "_blank", rel: "noreferrer" })}
            >
              <span className="link-mark" aria-hidden="true" data-icon={account.icon}>
                {account.icon === "portfolio" ? (
                  // His own site mark, exactly as public/favicon.svg draws it: the rounded plate with
                  // the letters knocked out, so it still reads as one colour at this size.
                  <svg viewBox="0 0 64 64" focusable="false" aria-hidden="true">
                    <rect width="64" height="64" rx="14" fill="currentColor" />
                    <g fill="var(--panel)" transform={iconTransform.portfolio}>
                      {iconPaths.portfolio.map((d) => (
                        <path key={d.slice(0, 24)} d={d} />
                      ))}
                    </g>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true">
                    {iconPaths[account.icon].map((d) => (
                      <path key={d.slice(0, 24)} d={d} />
                    ))}
                  </svg>
                )}
              </span>
              <span className="link-body">
                <span className="link-label">{account.label[lang]}</span>
                {account.handle ? <span className="link-handle">{account.handle}</span> : null}
              </span>
              <ArrowUpRight className="link-arrow" size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>

      <footer className="links-foot">
        <a href={lang === "ar" ? `${SITE}/ar/` : `${SITE}/`}>{t.backToSite}</a>
        <span>{t.footerNote}</span>
      </footer>

      <Analytics />
    </main>
  );
}
