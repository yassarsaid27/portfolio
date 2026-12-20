// Pinned subject: a portfolio for Yasser Said, React front-end developer.
// Plan: a dark, editorial developer console with lime signal color, oversized headline, and project cards that feel like shipped products.
// Bilingual: every string comes from src/content.js; the language switch swaps the whole page and flips the document to RTL for Arabic.
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Award, Check, Code2, Github, Linkedin, Mail, Send, MessageCircle, GraduationCap, BookOpen, Heart, Sun, Moon, Languages } from "lucide-react";
import "./index.css";
import "./certificates.css";
import { Analytics } from "@vercel/analytics/react";
import CertificateDialog from "./CertificateDialog.jsx";

const FORM_ENDPOINT = "https://formspree.io/f/mqpbpobq";
// His accounts page is its own site now, deployed from its own repository.
const ACCOUNTS_SITE = "https://yassersaid-accounts.vercel.app/";
import "./photo.css";
import portrait from "./assets/yasser-cutout.png";
import novaShot from "./assets/project-nova.jpg";
import fintrackShot from "./assets/project-fintrack.jpg";
import urbankicksShot from "./assets/project-urbankicks.jpg";
import { content } from "./content";

const projects = [
  { number: "01", title: "Nova Store", tags: ["React", "React Router", "Vite", "LocalStorage"], color: "coral", image: novaShot, live: "https://yassarsaid27.github.io/nova-store/", repo: "https://github.com/yassarsaid27/nova-store" },
  { number: "02", title: "FinTrack Pro", tags: ["HTML", "CSS", "JavaScript", "LocalStorage"], color: "violet", image: fintrackShot, live: "https://yassarsaid27.github.io/fintrack-dashboard/", repo: "https://github.com/yassarsaid27/fintrack-dashboard" },
  { number: "03", title: "UrbanKicks", tags: ["HTML", "CSS", "JavaScript", "Responsive"], color: "blue", image: urbankicksShot, live: "https://yassarsaid27.github.io/urbankicks-store/", repo: "https://github.com/yassarsaid27/urbankicks-store" },
];

const educationIcons = [GraduationCap, BookOpen, BookOpen, BookOpen, Heart];

