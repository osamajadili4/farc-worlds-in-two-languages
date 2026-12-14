import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type QueuedFbq = { queue: unknown[][] };
type QueuedTtq = Array<unknown[]> & {
  track: (name: string, data?: Record<string, unknown>) => void;
};
type TestWindow = Window & {
  dataLayer?: unknown[];
  fbq?: QueuedFbq;
  ttq?: QueuedTtq;
};

const scriptSelector = "#farc-gtm, #farc-ga4, #farc-meta, #farc-tiktok";

function clearBrowserState() {
  localStorage.clear();
  document.querySelectorAll(scriptSelector).forEach((script) => script.remove());
  const w = window as TestWindow;
  delete w.dataLayer;
  delete w.fbq;
  delete w.ttq;
}

async function loadConfiguredTracking() {
  vi.resetModules();
  vi.stubEnv("VITE_GTM_ID", "test-gtm-container");
  vi.stubEnv("VITE_META_PIXEL_ID", "test-meta-pixel");
  vi.stubEnv("VITE_TIKTOK_PIXEL_ID", "test-tiktok-pixel");
  return import("@/lib/farc/tracking");
}

beforeEach(clearBrowserState);

afterEach(() => {
  clearBrowserState();
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("configured vendor consent gating", () => {
  it("neither loads configured tags nor sends events before acceptance", async () => {
    localStorage.setItem("farc-consent", "declined");
    const tracking = await loadConfiguredTracking();

    expect(tracking.activateTracking()).toBe(false);
    tracking.trackEvent("ViewContent", { content_name: "Test" });
    tracking.trackPageView("/declined");
    tracking.trackWhatsAppClick("test");

    expect(document.querySelector(scriptSelector)).toBeNull();
    expect((window as TestWindow).dataLayer).toBeUndefined();
    expect((window as TestWindow).fbq).toBeUndefined();
    expect((window as TestWindow).ttq).toBeUndefined();
  });

  it("loads each configured tag once after acceptance and initializes Meta with the agent", async () => {
    localStorage.setItem("farc-consent", "accepted");
    const tracking = await loadConfiguredTracking();

    expect(tracking.activateTracking()).toBe(true);
    expect(tracking.activateTracking()).toBe(true);
    expect(document.querySelectorAll("#farc-gtm")).toHaveLength(1);
    expect(document.querySelectorAll("#farc-meta")).toHaveLength(1);
    expect(document.querySelectorAll("#farc-tiktok")).toHaveLength(1);
    expect(document.querySelectorAll("#farc-ga4")).toHaveLength(0);

    const w = window as TestWindow;
    expect(w.fbq?.queue.filter((call) => call[0] === "init")).toEqual([
      ["init", "test-meta-pixel", {}, { agent: "lovable" }],
    ]);

    tracking.trackPageView("/accepted");
    tracking.trackPageView("/accepted");
    expect(
      w.dataLayer?.filter((value) => {
        return (
          typeof value === "object" &&
          value !== null &&
          "event" in value &&
          value.event === "page_view"
        );
      }),
    ).toEqual([{ event: "page_view", page_path: "/accepted" }]);
    expect(w.ttq?.filter((call) => call[0] === "page")).toEqual([["page"]]);
  });
});
