/** Arabic-Indic digits regardless of the browser's default numbering system. */
const LOCALE = "ar-SA-u-nu-arab";

export function formatNumber(value: number, minDigits = 1): string {
  return new Intl.NumberFormat(LOCALE, {
    minimumIntegerDigits: minDigits,
    useGrouping: false,
  }).format(value);
}
