import { flags } from "./site-content";

type Copy = { ar: string; en: string };

/** True once the visitor has switched the page to English. The server always renders Arabic. */
export const isEnglish = () =>
  flags.englishEnabled && typeof document !== "undefined" && document.documentElement.lang === "en";

/** Picks the text for the current language; read at render time so a switch re-renders it. */
export const pick = (copy: Copy) => (isEnglish() ? copy.en : copy.ar);
