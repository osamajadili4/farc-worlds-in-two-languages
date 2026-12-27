import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ResponsiveImage } from "./responsive-image";
import { formatNumber } from "@/lib/farc/format";
import { pick } from "@/lib/farc/locale";
import type { ImageName } from "@/lib/farc/site-content";

type Props = {
  images: ImageName[];
  alt: string;
  /** "fade": cross-dissolve with a slow zoom. "slide": the strip glides sideways. */
  effect?: "fade" | "slide";
  interval?: number;
  sizes?: string;
  className?: string;
  priorityFirst?: boolean;
  onOpen?: (index: number) => void;
  labels: { previous: string; next: string };
};

/**
 * Automatic slideshow. It pauses on hover/focus, while the tab is hidden or off screen, and it
 * does not autoplay when the visitor prefers reduced motion (the controls still work).
 */
export function Slideshow({
  images,
  alt,
  effect = "fade",
  interval = 5200,
  sizes = "100vw",
  className = "",
  priorityFirst = false,
  onOpen,
  labels,
}: Props) {
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const count = images.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry?.isIntersecting ?? true),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const playing = count > 1 && !reduced && !hold && onScreen;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((value) => (value + 1) % count);
    }, interval);
    return () => window.clearInterval(timer);
  }, [playing, interval, count, index]);

  const go = useCallback((value: number) => setIndex(((value % count) + count) % count), [count]);

  const style = { "--i": index, "--interval": `${interval}ms` } as CSSProperties;
  return (
    <div
      ref={root}
      className={`slideshow slideshow-${effect}${playing ? " is-playing" : ""}${className ? ` ${className}` : ""}`}
      style={style}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="slideshow-viewport">
        <div className="slideshow-track">
          {images.map((name, position) => {
            const active = position === index;
            return (
              <button
                type="button"
                key={name}
                className={`slideshow-slide${active ? " is-active" : ""}`}
                aria-hidden={!active}
                tabIndex={active ? 0 : -1}
                data-cursor={pick({ ar: "عرض", en: "View" })}
                onClick={() => onOpen?.(position)}
              >
                <ResponsiveImage
                  name={name}
                  alt={active ? alt : ""}
                  sizes={sizes}
                  priority={priorityFirst && position === 0}
                  eager
                />
              </button>
            );
          })}
        </div>
      </div>
      {count > 1 && (
        <div className="slideshow-controls">
          <button
            type="button"
            className="slideshow-arrow"
            aria-label={labels.previous}
            onClick={() => go(index - 1)}
          >
            {"›"}
          </button>
          <div className="slideshow-dots">
            {images.map((name, position) => (
              <button
                type="button"
                key={name}
                className={position === index ? "is-active" : ""}
                aria-label={formatNumber(position + 1)}
                aria-current={position === index}
                onClick={() => go(position)}
              >
                <span />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="slideshow-arrow"
            aria-label={labels.next}
            onClick={() => go(index + 1)}
          >
            {"‹"}
          </button>
        </div>
      )}
    </div>
  );
}
