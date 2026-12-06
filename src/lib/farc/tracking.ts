type TrackerWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  ttq?: { track: (name: string, data: Record<string, unknown>) => void };
};
export const marketingConfig = {
  ga4: import.meta.env["VITE_GA4_ID"] || "",
  gtm: import.meta.env["VITE_GTM_ID"] || "",
  meta: import.meta.env["VITE_META_PIXEL_ID"] || "",
  tiktok: import.meta.env["VITE_TIKTOK_PIXEL_ID"] || "",
  siteUrl: import.meta.env["VITE_SITE_URL"] || "",
  searchConsole: import.meta.env["VITE_SEARCH_CONSOLE_VERIFICATION"] || "",
};
export function track(name: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || localStorage.getItem("farc-consent") !== "accepted") return;
  const w = window as TrackerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...data });
  w.gtag?.("event", name, data);
  w.fbq?.("trackCustom", name, data);
  w.ttq?.track(name, data);
}
function script(src: string, id: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  s.id = id;
  document.head.append(s);
}
export function activateTracking() {
  const w = window as TrackerWindow;
  w.dataLayer = w.dataLayer || [];
  if (marketingConfig.gtm) {
    track("gtm.js", { "gtm.start": Date.now() });
    script(
      `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(marketingConfig.gtm)}`,
      "farc-gtm",
    );
  }
  if (marketingConfig.ga4 && !marketingConfig.gtm) {
    script(
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(marketingConfig.ga4)}`,
      "farc-ga4",
    );
    w.gtag = function () {
      w.dataLayer?.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", marketingConfig.ga4, { send_page_view: false });
  }
  // Meta and TikTok IDs can be deployed through the consent-gated GTM container;
  // events above also support their SDKs if supplied by that container.
}
