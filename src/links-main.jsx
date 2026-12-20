import React from "react";
import ReactDOM from "react-dom/client";
import LinksPage from "./LinksPage.jsx";

// The two prerendered pages are /links/ (English) and /ar/links/ (Arabic), so the path picks the language.
const lang = /(^|\/)ar\/links\//.test(window.location.pathname) ? "ar" : "en";
document.documentElement.lang = lang;
document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LinksPage lang={lang} />
  </React.StrictMode>,
);
