import { StrictMode } from "react";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { flags, nav, projects, services } from "@/lib/farc/site-content";
import { MOTION_ENABLED, motionIsActive } from "@/lib/farc/motion";

async function renderAt(path: string) {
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
afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("Arabic-first site interactions", () => {
  it("renders navigation labels in the supplied order and no language switch", async () => {
    await renderAt("/");
    const links = document.querySelector(".desktop-nav")!.querySelectorAll("a");
    expect([...links].map((link) => link.textContent)).toEqual(nav.map((item) => item.label.ar));
    expect(screen.queryByRole("button", { name: /English|الإنجليزية/ })).not.toBeInTheDocument();
  });
  it("sets Arabic document language and direction while English is disabled", async () => {
    await renderAt("/");
    await waitFor(() => expect(document.documentElement.lang).toBe("ar"));
    expect(document.documentElement.dir).toBe("rtl");
    expect(flags.englishEnabled).toBe(false);
    expect(
      screen.queryByText("Thoughtful engineering solutions, and spaces that reflect your vision."),
    ).not.toBeInTheDocument();
  });
  it("renders Arabic service content and changes only one expanded panel", async () => {
    await renderAt("/services");
    const buttons = services.items.map((service) =>
      screen.getByRole("button", { name: new RegExp(service.title.ar) }),
    );
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(buttons[2]!);
    expect(buttons[2]).toHaveAttribute("aria-expanded", "true");
    expect(
      buttons.filter((button) => button.getAttribute("aria-expanded") === "true"),
    ).toHaveLength(1);
    expect(buttons.every((button) => button.getAttribute("aria-controls"))).toBe(true);
  });
  it("opens the service panel selected by a plain hash deep link", async () => {
    await renderAt("/services#supervision");
    expect(
      screen.getByRole("button", { name: new RegExp(services.items[3]!.title.ar) }),
    ).toHaveAttribute("aria-expanded", "true");
  });
  it("omits null project specifications and hides urban planning when empty", async () => {
    await renderAt("/projects");
    expect(screen.queryByText(/الموقع:|مساحة البناء:/)).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /التخطيط العمراني/ })).not.toBeInTheDocument();
    expect(
      projects.every(
        (project) =>
          project.location === null &&
          project.buildingAreaM2 === null &&
          project.scope === null &&
          project.stage === null,
      ),
    ).toBe(true);
  });
  it("shows the draft ribbon only when draft mode is enabled", async () => {
    await renderAt("/");
    expect(document.querySelector(".draft-ribbon")).toBeInTheDocument();
    expect(flags.draftMode).toBe(true);
  });
  it("opens and closes a project lightbox", async () => {
    await renderAt("/projects");
    fireEvent.click(document.querySelector("button.project-card")!);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    fireEvent.click(document.querySelector(".project-dialog .dialog-close")!);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
  it("keeps a switch-off path that disables all motion", () => {
    expect(typeof MOTION_ENABLED).toBe("boolean");
    expect(motionIsActive(false, false)).toBe(false);
    expect(motionIsActive(true, true)).toBe(false);
    expect(motionIsActive(true, false)).toBe(true);
  });
});
