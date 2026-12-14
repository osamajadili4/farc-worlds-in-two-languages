type Params = Record<string, unknown>;
type Gtag = (...args: unknown[]) => void;
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};
type Ttq = unknown[] & {
  methods: string[];
  _i?: Record<string, unknown>;
  _u?: Record<string, string>;
  _t?: Record<string, number>;
  _o?: Record<string, unknown>;
  load: (id: string) => void;
  page: () => void;
  track: (name: string, data?: Params) => void;
  [method: string]: unknown;
};
type TrackerWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Gtag;
  fbq?: Fbq;
  _fbq?: Fbq;
  ttq?: Ttq;
  TiktokAnalyticsObject?: string;
};

export const marketingConfig = {
  ga4: import.meta.env["VITE_GA4_ID"] || "",
  gtm: import.meta.env["VITE_GTM_ID"] || "",
  meta: import.meta.env["VITE_META_PIXEL_ID"] || "",
  tiktok: import.meta.env["VITE_TIKTOK_PIXEL_ID"] || "",
  siteUrl: import.meta.env["VITE_SITE_URL"] || "",
  searchConsole: import.meta.env["VITE_SEARCH_CONSOLE_VERIFICATION"] || "",
};

const CONSENT_KEY = "farc-consent";
const META_STANDARD = new Set([
  "PageView",
  "Lead",
  "Contact",
  "ViewContent",
  "Search",
  "CompleteRegistration",
  "Schedule",
]);
let activated = false;
let lastPageViewPath: string | null = null;

export function hasConsent(): boolean {
  return getConsent() === "accepted";
}

/** Reads consent safely in browsers where storage is unavailable or blocked. */
export function getConsent(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

/** Stores consent when possible; the caller can still keep the choice in UI state. */
export function setConsent(value: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
    return true;
  } catch {
    return false;
  }
}

function injectScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  s.id = id;
  document.head.append(s);
}

function loadGtm(w: TrackerWindow, id: string) {
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  injectScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`, "farc-gtm");
}

function loadGa4(w: TrackerWindow, id: string) {
  w.dataLayer = w.dataLayer || [];
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`, "farc-ga4");
  // gtag.js expects the native `arguments` object, not an array.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer?.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", id, { send_page_view: false });
}

function loadMeta(w: TrackerWindow, id: string) {
  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    w.fbq = fbq;
    w._fbq = w._fbq || fbq;
    injectScript("https://connect.facebook.net/en_US/fbevents.js", "farc-meta");
  }
  w.fbq("init", id, {}, { agent: "lovable" });
}

function loadTikTok(w: TrackerWindow, id: string) {
  if (!w.ttq) {
    w.TiktokAnalyticsObject = "ttq";
    const ttq = [] as unknown as Ttq;
    ttq.methods = [
      "page",
      "track",
      "identify",
      "instances",
      "debug",
      "on",
      "off",
      "once",
      "ready",
      "alias",
      "group",
      "enableCookie",
      "disableCookie",
    ];
    ttq._i = {};
    ttq._u = {};
    ttq._t = {};
    ttq._o = {};
    const setAndDefer = (target: Ttq, method: string) => {
      target[method] = (...args: unknown[]) => target.push([method, ...args]);
    };
    for (const m of ttq.methods) {
      setAndDefer(ttq, m);
    }
    ttq.load = (pixelId: string) => {
      if (ttq._i?.[pixelId]) return;
      ttq._i ??= {};
      ttq._u ??= {};
      ttq._t ??= {};
      ttq._o ??= {};
      ttq._i[pixelId] = [];
      ttq._u[pixelId] = "https://analytics.tiktok.com/i18n/pixel/events.js";
      ttq._t[pixelId] = Date.now();
      ttq._o[pixelId] = {};
      injectScript(
        `${ttq._u[pixelId]}?sdkid=${encodeURIComponent(pixelId)}&lib=ttq`,
        "farc-tiktok",
      );
    };
    w.ttq = ttq;
  }
  w.ttq.load(id);
}

/** Loads configured vendors once, and only after analytics consent. */
export function activateTracking(): boolean {
  if (activated || !hasConsent()) return activated;
  activated = true;
  const w = window as TrackerWindow;
  w.dataLayer = w.dataLayer || [];
  const { gtm, ga4, meta, tiktok } = marketingConfig;
  if (gtm) loadGtm(w, gtm);
  else if (ga4) loadGa4(w, ga4);
  if (meta) loadMeta(w, meta);
  if (tiktok) loadTikTok(w, tiktok);
  return true;
}

type VendorOptions = {
  /** TikTok event name to send instead of `name`, e.g. a standard event. */
  tiktokEvent?: string;
  /** Meta standard event name to send instead of `name`. */
  metaEvent?: string;
};

/** Sends an event to every loaded vendor; no-op without consent. */
export function trackEvent(name: string, params: Params = {}, options: VendorOptions = {}) {
  if (!hasConsent()) return;
  activateTracking();
  const w = window as TrackerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...params });
  w.gtag?.("event", name, params);
  if (options.metaEvent) w.fbq?.("track", options.metaEvent, params);
  else w.fbq?.(META_STANDARD.has(name) ? "track" : "trackCustom", name, params);
  w.ttq?.track(options.tiktokEvent ?? name, params);
}

/**
 * Sends one page view per path: the initial load (once consent exists) and each
 * route change. Repeated calls for the same path are ignored, so consent
 * activation and the route effect cannot double-count.
 */
export function trackPageView(path: string) {
  if (!hasConsent() || path === lastPageViewPath) return;
  activateTracking();
  lastPageViewPath = path;
  const w = window as TrackerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "page_view", page_path: path });
  w.gtag?.("event", "page_view", {
    page_location: window.location.href,
    page_title: document.title,
  });
  w.fbq?.("track", "PageView");
  w.ttq?.page();
}

/** Backwards-compatible alias. */
export const track = trackEvent;

export const trackWhatsAppClick = (placement?: string) =>
  trackEvent("whatsapp_click", placement ? { placement } : {}, {
    tiktokEvent: "Contact",
    metaEvent: "Contact",
  });
export const trackEmailClick = (placement?: string) =>
  trackEvent("email_click", placement ? { placement } : {}, {
    tiktokEvent: "Contact",
    metaEvent: "Contact",
  });
