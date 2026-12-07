import { StrictMode } from "react";
import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
  type AnyRouter,
} from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { trackPageView } from "@/lib/farc/tracking";

type AnalyticsEvent = {
  event?: string;
  page_path?: string;
  placement?: string;
  content_name?: string;
  content_category?: string;
  content_type?: string;
  content_ids?: string[];
};

type AnalyticsWindow = Window & { dataLayer?: AnalyticsEvent[] };

let resetSequence = 0;

function dataLayer() {
  const w = window as AnalyticsWindow;
  w.dataLayer = w.dataLayer || [];
  return w.dataLayer;
}

async function renderAt(path: string): Promise<AnyRouter> {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
  return router;
}

beforeEach(() => {
  localStorage.setItem("farc-consent", "accepted");
  resetSequence += 1;
  trackPageView(`/test-reset-${resetSequence}`);
  localStorage.clear();
  dataLayer().length = 0;
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  dataLayer().length = 0;
});

describe("FARC tracking interactions", () => {
  it("tracks a project detail view once in StrictMode and again after a real return visit", async () => {
    localStorage.setItem("farc-consent", "accepted");
    const router = await renderAt("/projects/stone-residence");
    await screen.findByRole("heading", { name: "The Stone Residence", level: 1 });

    const projectViews = () =>
      dataLayer().filter(
        (event) => event.event === "ViewContent" && event.content_type === "project",
      );
    await waitFor(() => expect(projectViews()).toHaveLength(1));
    expect(projectViews()[0]).toMatchObject({
      content_name: "The Stone Residence",
      content_category: "residential",
      content_ids: ["stone-residence"],
    });

    await router.navigate({ to: "/projects" });
    await screen.findByRole("heading", { name: "Spaces, thoughtfully imagined.", level: 1 });
    await router.navigate({ to: "/projects/$slug", params: { slug: "stone-residence" } });
    await screen.findByRole("heading", { name: "The Stone Residence", level: 1 });
    await waitFor(() => expect(projectViews()).toHaveLength(2));
  });

  it("tracks one ViewContent for each actual category change", async () => {
    localStorage.setItem("farc-consent", "accepted");
    await renderAt("/projects");
    const residential = await screen.findByRole("button", { name: "Residential" });
    fireEvent.click(residential);
    fireEvent.click(residential);
    fireEvent.click(screen.getByRole("button", { name: "Interiors" }));

    const filterViews = dataLayer().filter(
      (event) => event.event === "ViewContent" && event.content_type === "project_category",
    );
    expect(filterViews).toEqual([
      {
        event: "ViewContent",
        content_name: "Residential",
        content_category: "residential",
        content_type: "project_category",
      },
      {
        event: "ViewContent",
        content_name: "Interiors",
        content_category: "interior",
        content_type: "project_category",
      },
    ]);
  });

  it("uses safe WhatsApp destinations and tracks each intentional click once", async () => {
    localStorage.setItem("farc-consent", "accepted");
    await renderAt("/contact");
    const contactLink = await screen.findByRole("link", { name: "Chat on WhatsApp" });
    const footerLink = screen.getByRole("link", { name: "WhatsApp ↗" });

    for (const link of [contactLink, footerLink]) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link.getAttribute("href")).toMatch(
        /^https:\/\/wa\.me\/966138082521\?text=.+/,
      );
    }
    expect(decodeURIComponent(contactLink.getAttribute("href") ?? "")).toContain("Hello FARC");

    fireEvent.click(contactLink);
    fireEvent.click(footerLink);
    const clicks = dataLayer().filter((event) => event.event === "whatsapp_click");
    expect(clicks).toEqual([
      { event: "whatsapp_click", placement: "contact_section" },
      { event: "whatsapp_click", placement: "footer" },
    ]);
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
  });

  it("loads no vendor scripts before consent and sends one initial page view after acceptance", async () => {
    localStorage.setItem("farc-consent", "declined");
    await renderAt("/about");
    await screen.findByRole("heading", { name: "A clear vision. A considered approach.", level: 1 });
    expect(dataLayer()).toEqual([]);
    expect(document.querySelector("#farc-gtm, #farc-ga4, #farc-meta, #farc-tiktok")).toBeNull();

    cleanup();
    dataLayer().length = 0;
    localStorage.setItem("farc-consent", "accepted");
    await renderAt("/contact");
    await screen.findByRole("heading", { name: "Every great space starts with a conversation.", level: 1 });
    const pageViews = dataLayer().filter((event) => event.event === "page_view");
    expect(pageViews).toEqual([{ event: "page_view", page_path: "/contact" }]);
  });
});
