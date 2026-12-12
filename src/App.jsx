// Pinned subject: a portfolio for Yasser Said, React front-end developer.
// Plan: a dark, editorial developer console with lime signal color, oversized headline, and project cards that feel like shipped products.
import { useState } from "react";
import { ArrowUpRight, Check, Code2, Github, Linkedin, Mail, Menu, X, Send, MessageCircle, GraduationCap, BookOpen, Heart } from "lucide-react";
import "./index.css";
import "./photo.css";
import portrait from "./assets/yasser-cutout.png";
import novaShot from "./assets/project-nova.jpg";
import fintrackShot from "./assets/project-fintrack.jpg";
import urbankicksShot from "./assets/project-urbankicks.jpg";

const projects = [
  { number: "01", title: "Nova Store", type: "React / Full-stack", description: "An Arabic RTL storefront with product browsing, search, favourites, cart, accounts and real orders, backed by a REST API.", tags: ["React", "React Router", "Express", "REST API"], color: "coral", image: novaShot, live: "https://nova-store-fullstack.vercel.app", repo: "https://github.com/yassarsaid27/nova-store-fullstack" },
  { number: "02", title: "FinTrack Pro", type: "HTML / CSS / JavaScript", description: "A finance dashboard with balance, income and spending KPIs, a category spending chart, and a searchable transaction table saved in the browser.", tags: ["HTML", "CSS", "JavaScript", "LocalStorage"], color: "violet", image: fintrackShot, live: "https://yassarsaid27.github.io/fintrack-dashboard/", repo: "https://github.com/yassarsaid27/fintrack-dashboard" },
  { number: "03", title: "UrbanKicks", type: "HTML / CSS / JavaScript", description: "A sneaker and apparel store built without a framework: live search, category filters, a slide-out cart and a layout that holds up on mobile.", tags: ["HTML", "CSS", "JavaScript", "Responsive"], color: "blue", image: urbankicksShot, live: "https://yassarsaid27.github.io/urbankicks-store/", repo: "https://github.com/yassarsaid27/urbankicks-store" },
];

