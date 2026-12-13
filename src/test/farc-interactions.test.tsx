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
      document.querySelector<HTMLButtonElement>(`#${service.id} h2 button`)!,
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
    expect(document.querySelector<HTMLButtonElement>("#supervision h2 button")!).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
  it("renders first project specifications and hides urban planning when empty", async () => {
    await renderAt("/projects");
    expect(
      screen.getByText((content) => content.includes("\u0633\u064a\u0647\u0627\u062a")),
    ).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes("\u0662\u0661\u066c\u0663\u0660\u0660")),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: (name) => name.includes("\u0627\u0644\u062a\u062e\u0637\u064a\u0637"),
      }),
    ).not.toBeInTheDocument();
  });
  it("never renders held back project images", async () => {
    const held = [
      "r0266-01",
      "r0266-07",
      "r0266-08",
      "r0266-09",
      "r0266-10",
      "r0266-11",
      "r0266-12",
      "r0266-13",
      "r0266-17",
      "r0266-18",
      "r0266-19",
    ];
    for (const path of ["/", "/about", "/services", "/projects", "/contact"]) {
      cleanup();
      await renderAt(path);
      const imageAttrs = [...document.querySelectorAll("img")].map(
        (img) => `${img.src} ${img.srcset}`,
      );
      for (const name of held) expect(imageAttrs.join(" ")).not.toContain(name);
    }
  });
  it("renders three text-only accreditation entries", async () => {
    await renderAt("/about");
    const list = document.querySelector(".accreditations ul")!;
    expect(list.querySelectorAll("li")).toHaveLength(3);
    expect(list.querySelector("img")).toBeNull();
  });
  it("shows Arabic skip navigation and an active page marker", async () => {
    await renderAt("/about");
    expect(
      screen.getByRole("link", {
        name: "\u062a\u062e\u0637\u0651\u064a \u0625\u0644\u0649 \u0627\u0644\u0645\u062d\u062a\u0648\u0649",
      }),
    ).toHaveAttribute("href", "#main-content");
    expect(document.querySelector('.desktop-nav a[aria-current="page"]')).toHaveAttribute(
      "href",
      "/about",
    );
  });
  it("keeps reveal targets visible after client navigation", async () => {
    const router = await renderAt("/");
    await fireEvent.click(document.querySelector('.desktop-nav a[href="/about"]')!);
    await waitFor(() => expect(router.state.location.pathname).toBe("/about"));
    await waitFor(() =>
      expect(document.querySelectorAll("main [data-reveal]").length).toBeGreaterThan(0),
    );
    await fireEvent.click(document.querySelector('.desktop-nav a[href="/services"]')!);
    await waitFor(() => expect(router.state.location.pathname).toBe("/services"));
    await waitFor(() =>
      expect(
        [...document.querySelectorAll("main [data-reveal]")].every((item) =>
          item.classList.contains("is-visible"),
        ),
      ).toBe(true),
    );
  });
  it("opens and closes a project lightbox", async () => {
    await renderAt("/projects");
    fireEvent.click(document.querySelector("button.project-card")!);
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();
    const initialImage = dialog.querySelector("img")?.getAttribute("src");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    await waitFor(() =>
      expect(dialog.querySelector("img")?.getAttribute("src")).not.toBe(initialImage),
    );
    fireEvent.click(document.querySelector(".project-dialog .dialog-close")!);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
  it("keeps a switch-off path that disables all motion", () => {
    expect(typeof MOTION_ENABLED).toBe("boolean");
    expect(motionIsActive(false, false)).toBe(false);
    expect(motionIsActive(true, true)).toBe(false);
    expect(motionIsActive(true, false)).toBe(true);
    expect(document.documentElement.classList.contains("motion-enabled")).toBe(false);
  });
});

describe("launch readiness", () => {
  it("keeps unpublished terms out of source and public files", async () => {
    const { readdirSync, readFileSync, statSync } = await import("node:fs");
    const { join } = await import("node:path");
    const files: string[] = [];
    const visit = (path: string) => {
      const stat = statSync(path);
      if (stat.isDirectory()) {
        if (path.endsWith("components\\ui") || path.endsWith("src\\test")) return;
        readdirSync(path).forEach((name) => visit(join(path, name)));
      } else if (
        /\.(tsx?|css|html|svg|txt|xml)$/.test(path) &&
        !path.endsWith("farc-interactions.test.tsx")
      ) {
        files.push(path);
      }
    };
    visit("src");
    visit("public");
    const terms = [
      ["dra", "ft"].join(""),
      ["place", "holder"].join(""),
      ["pre", "liminary"].join(""),
      ["illus", "trative"].join(""),
      ["show", "reel"].join(""),
      ["render-", "villa"].join(""),
      ["render-", "garden"].join(""),
      "\u00d9\u2026\u00d8\u00a4\u00d9\u201a\u00d8\u00aa",
      "\u00d8\u00a3\u00d9\u02c6\u00d9\u201e\u00d9\u0160\u00d8\u00a9",
      "\u00d8\u00aa\u00d8\u00ac\u00d8\u00b1\u00d9\u0160\u00d8\u00a8",
    ];
    const hits: string[] = [];
    for (const file of files) {
      const contents = readFileSync(file, "utf8");
      for (const term of terms)
        if (contents.toLowerCase().includes(term.toLowerCase())) hits.push(`${file}: ${term}`);
    }
    expect(hits).toEqual([]);
  });
});
