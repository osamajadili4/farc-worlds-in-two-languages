import { isEnglish } from "./locale";

/** Arabic-Indic digits in Arabic, Latin digits once the page is switched to English. */
const LOCALE = "ar-SA-u-nu-arab";

export function formatNumber(value: number, minDigits = 1): string {
  return new Intl.NumberFormat(isEnglish() ? "en-US" : LOCALE, {
    minimumIntegerDigits: minDigits,
    useGrouping: false,
  }).format(value);
}
