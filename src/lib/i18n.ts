import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "@/locales/en.json";
import ro from "@/locales/ro.json";
import de from "@/locales/de.json";
import fr from "@/locales/fr.json";
import it from "@/locales/it.json";
import es from "@/locales/es.json";

export const SUPPORTED_LANGS = [
  { code: "en", label: "EN" },
  { code: "ro", label: "RO" },
  { code: "de", label: "DE" },
  { code: "fr", label: "FR" },
  { code: "it", label: "IT" },
  { code: "es", label: "ES" },
] as const;

export type LangCode = (typeof SUPPORTED_LANGS)[number]["code"];

const LANG_KEY = "panelradiant.lang";
const SUPPORTED = SUPPORTED_LANGS.map((l) => l.code);

function getSavedLang(): string {
  try {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem(LANG_KEY) : null;
    if (saved && SUPPORTED.includes(saved as any)) return saved;
  } catch { /* private browsing */ }
  return "en";
}

if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        ro: { translation: ro },
        de: { translation: de },
        fr: { translation: fr },
        it: { translation: it },
        es: { translation: es },
      },
      lng: getSavedLang(),
      fallbackLng: "en",
      supportedLngs: SUPPORTED,
      interpolation: { escapeValue: false },
      initImmediate: false,
      react: { useSuspense: false },
    });

  // Persist every language change to localStorage
  i18n.on("languageChanged", (lng) => {
    try { if (typeof window !== "undefined") window.localStorage.setItem(LANG_KEY, lng); } catch { /* ignore */ }
  });
}

export default i18n;
