import { describe, it, expect } from "vitest";
import { contact, whatsappUrl, projects, services } from "@/lib/farc/content";
import { track } from "@/lib/farc/tracking";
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
});
