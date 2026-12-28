import { StrictMode } from "react";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { flags, hero, nav, projects, services } from "@/lib/farc/site-content";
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
  it("renders navigation labels in the supplied order in Arabic", async () => {
    await renderAt("/");
    const links = document.querySelector(".desktop-nav")!.querySelectorAll("a");
    expect([...links].map((link) => link.textContent)).toEqual(nav.map((item) => item.label.ar));
  });
  it("opens in Arabic and switches the whole page to English and back", async () => {
    await renderAt("/");
    await waitFor(() => expect(document.documentElement.lang).toBe("ar"));
    expect(document.documentElement.dir).toBe("rtl");
    expect(flags.englishEnabled).toBe(true);
    const toggle = document.querySelector<HTMLButtonElement>(".language-toggle")!;
    expect(toggle.dataset["lang"]).toBe("ar");
    fireEvent.click(toggle);
    await waitFor(() => expect(document.documentElement.lang).toBe("en"));
    expect(document.documentElement.dir).toBe("ltr");
    const links = document.querySelector(".desktop-nav")!.querySelectorAll("a");
    expect([...links].map((link) => link.textContent)).toEqual(nav.map((item) => item.label.en));
    const squash = (text: string) => text.replace(/\s+/g, "");
    expect(squash(document.body.textContent ?? "")).toContain(squash(hero.slogan.en));
    expect(document.querySelector<HTMLElement>(".language-toggle")!.dataset["lang"]).toBe("en");
    fireEvent.click(document.querySelector(".language-toggle")!);
    await waitFor(() => expect(document.documentElement.lang).toBe("ar"));
    expect(squash(document.body.textContent ?? "")).not.toContain(squash(hero.slogan.en));
  });
  it("lists every service in the icon bar and marks the one that was clicked", async () => {
    await renderAt("/services");
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(".sv-nav button"));
    expect(buttons).toHaveLength(services.items.length);
    expect(document.querySelectorAll(".sv-sec")).toHaveLength(services.items.length);
    fireEvent.click(buttons[3]!);
    expect(buttons[3]).toHaveAttribute("aria-current", "true");
    expect(buttons.filter((button) => button.getAttribute("aria-current") === "true")).toHaveLength(
      1,
    );
    fireEvent.click(buttons[1]!);
    expect(buttons[1]).toHaveAttribute("aria-current", "true");
    expect(buttons[3]).not.toHaveAttribute("aria-current");
  });
  it("marks the service selected by a plain hash deep link", async () => {
    await renderAt("/services#supervision");
    await waitFor(() => expect(document.querySelector("#supervision")).not.toBeNull());
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(".sv-nav button"));
    await waitFor(() => expect(buttons[3]).toHaveAttribute("aria-current", "true"));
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
  it("never renders the render that has an info card drawn into it", async () => {
    for (const path of ["/", "/about", "/services", "/projects", "/contact"]) {
      cleanup();
      await renderAt(path);
      const imageAttrs = [...document.querySelectorAll("img")].map(
        (img) => `${img.src} ${img.srcset}`,
      );
      expect(imageAttrs.join(" ")).not.toContain("r0266-01");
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
  it("opens a project window with every image and a lightbox on top of it", async () => {
    await renderAt("/projects");
    fireEvent.click(document.querySelector(".pj-card")!);
    const win = await waitFor(() => {
      const el = document.querySelector<HTMLElement>(".pj-dialog");
      expect(el).not.toBeNull();
      return el!;
    });
    expect(win.querySelectorAll(".pj-mg button").length).toBeGreaterThan(3);
    fireEvent.click(win.querySelector(".pj-mg button")!);
    const dialog = await waitFor(() => {
      const el = document.querySelector<HTMLElement>(".project-dialog");
      expect(el).not.toBeNull();
      return el!;
    });
    const initialImage = dialog.querySelector("img")?.getAttribute("src");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    await waitFor(() =>
      expect(dialog.querySelector("img")?.getAttribute("src")).not.toBe(initialImage),
    );
    fireEvent.click(document.querySelector(".project-dialog .dialog-close")!);
    await waitFor(() => expect(document.querySelector(".project-dialog")).toBeNull());
    fireEvent.click(document.querySelector(".pj-x")!);
    await waitFor(() => expect(document.querySelector(".pj-dialog")).toBeNull());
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
        const normalized = path.replaceAll("\\", "/");
        if (normalized.endsWith("components/ui") || normalized.endsWith("src/test")) return;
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

describe("launch fixes", () => {
  it("shows no raw service ids and no numbering in the home service panels", async () => {
    await renderAt("/");
    const panels = document.querySelector(".hx-panels")!;
    expect(panels.querySelectorAll(".hx-panel").length).toBe(services.items.length);
    for (const service of services.items) expect(panels.textContent).not.toContain(service.id);
    expect(panels.textContent).not.toMatch(/[\u0660-\u06690-9]/);
  });
  it("opens a home service panel on click and links it to the services page", async () => {
    await renderAt("/");
    const hits = document.querySelectorAll<HTMLButtonElement>(".hx-panel-hit");
    fireEvent.click(hits[3]!);
    const panel = hits[3]!.closest(".hx-panel")!;
    expect(panel.classList.contains("open")).toBe(true);
    expect(document.querySelectorAll(".hx-panel.open").length).toBe(1);
    expect(panel.querySelector("a")!.getAttribute("href")).toContain("supervision");
  });
  it("shows one hero image and a wheel of work that opens a lightbox", async () => {
    await renderAt("/");
    expect(document.querySelectorAll(".hx-hero img").length).toBe(1);
    expect(document.querySelector(".hx-wheel")).not.toBeNull();
    expect(document.querySelectorAll(".hx-wheel-dots span").length).toBe(9);
    const works = document.querySelectorAll<HTMLButtonElement>(".hx-work");
    expect(works.length).toBe(9);
    fireEvent.click(works[0]!);
    await waitFor(() => expect(document.querySelector("dialog.project-dialog")).not.toBeNull());
  });
  it("keeps interior renders out of the home page", async () => {
    await renderAt("/");
    const sources = [...document.querySelectorAll("img")].map(
      (img) => img.getAttribute("src") ?? "",
    );
    expect(sources.filter((src) => src.includes("interior-"))).toEqual([]);
  });
  it("renders a real privacy policy with the official email", async () => {
    await renderAt("/privacy");
    expect(document.querySelectorAll(".privacy-page article").length).toBeGreaterThanOrEqual(5);
    expect(document.querySelector(".privacy-page")!.textContent).toContain("info@farc.com.sa");
  });
  it("keeps the featured section out of the curtain and the curtain one-shot", async () => {
    await renderAt("/");
    expect(document.querySelector(".hx-works")!.hasAttribute("data-curtain")).toBe(false);
    const { readFileSync } = await import("node:fs");
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).not.toContain("curtain-left");
    expect(css).not.toMatch(/data-curtain\][^{]*\{[^}]*animation-timeline/);
  });
  it("styles the skip link so it is hidden until focused", async () => {
    const { readFileSync } = await import("node:fs");
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toMatch(/\.skip-link\s*\{[^}]*inset-block-start:\s*-/);
    expect(css).toMatch(/\.skip-link:focus-visible/);
  });
  it("hides the cookie banner when no analytics or ads id is configured", async () => {
    await renderAt("/");
    expect(document.querySelector(".cookie-notice")).toBeNull();
  });
  it("publishes every high-resolution render except the one with a drawn-in info card", async () => {
    const { plannedImages, projectGalleryImages, interiorGalleryImages, extraProjectImages } =
      await import("@/lib/farc/site-content");
    const all = [
      ...plannedImages,
      ...projectGalleryImages,
      ...interiorGalleryImages,
      ...extraProjectImages,
    ];
    expect(all).not.toContain("r0266-01");
    expect(all.filter((n) => n.startsWith("r0266-")).length).toBe(33);
    // The lower-resolution interior photos are kept off the site.
    expect(all.filter((n) => n.startsWith("interior-"))).toEqual([]);
  });
  it("assigns every image to exactly one place on the whole site", async () => {
    const { plannedImages, projectGalleryImages, interiorGalleryImages, extraProjectImages } =
      await import("@/lib/farc/site-content");
    const all = [
      ...plannedImages,
      ...projectGalleryImages,
      ...interiorGalleryImages,
      ...extraProjectImages,
    ];
    expect(all.filter((n, i) => all.indexOf(n) !== i)).toEqual([]);
  });
  it("renders no image twice on any page", async () => {
    for (const path of ["/", "/about", "/services", "/projects", "/contact"]) {
      cleanup();
      await renderAt(path);
      const names = [...document.querySelectorAll("img")]
        .filter((img) => !img.closest("dialog"))
        .map((img) => (img.getAttribute("src") ?? "").replace(/-(640|1280|1920|2560)\.webp.*$/, ""))
        .filter(Boolean);
      expect(
        names.filter((n, i) => names.indexOf(n) !== i),
        path,
      ).toEqual([]);
    }
  });
  it("shows no time-of-day section and no title text over the home slideshow", async () => {
    await renderAt("/projects");
    expect(document.querySelector(".time-of-day")).toBeNull();
    cleanup();
    await renderAt("/");
    expect(document.querySelector(".featured-project-title")).toBeNull();
    expect(document.querySelector(".home-slideshow")).toBeNull();
  });
  it("lists every project as a card with a number, type and filter counts", async () => {
    await renderAt("/projects");
    const cards = [...document.querySelectorAll(".pj-card")];
    expect(cards.length).toBe(projects.length);
    expect(cards[0]!.querySelector(".pj-tp")!.textContent).toContain("\u0660\u0661");
    expect(cards[0]!.querySelector(".pj-tp")!.textContent).toContain(":");
    expect(cards[0]!.textContent).not.toMatch(/\u0635\u0648\u0631/);
    const chips = [...document.querySelectorAll(".pj-bar button")];
    expect(chips[0]!.textContent).toContain(":");
    fireEvent.click(chips[2]!);
    await waitFor(() =>
      expect(document.querySelectorAll(".pj-card").length).toBeLessThan(cards.length),
    );
  });
  it("shows interior design as a service with its own plan drawing", async () => {
    await renderAt("/services");
    const section = document.querySelector("#interior-design")!;
    expect(section.querySelector("h2")!.textContent).toContain("التصميم الداخلي");
    expect(section.querySelector("img")).not.toBeNull();
  });
  it("places the About intro under the hero with a proper heading and button", async () => {
    await renderAt("/");
    const section = document.querySelector(".hx-about")!;
    expect(section.querySelector("h2")!.textContent).toBe("من نحن");
    expect(section.querySelector("a.button")!.getAttribute("href")).toBe("/about");
    const hero = document.querySelector(".hx-hero")!;
    expect(hero.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
  it("shows the contact details and the live office map on the contact page", async () => {
    await renderAt("/contact");
    const frame = document.querySelector<HTMLIFrameElement>(".office-map iframe")!;
    expect(frame.src).toContain("google.com/maps");
    expect(frame.src).toContain("26.452853");
    expect(document.querySelector(".ct1 h1")?.textContent).toBe("لنتحدث عن مشروعكم");
    expect(document.querySelector<HTMLAnchorElement>("a.ct1-wa")!.href).toContain("wa.me/");
    expect(document.querySelectorAll(".ct1-list > div")).toHaveLength(4);
  });
});
