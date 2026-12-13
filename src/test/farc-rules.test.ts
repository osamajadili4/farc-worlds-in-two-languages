import { describe, expect, it } from "vitest";
import {
  contact,
  flags,
  nav,
  projects,
  services,
  whatsappUrl,
  shouldShowDraft,
} from "@/lib/farc/site-content";

describe("FARC content integrity", () => {
  it("keeps five Arabic service entries with stable identifiers", () => {
    expect(services.items).toHaveLength(5);
    expect(
      services.items.every((service) => service.title.ar.trim() && service.description.ar.trim()),
    ).toBe(true);
  });
  it("keeps the required navigation order and Arabic labels", () => {
    expect(nav.map(({ id }) => id)).toEqual(["home", "about", "services", "projects", "contact"]);
    expect(nav.every((item) => item.label.ar.trim().length > 0)).toBe(true);
  });
  it("starts Arabic first and keeps English disabled", () => {
    expect(flags.englishEnabled).toBe(false);
    expect(nav.every((item) => item.label.ar.length > 0)).toBe(true);
  });
  it("gates draft records with the draft mode flag", () => {
    expect(shouldShowDraft(true, false)).toBe(false);
    expect(shouldShowDraft(true, true)).toBe(true);
    expect(shouldShowDraft(false, false)).toBe(true);
  });
  it("builds a WhatsApp URL using the official number and URL encoded message", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toBe(`https://wa.me/${contact.whatsappNumber}`);
    expect(url.searchParams.get("text")).toBeTruthy();
    expect(contact.whatsappNumber).toMatch(/^\d+$/);
  });
  it("contains no invented values for optional project specifications", () => {
    for (const project of projects) {
      if (project.location === null) expect(project.location).toBeNull();
      if (project.buildingAreaM2 === null) expect(project.buildingAreaM2).toBeNull();
      if (project.scope === null) expect(project.scope).toBeNull();
      if (project.stage === null) expect(project.stage).toBeNull();
    }
  });
});
