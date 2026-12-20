// Structured data for both language pages, generated at build time so the head of each page carries
// one consistent graph: a ProfilePage about one person, the site it belongs to, and the Person node.
// The Person node is what lets Google tie the page to the name instead of reading it as a generic
// developer site.
export const SITE = "https://yassersaid.vercel.app";

const websiteNode = () => ({
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: "Yasser Said",
  inLanguage: ["en", "ar"],
  author: { "@id": `${SITE}/#person` },
});

const personNode = () => ({
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: "Yasser Said",
  alternateName: ["ياسر سعيد", "ياسر سعيد شاكر أحمد", "Yasser Said Shaker Ahmad"],
  givenName: "Yasser",
  familyName: "Said",
  url: `${SITE}/`,
  image: `${SITE}/og-image.png`,
  jobTitle: "Frontend Developer",
  description: "Frontend developer in Beni Suef, Egypt, building fast, responsive interfaces with React and JavaScript.",
  email: "mailto:yassarsaid27@gmail.com",
  knowsLanguage: ["ar", "en"],
  nationality: { "@type": "Country", name: "Egypt" },
  address: { "@type": "PostalAddress", addressLocality: "Beni Suef", addressCountry: "EG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Beni Suef University" },
  knowsAbout: ["React", "JavaScript", "HTML", "CSS", "Front-end development"],
  sameAs: ["https://github.com/yassarsaid27", "https://www.linkedin.com/in/yasser-said-7m"],
});

const graph = (pageUrl, pageName, lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl}#profile`,
      url: pageUrl,
      name: pageName,
      inLanguage: lang,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#person` },
      mainEntity: { "@id": `${SITE}/#person` },
    },
    websiteNode(),
    personNode(),
  ],
});

export function structuredData(lang) {
  const pageUrl = lang === "ar" ? `${SITE}/ar/` : `${SITE}/`;
  const pageName =
    lang === "ar" ? "ياسر سعيد — مطوّر واجهات أمامية في بني سويف" : "Yasser Said — Frontend Developer in Beni Suef";
  return graph(pageUrl, pageName, lang);
}

// The links page is about the same person, so it carries the same Person @id: the two pages point at
// one entity rather than two.
export function structuredDataLinks(lang) {
  const pageUrl = lang === "ar" ? `${SITE}/ar/links/` : `${SITE}/links/`;
  const pageName = lang === "ar" ? "ياسر سعيد — كل روابطي" : "Yasser Said — All my links";
  return graph(pageUrl, pageName, lang);
}
