import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { Localized as Copy } from "@/lib/farc/site-content";
import { flags } from "@/lib/farc/site-content";
type Language = "en" | "ar";
const Context = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: (copy: Copy) => string;
}>({
  lang: "ar",
  setLang: () => {},
  t: (copy) => copy.ar,
});
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLanguage] = useState<Language>("ar");
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("farc-language");
    } catch {
      // Language preferences are optional; keep the default language if storage is blocked.
    }
    if (flags.englishEnabled && (saved === "ar" || saved === "en")) {
      document.documentElement.lang = saved;
      document.documentElement.dir = saved === "ar" ? "rtl" : "ltr";
      setLanguage(saved);
    }
  }, []);
  function setLang(value: Language) {
    if (!flags.englishEnabled || value === document.documentElement.lang) return;
    const apply = () => {
      document.documentElement.lang = value;
      document.documentElement.dir = value === "ar" ? "rtl" : "ltr";
      setLanguage(value);
    };
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => unknown;
    };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Slide the whole page toward the new reading direction: the layout flips between
      // right-to-left and left-to-right, so an instant swap looks like a jump.
      const root = document.documentElement;
      root.dataset["routeMotion"] = "lang";
      root.dataset["langTo"] = value;
      doc.startViewTransition(() => flushSync(apply));
      window.setTimeout(() => {
        delete root.dataset["routeMotion"];
        delete root.dataset["langTo"];
      }, 900);
    } else {
      apply();
    }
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
