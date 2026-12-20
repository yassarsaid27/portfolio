// The accounts shown on /links/, in the order they appear. This file is the only place to edit.
// To add an account: fill in `url` (and `handle` if it should be printed under the name).
// An entry with no `url` is not rendered, so the page never shows a button that goes nowhere.
// `mark` is the two-letter monogram in the square; `label` is what the button says in each language.
export const accounts = [
  {
    id: "portfolio",
    label: { en: "Portfolio", ar: "ملف الأعمال" },
    mark: "YS",
    handle: "yassersaid.vercel.app",
    url: "https://yassersaid.vercel.app/",
  },
  {
    id: "github",
    label: { en: "GitHub", ar: "GitHub" },
    mark: "GH",
    handle: "yassarsaid27",
    url: "https://github.com/yassarsaid27",
  },
  {
    id: "linkedin",
    label: { en: "LinkedIn", ar: "LinkedIn" },
    mark: "IN",
    handle: "yasser-said-7m",
    url: "https://www.linkedin.com/in/yasser-said-7m",
  },
  {
    id: "telegram",
    label: { en: "Telegram", ar: "Telegram" },
    mark: "TG",
    handle: "yassersaid2007",
    url: "https://t.me/yassersaid2007",
  },
  {
    id: "facebook",
    label: { en: "Facebook", ar: "Facebook" },
    mark: "FB",
    handle: "yassersaid2007",
    url: "https://www.facebook.com/yassersaid2007",
  },
  {
    id: "instagram",
    label: { en: "Instagram", ar: "Instagram" },
    mark: "IG",
    handle: "yassersaid2007",
    url: "https://www.instagram.com/yassersaid2007/",
  },
  // TikTok is still coming from him; leave it here with no url so it stays hidden until it arrives.
  { id: "tiktok", label: { en: "TikTok", ar: "TikTok" }, mark: "TT", handle: null, url: null },
  // Email is his call too: url "mailto:yassarsaid27@gmail.com" turns it on.
  { id: "email", label: { en: "Email", ar: "البريد الإلكتروني" }, mark: "@", handle: null, url: null },
];

export const linksCopy = {
  en: {
    pageTitle: "Yasser Said — All my links",
    description: "Every account of Yasser Said in one place: portfolio, GitHub and LinkedIn.",
    brand: "LINKS",
    eyebrow: "All my links",
    name: "Yasser Said",
    role: "Frontend developer in Beni Suef, Egypt. React, JavaScript, and websites that move business forward.",
    backToSite: "Back to the portfolio",
    langLabel: "العربية",
    langAria: "Switch to Arabic",
    footerNote: "© 2026 Yasser Said",
  },
  ar: {
    pageTitle: "ياسر سعيد — كل روابطي",
    description: "كل حسابات ياسر سعيد في مكان واحد: ملف الأعمال، وGitHub، وLinkedIn.",
    brand: "الروابط",
    eyebrow: "كل روابطي",
    name: "ياسر سعيد",
    role: "مطوّر واجهات أمامية في بني سويف، مصر. أبني بـ React وJavaScript مواقع تدفع الأعمال إلى الأمام.",
    backToSite: "الرجوع إلى ملف الأعمال",
    langLabel: "English",
    langAria: "التبديل إلى الإنجليزية",
    footerNote: "© 2026 ياسر سعيد",
  },
};
