import { describe, it, expect } from "vitest";
import { contact, whatsappUrl, projects, services } from "@/lib/farc/content";
import { track, trackPageView, trackWhatsAppClick } from "@/lib/farc/tracking";
describe("FARC factual integrity", () => {
  it("uses the official verified WhatsApp number", () => {
    expect(whatsappUrl()).toContain("https://wa.me/966138082521?text=");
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
  it("does not send analytics without consent", () => {
    localStorage.setItem("farc-consent", "declined");
    const w = window as Window & { dataLayer?: unknown[] };
    w.dataLayer = [];
    track("whatsapp_click");
    expect(w.dataLayer).toEqual([]);
  });
  it("records contact interactions after consent", () => {
    localStorage.setItem("farc-consent", "accepted");
    const w = window as Window & { dataLayer?: unknown[] };
    w.dataLayer = [];
    track("whatsapp_click");
    expect(w.dataLayer).toEqual([{ event: "whatsapp_click" }]);
    localStorage.clear();
  });
  it("sends one page view per path, not duplicates on initial load", () => {
    localStorage.setItem("farc-consent", "accepted");
    const w = window as Window & { dataLayer?: unknown[] };
    w.dataLayer = [];
    trackPageView("/");
    trackPageView("/");
    trackPageView("/about");
    expect(w.dataLayer).toEqual([
      { event: "page_view", page_path: "/" },
      { event: "page_view", page_path: "/about" },
    ]);
    localStorage.clear();
  });
  it("sends WhatsApp clicks to TikTok as the standard Contact event", () => {
    localStorage.setItem("farc-consent", "accepted");
    const calls: unknown[] = [];
    const w = window as Window & { dataLayer?: unknown[]; ttq?: unknown };
    w.dataLayer = [];
    w.ttq = { track: (n: string) => calls.push(n) };
    trackWhatsAppClick("footer");
    expect(calls).toEqual(["Contact"]);
    expect(w.dataLayer).toEqual([{ event: "whatsapp_click", placement: "footer" }]);
    delete w.ttq;
    localStorage.clear();
  });
});
