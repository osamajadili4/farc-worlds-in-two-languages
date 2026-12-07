import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contact, whatsappUrl, projects, services } from "@/lib/farc/content";

const scriptSelector = "#farc-gtm, #farc-ga4, #farc-meta, #farc-tiktok";
let storage = new Map<string, string>();

function installStorage() {
  storage = new Map();
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, String(value)),
      removeItem: (key: string) => storage.delete(key),
      clear: () => storage.clear(),
    },
  });
}

async function loadTracking() {
  vi.resetModules();
  return import("@/lib/farc/tracking");
}

function clearBrowserState() {
  installStorage();
  document.querySelectorAll(scriptSelector).forEach((script) => script.remove());
  const w = window as Window & { dataLayer?: unknown[]; fbq?: unknown; ttq?: unknown; gtag?: unknown };
  delete w.dataLayer;
  delete w.fbq;
  delete w.ttq;
  delete w.gtag;
}

beforeEach(() => {
  clearBrowserState();
});

afterEach(() => {
  clearBrowserState();
  window.localStorage.clear();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.resetModules();
});

describe("FARC factual integrity", () => {
  it("builds a WhatsApp URL with an HTTPS destination and digits-only number", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toMatch(/^https:\/\/wa\.me\/\d+$/);
  });
  it("does not fabricate an email address", () => {
    expect(contact.email).toBe("");
  });
  it("does not claim construction as a confirmed service", () => {
    expect(services.map((s) => s.id)).not.toContain("construction");
  });
  it("keeps illustrative portfolio records free of client and location attribution", () => {
    for (const p of projects) {
      expect(Object.keys(p)).not.toContain("client");
      expect(Object.keys(p)).not.toContain("location");
    }
  });
});

describe("tracking consent", () => {
  it.each(["declined", null])("does not load configured tags without acceptance (%s)", async (consent) => {
    if (consent) window.localStorage.setItem("farc-consent", consent);
    vi.stubEnv("VITE_GTM_ID", "test-gtm");
    vi.stubEnv("VITE_META_PIXEL_ID", "test-meta");
    vi.stubEnv("VITE_TIKTOK_PIXEL_ID", "test-tiktok");
    const tracking = await loadTracking();

    expect(tracking.activateTracking()).toBe(false);
    for (const id of ["farc-gtm", "farc-ga4", "farc-meta", "farc-tiktok"]) {
      expect(document.getElementById(id)).toBeNull();
    }
  });

  it("injects configured tags exactly once when activation is repeated", async () => {
    window.localStorage.setItem("farc-consent", "accepted");
    vi.stubEnv("VITE_GA4_ID", "test-ga4");
    vi.stubEnv("VITE_META_PIXEL_ID", "test-meta");
    vi.stubEnv("VITE_TIKTOK_PIXEL_ID", "test-tiktok");
    const tracking = await loadTracking();

    tracking.activateTracking();
    tracking.activateTracking();
    for (const id of ["farc-ga4", "farc-meta", "farc-tiktok"]) {
      expect(document.querySelectorAll(`#${id}`)).toHaveLength(1);
    }
    expect(document.getElementById("farc-gtm")).toBeNull();
  });

  it("activates tracking before sending an event on direct load", async () => {
    window.localStorage.setItem("farc-consent", "accepted");
    vi.stubEnv("VITE_GTM_ID", "test-gtm");
    const tracking = await loadTracking();

    tracking.trackEvent("ViewContent", { content_type: "project" });
    expect(document.getElementById("farc-gtm")).not.toBeNull();
    expect((window as Window & { dataLayer?: unknown[] }).dataLayer).toContainEqual({
      event: "ViewContent",
      content_type: "project",
    });
  });

  it("records project filters as custom events, not ViewContent", async () => {
    window.localStorage.setItem("farc-consent", "accepted");
    const calls: unknown[][] = [];
    (window as Window & { fbq?: (...args: unknown[]) => void }).fbq = (...args) => calls.push(args);
    const tracking = await loadTracking();

    tracking.trackEvent("filter_projects", { category: "residential" });
    expect((window as Window & { dataLayer?: unknown[] }).dataLayer).toContainEqual({
      event: "filter_projects",
      category: "residential",
    });
    expect(calls).not.toContainEqual(["track", "ViewContent", expect.anything()]);
  });

  it("keeps page-view deduplication per path and sends GA4 page metadata", async () => {
    window.localStorage.setItem("farc-consent", "accepted");
    const calls: unknown[][] = [];
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag = (...args) => calls.push(args);
    const tracking = await loadTracking();

    tracking.trackPageView("/test-one");
    tracking.trackPageView("/test-one");
    tracking.trackPageView("/test-two");
    expect((window as Window & { dataLayer?: unknown[] }).dataLayer).toEqual([
      { event: "page_view", page_path: "/test-one" },
      { event: "page_view", page_path: "/test-two" },
    ]);
    expect(calls).toContainEqual(["event", "page_view", {
      page_location: window.location.href,
      page_title: document.title,
    }]);
  });

  it("returns safe defaults when consent storage access throws", async () => {
    const tracking = await loadTracking();
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() {
        throw new Error("storage blocked");
      },
    });

    expect(tracking.getConsent()).toBeNull();
    expect(tracking.hasConsent()).toBe(false);
    expect(tracking.setConsent("accepted")).toBe(false);
  });
});
