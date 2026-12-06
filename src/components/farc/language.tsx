import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Copy, Language } from "@/lib/farc/content";
const Context = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: (copy: Copy) => string;
}>({ lang: "en", setLang: () => {}, t: (copy) => copy.en });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLanguage] = useState<Language>("en");
  useEffect(() => {
    const saved = localStorage.getItem("farc-language");
    if (saved === "ar") setLanguage("ar");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  function setLang(value: Language) {
    setLanguage(value);
    localStorage.setItem("farc-language", value);
  }
  return (
    <Context.Provider value={{ lang, setLang, t: (copy) => copy[lang] }}>
      {children}
    </Context.Provider>
  );
}
export const useLanguage = () => useContext(Context);
