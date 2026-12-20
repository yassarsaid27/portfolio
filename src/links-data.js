// The accounts shown on /links/, in the order they appear. This file is the only place to edit.
// To add an account: fill in `url` (and `handle` if it should be printed under the name).
// An entry with no `url` is not rendered, so the page never shows a button that goes nowhere.
// `icon` names the glyph in src/link-icons.js; `label` is what the button says in each language.
export const accounts = [
  {
    id: "portfolio",
    label: { en: "Portfolio", ar: "ملف الأعمال" },
    icon: "portfolio",
    handle: "yassersaid.vercel.app",
    url: "https://yassersaid.vercel.app/",
  },
  {
    id: "github",
    label: { en: "GitHub", ar: "جيت هب" },
    icon: "github",
    handle: "yassarsaid27",
    url: "https://github.com/yassarsaid27",
  },
  {
    id: "linkedin",
    label: { en: "LinkedIn", ar: "لينكد إن" },
    icon: "linkedin",
    handle: "yasser-said-7m",
    url: "https://www.linkedin.com/in/yasser-said-7m",
  },
  {
    id: "call",
    label: { en: "Call", ar: "اتصال" },
    icon: "call",
    handle: "+20 111 432 1601",
    url: "tel:+201114321601",
  },
  {
    id: "whatsapp",
    label: { en: "WhatsApp", ar: "واتساب" },
    icon: "whatsapp",
    handle: "+20 111 432 1601",
    url: "https://wa.me/201114321601",
  },
  {
    id: "telegram",
    label: { en: "Telegram", ar: "تيليجرام" },
    icon: "telegram",
    handle: "yassersaid2007",
    url: "https://t.me/yassersaid2007",
  },
  {
    id: "facebook",
    label: { en: "Facebook", ar: "فيسبوك" },
    icon: "facebook",
    handle: "yassersaid2007",
    url: "https://www.facebook.com/yassersaid2007",
  },
  {
    id: "instagram",
    label: { en: "Instagram", ar: "إنستجرام" },
    icon: "instagram",
    handle: "yassersaid2007",
    url: "https://www.instagram.com/yassersaid2007/",
  },
  {
    id: "tiktok",
    label: { en: "TikTok", ar: "تيك توك" },
    icon: "tiktok",
    handle: "@yassersaid344",
    url: "https://www.tiktok.com/@yassersaid344",
  },
  // Email is his call too: url "mailto:yassarsaid27@gmail.com" turns it on.
  { id: "email", label: { en: "Email", ar: "البريد الإلكتروني" }, icon: "email", handle: null, url: null },
];

// Each page carries one language only: no Arabic characters on the English page, no English words
// on the Arabic one. Names of platforms and places are given in the script of the page, the way the
// site's own WhatsApp row already did. Account handles and web addresses stay as they are, because
// they are identifiers, not words.
export const linksCopy = {
  en: {
    pageTitle: "Yasser Said Shaker Ahmad — All my links",
    description: "Every account of Yasser Said Shaker Ahmad in one place: portfolio, GitHub, LinkedIn, phone and WhatsApp.",
    brand: "LINKS",
    eyebrow: "All my links",
    name: "Yasser Said Shaker Ahmad",
    alias: "Yasser Said",
    photoAlt: "Yasser Said",
    role: "Frontend developer in Beni Suef, Egypt. React, JavaScript, and websites that move business forward.",
    backToSite: "Back to the portfolio",
    langLabel: "AR",
    langAria: "Switch to Arabic",
    footerNote: "© 2026 Yasser Said",
  },
  ar: {
    pageTitle: "ياسر سعيد شاكر أحمد — كل روابطي",
    description: "كل حسابات ياسر سعيد شاكر أحمد في مكان واحد: ملف الأعمال، وجيت هب، ولينكد إن، والهاتف، وواتساب.",
    brand: "الروابط",
    eyebrow: "كل روابطي",
    name: "ياسر سعيد شاكر أحمد",
    alias: "ياسر سعيد",
    photoAlt: "ياسر سعيد",
    role: "مطوّر واجهات أمامية في بني سويف، مصر. أبني بـ React مواقع تدفع الأعمال إلى الأمام.",
    backToSite: "الرجوع إلى ملف الأعمال",
    langLabel: "EN",
    langAria: "التبديل إلى الإنجليزية",
    footerNote: "© 2026 ياسر سعيد",
  },
};
