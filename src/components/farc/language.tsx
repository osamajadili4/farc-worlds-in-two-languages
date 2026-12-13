import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Localized as Copy } from "@/lib/farc/site-content";
import { flags } from "@/lib/farc/site-content";
type Language = "en" | "ar";
const Context = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: (copy: Copy) => string;
}>({
  lang: flags.englishEnabled ? "en" : "ar",
  setLang: () => {},
  t: (copy) => (flags.englishEnabled ? copy.en : copy.ar),
});
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLanguage] = useState<Language>(flags.englishEnabled ? "en" : "ar");
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("farc-language");
    } catch {
      // Language preferences are optional; keep the default language if storage is blocked.
    }
    if (flags.englishEnabled && (saved === "ar" || saved === "en")) setLanguage(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  function setLang(value: Language) {
    if (!flags.englishEnabled) return;
    document.documentElement.lang = value;
    document.documentElement.dir = value === "ar" ? "rtl" : "ltr";
    setLanguage(value);
    try {
      window.localStorage.setItem("farc-language", value);
    } catch {
      // The current session still changes language even when it cannot be persisted.
    }
  }
  return (
    <Context.Provider value={{ lang, setLang, t: (copy) => copy[lang] }}>
      {children}
    </Context.Provider>
  );
}
export const useLanguage = () => useContext(Context);
