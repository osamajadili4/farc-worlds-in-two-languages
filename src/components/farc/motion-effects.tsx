import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { MOTION_ENABLED, motionIsActive } from "@/lib/farc/motion";

export function MotionEffects() {
  const navigate = useNavigate();
  const [intro, setIntro] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!MOTION_ENABLED) return;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("js");
    if (!motionIsActive(true, reduced)) return () => root.classList.remove("js", "motion-enabled");
    root.classList.add("motion-enabled");
    let seen = false;
    try {
      seen = sessionStorage.getItem("farc-intro-seen") === "1";
      if (!seen) sessionStorage.setItem("farc-intro-seen", "1");
    } catch {
      /* Session storage is optional. */
    }
    if (!seen) {
      setIntro(true);
      window.setTimeout(() => setIntro(false), 1100);
    }
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    const observeReveals = (root: ParentNode = document) => {
      root
        .querySelectorAll("[data-reveal]:not(.is-visible), [data-curtain]:not(.is-visible)")
        .forEach((element) => revealObserver.observe(element));
    };
    observeReveals();
    const routeObserver = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches("[data-reveal], [data-curtain]")) revealObserver.observe(node);
            observeReveals(node);
          }
        });
      }
    });
    // Watch the whole body: <main> is remounted when the language changes, so
    // observing the old node would leave the new content hidden.
    routeObserver.observe(document.body, { childList: true, subtree: true });
    const viewTransitionDocument = document as Document & {
      startViewTransition?: (callback: () => Promise<void>) => unknown;
    };
    let motionResetTimer = 0;
    const onInternalNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !viewTransitionDocument.startViewTransition
      )
        return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (
        !anchor ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.hasAttribute("data-no-transition")
      )
        return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      event.preventDefault();
      const destinationPath = destination.pathname as
        "/" | "/about" | "/services" | "/projects" | "/contact" | "/privacy";
      const hash = destination.hash.slice(1);
      // Opening the Contact page: the new page rises from below; every other page uses the language-aware wipe.
      const root = document.documentElement;
      root.dataset["routeMotion"] = destination.pathname === "/contact" ? "rise" : "wipe";
      // The router starts its own view transition inside navigate(), which supersedes this one,
      // so the motion flag is cleared on a timer rather than when this transition settles.
      window.clearTimeout(motionResetTimer);
      void viewTransitionDocument.startViewTransition(async () => {
        await navigate({ to: destinationPath, ...(hash ? { hash } : {}) });
        // Open the new page at its top before the "after" frame is captured, so links used from
        // the footer do not play the transition against a blank, still-scrolled page.
        if (!hash) {
          await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      });
      motionResetTimer = window.setTimeout(() => {
        delete root.dataset["routeMotion"];
      }, 1400);
    };
    document.addEventListener("click", onInternalNavigation, true);
    const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    const cursor = ring.current;
    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (cursor) {
        cursor.dataset["label"] = target?.dataset["cursor"] ?? "";
        cursor.classList.toggle("is-active", Boolean(target));
      }
    };
    const tick = () => {
      if (cursor) {
        x += (targetX - x) * 0.22;
        y += (targetY - y) * 0.22;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    if (isDesktop) {
      window.addEventListener("pointermove", onMove, { passive: true });
      frame = requestAnimationFrame(tick);
    }
    return () => {
      revealObserver.disconnect();
      routeObserver.disconnect();
      document.removeEventListener("click", onInternalNavigation, true);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      root.classList.remove("js", "motion-enabled");
    };
  }, [navigate]);
  return (
    <>
      {intro && MOTION_ENABLED && <div className="motion-intro" aria-hidden="true" />}
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span />
      </div>
    </>
  );
}
