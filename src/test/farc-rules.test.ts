import { describe, expect, it } from "vitest";
import {
  contact,
  flags,
  formatArea,
  nav,
  projects,
  services,
  whatsappUrl,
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
  it("keeps the lead project facts verbatim", () => {
    expect(projects[0]?.type?.ar).toBe(
      "\u062a\u062c\u0627\u0631\u064a \u2013 \u0625\u062f\u0627\u0631\u064a",
    );
    expect(projects[0]?.location?.ar).toBe("\u0633\u064a\u0647\u0627\u062a");
    expect(formatArea(21300)).toBe("\u0662\u0661\u066c\u0663\u0660\u0660 \u0645\u00b2");
  });
  it("builds a WhatsApp URL using the official number and URL encoded message", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toBe(`https://wa.me/${contact.whatsappNumber}`);
    expect(url.searchParams.get("text")).toBeTruthy();
    expect(contact.whatsappNumber).toMatch(/^\d+$/);
  });
  it("does not invent optional project specifications", () => {
    expect(projects[0]?.buildingAreaM2).toBe(21300);
    expect(projects[0]?.scope).toBeNull();
    expect(projects[0]?.stage).toBeNull();
    // The eight projects of FARC's project_info.xlsx; the interior photos stay off the site.
    expect(projects).toHaveLength(8);
    projects.forEach((project) => {
      expect(project.scope).toBeNull();
      expect(project.stage).toBeNull();
    });
    expect(projects.slice(1).map((project) => project.buildingAreaM2)).toEqual([
      2287, 600, 960, 930, 830, 1830, 880,
    ]);
  });
});
