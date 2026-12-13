import { useEffect, useRef, useState } from "react";
import { MOTION_ENABLED, motionIsActive } from "@/lib/farc/motion";

export function MotionEffects() {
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
    const main = document.querySelector("main");
    if (main) routeObserver.observe(main, { childList: true, subtree: true });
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
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      root.classList.remove("js", "motion-enabled");
    };
  }, []);
  return (
    <>
      {intro && MOTION_ENABLED && <div className="motion-intro" aria-hidden="true" />}
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span />
      </div>
    </>
  );
}