function initialTheme() {
  try {
    const stored = window.localStorage.getItem("ys-theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch (error) {
    // storage unavailable: the site stays on its designed default
  }
  return "dark";
}

function initialLang() {
  try {
    // The prerendered pages are / (English) and /ar/ (Arabic), so the path is the first answer.
    if (window.location.pathname.replace(/index\.html$/, "").startsWith(`${import.meta.env.BASE_URL}ar/`)) return "ar";
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "ar" || fromUrl === "en") return fromUrl;
    const stored = window.localStorage.getItem("ys-lang");
    if (stored === "ar" || stored === "en") return stored;
  } catch (error) {
    // storage or URL parsing unavailable: fall through to the browser language
  }
  if (typeof navigator === "undefined") return "en";
  return (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
}

export default function App({ forcedLang }) {
  const [lang, setLang] = useState(() => forcedLang || initialLang());
  const [theme, setTheme] = useState(initialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const menuPanelRef = useRef(null);
  const [formState, setFormState] = useState("idle");
  const [certificateIndex, setCertificateIndex] = useState(null);
  const closeCertificate = useCallback(() => setCertificateIndex(null), []);

  const submitForm = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setFormState("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          service: data.get("service"),
          message: data.get("message"),
          _subject: `New project inquiry from ${data.get("name")}`,
        }),
      });
      if (response.ok) {
        setFormState("sent");
        form.reset();
      } else {
        setFormState("error");
      }
    } catch (error) {
      setFormState("error");
    }
  };
  const t = content[lang];
  const certificateItem = certificateIndex === null ? null : t.education.items[certificateIndex];
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  // The header menu: Escape closes it, a click outside closes it, and focus lands on the first
  // item when it opens so it can be used without a mouse.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (menuPanelRef.current?.contains(event.target)) return;
      if (menuButtonRef.current?.contains(event.target)) return;
      setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    menuPanelRef.current?.querySelector("button, a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem("ys-theme", theme); } catch (error) { /* private mode: the choice just does not persist */ }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.meta.title;
    try { window.localStorage.setItem("ys-lang", lang); } catch (error) { /* private mode: the choice just does not persist */ }
    // Keep the address in step with the language the page is showing: /ar/ or /.
    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    const base = import.meta.env.BASE_URL;
    const canonical = lang === "ar" ? `${base}ar/` : base;
    if (window.location.pathname !== canonical) url.pathname = canonical;
    window.history.replaceState(null, "", url);
  }, [lang, t.meta.title]);

  return (
    <main className="site-shell">
      <nav className="nav">
        <button className="logo" onClick={() => scrollTo("top")} aria-label={t.nav.topAria}><span>YS</span><i> / </i><b>{t.nav.logoWord}</b></button>
        <button
          ref={menuButtonRef}
          className={`menu-button ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t.nav.menuAria}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          <span /><span /><span />
        </button>
        {menuOpen && (
          <div className="menu-panel" id="site-menu" ref={menuPanelRef} aria-label={t.nav.menuLabel}>
            <div className="menu-items">
              {["work", "services", "about", "education", "contact"].map((item) => (
                <button key={item} onClick={() => scrollTo(item)}>{t.nav[item]} <ArrowUpRight size={14} /></button>
              ))}
              {/* His accounts page lives on its own address now, so this is a real link out, not a section. */}
              <a href={ACCOUNTS_SITE} target="_blank" rel="noreferrer">{t.nav.accounts} <ArrowUpRight size={14} /></a>
            </div>
            <div className="menu-foot">
              <button className="menu-control" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}>
                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                <span>{t.nav.themeLabel}</span>
              </button>
              <button className="menu-control" onClick={() => setLang(lang === "en" ? "ar" : "en")} aria-label={t.nav.switchAria} lang={lang === "en" ? "ar" : "en"}>
                <Languages size={14} />
                <span>{t.nav.langLabel}</span>
                <b>{t.nav.switchLabel}</b>
              </button>
            </div>
            <button className="button button-primary menu-cta" onClick={() => scrollTo("contact")}>{t.nav.cta} <ArrowUpRight size={16} /></button>
          </div>
        )}
      </nav>

      <section className="hero section-pad" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> {t.hero.available} <span className="eyebrow-line" /></div>
          <h1><span className="hero-name">{t.hero.name}</span>{t.hero.title}<br /><em>{t.hero.titleEm}</em></h1>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => scrollTo("work")}>{t.hero.viewWork} <ArrowUpRight size={17} /></button>
            <button className="text-link" onClick={() => scrollTo("contact")}>{t.hero.startConversation} <span>↗</span></button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-portrait"><img src={portrait} alt={t.hero.portraitAlt} /><span>{t.code.label}</span></div>
          <div className="code-card">
            <div className="code-top"><span className="dots"><i /><i /><i /></span><span>{t.code.file}</span><Code2 size={15} /></div>
            <div className="code-body">
              <p><span className="ln">01</span><b className="pink">const</b> <span className="green">developer</span> = {"{"}</p>
              <p><span className="ln">02</span>&nbsp;&nbsp;name: <span className="yellow">{t.code.name}</span>,</p>
              <p><span className="ln">03</span>&nbsp;&nbsp;role: <span className="yellow">{t.code.role}</span>,</p>
              <p><span className="ln">04</span>&nbsp;&nbsp;stack: [<span className="yellow">"React"</span>, <span className="yellow">"CSS"</span>],</p>
              <p><span className="ln">05</span>&nbsp;&nbsp;detail: <span className="yellow">{t.code.detail}</span>,</p>
              <p><span className="ln">06</span>{"}"}</p>
              <p><span className="ln">07</span><span className="cursor" /></p>
            </div>
          </div>
          <div className="shape shape-green" /><div className="shape shape-pink" />
        </div>
      </section>

      <div className="ticker"><div>{[0, 1, 2, 3, 0, 1, 2, 3].map((index) => <span key={index}>{t.ticker[index]} <span>✦</span></span>)}</div></div>

      <section className="work section-pad" id="work">
        <div className="section-heading"><div><p className="eyebrow small">{t.work.eyebrow}</p><h2>{t.work.title}<br /><em>{t.work.titleEm}</em></h2></div></div>
        <div className="project-grid">{projects.map((project, index) => <article className={`project-card ${project.color}`} key={project.number}>
          <a className="project-visual" href={project.live} target="_blank" rel="noreferrer" aria-label={`${t.work.openAria}: ${project.title}`}><span className="project-number">{project.number}</span><img src={project.image} alt={`${project.title}`} /><ArrowUpRight className="project-arrow" size={25} /></a>
          <div className="project-info"><div><p className="project-type">{t.projects[index].type}</p><h3>{project.title}</h3></div><p>{t.projects[index].description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <div className="project-links"><a href={project.live} target="_blank" rel="noreferrer">{t.work.live} <ArrowUpRight size={14} /></a><a href={project.repo} target="_blank" rel="noreferrer"><Github size={14} /> {t.work.code}</a></div>
          </div>
        </article>)}</div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-heading"><div><p className="eyebrow small">{t.services.eyebrow}</p><h2>{t.services.title}<br /><em>{t.services.titleEm}</em></h2></div></div>
        <div className="services-grid">{t.services.items.map((item, index) => <article className="service-card" key={item.title}>
          <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>)}</div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-content"><p className="eyebrow small">{t.about.eyebrow}</p><h2>{t.about.title}<br /><em>{t.about.titleEm}</em></h2><p>{t.about.p1}</p><p>{t.about.p2}</p><div className="skills">{t.skills.map(skill => <span key={skill}><Check size={14} /> {skill}</span>)}</div></div>
      </section>

      <section className="education section-pad" id="education">
        <div className="section-heading education-heading"><div><p className="eyebrow small">{t.education.eyebrow}</p><h2>{t.education.title}<br /><em>{t.education.titleEm}</em></h2></div></div>
        <div className="education-timeline">
          {[[0], [1, 2, 3], [4]].map((group, groupIndex) => (
            <div className="education-block" key={groupIndex}>
              <p className="education-block-label">{[t.education.labels.education, t.education.labels.training, t.education.labels.volunteering][groupIndex]}</p>
              {group.map((itemIndex) => {
                const Icon = educationIcons[itemIndex];
                const item = t.education.items[itemIndex];
                const hasCertificate = Boolean(item.certificate) && !item.ongoing;
                const openCertificate = hasCertificate ? () => setCertificateIndex(itemIndex) : undefined;
                return <div className={`education-item${hasCertificate ? " has-cert" : ""}`} key={itemIndex}>
                  <div className="education-icon"><Icon size={itemIndex === 0 ? 22 : 20} /></div>
                  <div className="education-copy" onClick={openCertificate}>{item.kicker && <p className="education-kicker">{item.kicker}</p>}<h3>{item.title}</h3><p className="education-degree">{item.degree}</p><div className="education-meta"><strong>{item.date}</strong>{hasCertificate && <button type="button" className="cert-button" onClick={openCertificate} aria-haspopup="dialog" aria-label={`${t.education.certUi.button}: ${item.title}`}><Award size={13} /> {t.education.certUi.button}</button>}</div></div>
                </div>;
              })}
            </div>
          ))}
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-inner"><p className="eyebrow small">{t.contact.eyebrow}</p><h2>{t.contact.title}<br /><em>{t.contact.titleEm}</em></h2><p>{t.contact.p}</p><a className="button button-primary" href="#contact-form"><Mail size={17} /> {t.contact.button}</a></div>
        <div className="contact-details"><p>{t.contact.label}</p><a href="mailto:yassarsaid27@gmail.com">yassarsaid27@gmail.com <ArrowUpRight size={16} /></a><a className="whatsapp-button" href={`https://wa.me/2001114321601?text=${encodeURIComponent(t.contact.whatsappText)}`} target="_self"><MessageCircle size={17} /> {t.contact.whatsapp}</a><div className="socials"><a href="https://github.com/yassarsaid27" target="_self" aria-label={t.contact.githubAria}><Github size={18} /></a><a href="https://www.linkedin.com/in/yasser-said-7m" target="_self" aria-label={t.contact.linkedinAria}><Linkedin size={18} /></a></div></div>
      </section>

      <section className="contact-form-wrap section-pad" id="contact-form">
        <div className="form-heading"><p className="eyebrow small">{t.form.eyebrow}</p><h3>{t.form.title}<br /><em>{t.form.titleEm}</em></h3></div>
        <form className="contact-form" onSubmit={submitForm}>
          <label>{t.form.name}<input name="name" required type="text" placeholder={t.form.phName} /></label>
          <label>{t.form.email}<input name="email" required type="email" placeholder={t.form.phEmail} /></label>
          <label>{t.form.need}<select name="service" defaultValue=""><option value="" disabled>{t.form.choose}</option>{t.form.options.map((option) => <option key={option}>{option}</option>)}</select></label>
          <label>{t.form.message}<textarea name="message" required rows="4" placeholder={t.form.phMessage} /></label>
          <button className="button button-primary form-submit" type="submit" disabled={formState === "sending"}><Send size={16} /> {formState === "sent" ? t.form.sent : formState === "sending" ? t.form.sending : t.form.submit}</button>
          {formState === "error" ? <p className="form-error" role="alert">{t.form.error} <a href="mailto:yassarsaid27@gmail.com">yassarsaid27@gmail.com</a></p> : null}
        </form>
      </section>

      {certificateItem ? createPortal(<CertificateDialog key={certificateIndex} certificate={certificateItem.certificate} title={certificateItem.title} date={certificateItem.date} labels={t.education.certUi} onClose={closeCertificate} />, document.body) : null}

      <Analytics />
      <footer><span>{t.footer.copy}</span><span>{t.footer.built} <span className="lime">✦</span></span><span>{t.footer.place}</span></footer>
    </main>
  );
}