const skills = ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "React Router", "Vite", "Node.js & Express", "REST APIs", "Bootstrap 5", "Git & GitHub", "Responsive Design", "UI Implementation"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return (
    <main className="site-shell">
      <nav className="nav">
        <button className="logo" onClick={() => scrollTo("top")} aria-label="Back to top"><span>YS</span><i> / </i><b>FRONT-END</b></button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["work", "about", "education", "contact"].map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <button className="nav-cta" onClick={() => scrollTo("contact")}>Let’s talk <ArrowUpRight size={16} /></button>
      </nav>

      <section className="hero section-pad" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> Available for freelance projects <span className="eyebrow-line" /></div>
          <h1>Websites that<br /><em>move business forward.</em></h1>
          <p className="hero-sub">I’m Yasser Said, a React front-end developer helping businesses and individuals launch modern, responsive websites that look credible and convert attention into action.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => scrollTo("work")}>View my work <ArrowUpRight size={17} /></button>
            <button className="text-link" onClick={() => scrollTo("contact")}>Start a conversation <span>↗</span></button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-portrait"><img src={portrait} alt="Yasser Said" /><span>YASSER / FRONT-END</span></div>
          <div className="code-card">
            <div className="code-top"><span className="dots"><i /><i /><i /></span><span>yasser.jsx</span><Code2 size={15} /></div>
            <div className="code-body">
              <p><span className="ln">01</span><b className="pink">const</b> <span className="green">developer</span> = {"{"}</p>
              <p><span className="ln">02</span>&nbsp;&nbsp;name: <span className="yellow">"Yasser Said"</span>,</p>
              <p><span className="ln">03</span>&nbsp;&nbsp;role: <span className="yellow">"Front-end Dev"</span>,</p>
              <p><span className="ln">04</span>&nbsp;&nbsp;stack: [<span className="yellow">"React"</span>, <span className="yellow">"CSS"</span>],</p>
              <p><span className="ln">05</span>&nbsp;&nbsp;detail: <span className="yellow">"matters"</span>,</p>
              <p><span className="ln">06</span>{"}"}</p>
              <p><span className="ln">07</span><span className="cursor" /></p>
            </div>
          </div>
          <div className="shape shape-green" /><div className="shape shape-pink" />
        </div>
      </section>

      <div className="ticker"><div>REACT <span>✦</span> RESPONSIVE DESIGN <span>✦</span> CLEAN CODE <span>✦</span> GOOD EXPERIENCES <span>✦</span> REACT <span>✦</span> RESPONSIVE DESIGN <span>✦</span> CLEAN CODE <span>✦</span></div></div>

      <section className="work section-pad" id="work">
        <div className="section-heading"><div><p className="eyebrow small">Selected work</p><h2>Work that earns<br /><em>attention.</em></h2></div><p className="section-note">Three shipped projects. Every card opens the live site, and the code is on GitHub.</p></div>
        <div className="project-grid">{projects.map((project) => <article className={`project-card ${project.color}`} key={project.number}>
          <a className="project-visual" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live site`}><span className="project-number">{project.number}</span><img src={project.image} alt={`${project.title} home page`} /><ArrowUpRight className="project-arrow" size={25} /></a>
          <div className="project-info"><div><p className="project-type">{project.type}</p><h3>{project.title}</h3></div><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <div className="project-links"><a href={project.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={14} /></a><a href={project.repo} target="_blank" rel="noreferrer"><Github size={14} /> Code</a></div>
          </div>
        </article>)}</div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-content"><p className="eyebrow small">Why clients choose me</p><h2>Clear thinking.<br /><em>Clean execution.</em></h2><p>I’m a Computer Science student at Beni Suef University and a Front-End Developer focused on building modern, responsive websites with React.</p><p>I learn by shipping: the projects above are real sites you can open, from a full-stack store to a finance dashboard. Alongside my studies I work with student clubs and volunteer teams, where I handle PR, host events and keep schedules moving.</p><div className="skills">{skills.map(skill => <span key={skill}><Check size={14} /> {skill}</span>)}</div></div>
      </section>
      <section className="education section-pad" id="education">
        <div className="section-heading education-heading"><div><p className="eyebrow small">Education & experience</p><h2>Building the<br /><em>foundation.</em></h2></div><p className="section-note">Computer science at university, front-end training, and volunteer work with Life Makers Clubs.</p></div>
        <div className="education-timeline">
          <div className="education-block">
            <p className="education-block-label">Education</p>
            <div className="education-item">
              <div className="education-icon"><GraduationCap size={22} /></div>
              <div className="education-copy"><h3>Beni Suef University</h3><p className="education-degree">Computer Science, Faculty of Science</p><div className="education-meta"><strong>2025 — 2029</strong></div></div>
            </div>
          </div>
          <div className="education-block">
            <p className="education-block-label">Training &amp; programs</p>
            <div className="education-item">
              <div className="education-icon"><BookOpen size={20} /></div>
              <div className="education-copy"><h3>Digital Egypt Pioneers Initiative</h3><p className="education-degree">React Frontend Web Developer track</p><div className="education-meta"><strong>Jul 2026 — Dec 2026</strong></div></div>
            </div>
            <div className="education-item">
              <div className="education-icon"><BookOpen size={20} /></div>
              <div className="education-copy"><p className="education-kicker">Frontend track</p><h3>GDG on Campus CIC</h3><p className="education-degree">React front-end track: weekly sessions, assignments and a Bootstrap project.</p><div className="education-meta"><strong>Nov 2026 — Present</strong></div></div>
            </div>
            <div className="education-item">
              <div className="education-icon"><BookOpen size={20} /></div>
              <div className="education-copy"><p className="education-kicker">Web development</p><h3>ITIDA / Creativa</h3><p className="education-degree">Web Development Program, 35 hours.</p><div className="education-meta"><strong>Nov 2026</strong></div></div>
            </div>
          </div>
          <div className="education-block">
            <p className="education-block-label">Volunteering</p>
            <div className="education-item">
              <div className="education-icon"><Heart size={20} /></div>
              <div className="education-copy"><h3>Life Makers Clubs — Beni Suef University</h3><p className="education-degree">PR Committee now, IT Committee for six months before that. Faculty welcome day with the student attraction team, announcements and hosting, competitions and schedules.</p><div className="education-meta"><strong>Apr 2026 — Present</strong></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-inner"><p className="eyebrow small">Ready to start?</p><h2>Let’s build<br /><em>something useful.</em></h2><p>Tell me what you’re building. I’ll bring the front-end thinking, clear communication, and a polished result you can be proud to share.</p><a className="button button-primary" href="#contact-form"><Mail size={17} /> Start a project</a></div>
        <div className="contact-details"><p>CONTACT</p><a href="mailto:yassarsaid27@gmail.com">yassarsaid27@gmail.com <ArrowUpRight size={16} /></a><a className="whatsapp-button" href="https://wa.me/2001114321601?text=Hi%20Yasser%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project." target="_self"><MessageCircle size={17} /> WhatsApp me</a><div className="socials"><a href="https://github.com/yassarsaid27" target="_self" aria-label="Yasser Said on GitHub"><Github size={18} /></a><a href="https://www.linkedin.com/in/yasser-said-6a616b387" target="_self" aria-label="Yasser Said on LinkedIn"><Linkedin size={18} /></a></div></div>
      </section>
      <section className="contact-form-wrap section-pad" id="contact-form">
        <div className="form-heading"><p className="eyebrow small">Project brief</p><h3>Tell me what you’re<br /><em>working on.</em></h3></div>
        <form className="contact-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const subject = encodeURIComponent(`New project inquiry from ${data.get("name")}`); const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nService: ${data.get("service")}\n\nProject details:\n${data.get("message")}`); window.location.href = `mailto:yassarsaid27@gmail.com?subject=${subject}&body=${body}`; setFormSent(true); }}>
          <label>Your name<input name="name" required type="text" placeholder="Yasser Said" /></label>
          <label>Email address<input name="email" required type="email" placeholder="you@example.com" /></label>
          <label>What do you need?<select name="service" defaultValue=""><option value="" disabled>Choose a service</option><option>React website</option><option>Landing page</option><option>Responsive redesign</option><option>Something else</option></select></label>
          <label>Tell me about the project<textarea name="message" required rows="4" placeholder="A few words about your idea, timeline, or goals..." /></label>
          <button className="button button-primary form-submit" type="submit"><Send size={16} /> {formSent ? "Message received" : "Send project brief"}</button>
        </form>
      </section>
      <footer><span>© 2026 Yasser Said</span><span>Built with React <span className="lime">✦</span></span><span>Cairo, Egypt</span></footer>
    </main>
  );
}
