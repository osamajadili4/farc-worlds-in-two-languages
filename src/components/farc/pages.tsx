import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ResponsiveImage, getImageSources } from "./responsive-image";
import { ContactCTA } from "./shell";
import { FarcLogo } from "./farc-logo";
import { ContactLines, Icon, InstagramIcon, WhatsAppIcon } from "./contact-lines";
import { OfficeMap, mapLinks } from "./office-map";
import {
  flags,
  heroImage,
  homeServiceImages,
  homeWorkImages,
  homeWhyImage,
  homeCtaImage,
  homeAboutImage,
  imagePlan,
  pageImages,
  hero,
  about,
  services,
  projects,
  portfolio,
  planning,
  whyFarc,
  finalCta,
  contact,
  accreditations,
  nav,
  privacy,
  privacyTitle,
  siteLabels,
  whatsappUrl,
  formatArea,
  type ImageName,
  type Project,
} from "@/lib/farc/site-content";
import { formatNumber } from "@/lib/farc/format";
import { trackEmailClick, trackWhatsAppClick } from "@/lib/farc/tracking";
import {
  depthOf,
  historyLayers,
  installPopGuard,
  setHistoryDepth,
  type HistoryLayer,
} from "@/lib/farc/history-layers";

const t = (copy: { ar: string; en: string }) => (flags.englishEnabled ? copy.en : copy.ar);
const imageAlt = (value: { ar: string; en: string }) =>
  flags.englishEnabled &&
  (typeof document === "undefined" || document.documentElement.lang === "en")
    ? value.en
    : value.ar;
const ctLabels = {
  hint: "\u0627\u0643\u062a\u0628 \u0631\u0633\u0627\u0644\u062a\u0643\u2026 \u0645\u0631\u062d\u0628\u0627\u064b \u0641\u0627\u0631\u0643\u060c \u0644\u0646\u062a\u062d\u062f\u062b \u0639\u0646 \u0645\u0634\u0631\u0648\u0639\u064a",
  write: "\u0627\u0643\u062a\u0628 \u0631\u0633\u0627\u0644\u062a\u0643",
} as const;
const ui = {
  close: "\u0625\u063a\u0644\u0627\u0642",
  previous: "\u0627\u0644\u0633\u0627\u0628\u0642",
  next: "\u0627\u0644\u062a\u0627\u0644\u064a",
  contact: "\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",
  map: "\u0627\u0644\u062e\u0631\u064a\u0637\u0629",
  privacy: "\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629",
  instagram: "\u0625\u0646\u0633\u062a\u063a\u0631\u0627\u0645",
} as const;

function Image({
  name,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
}: {
  name: ImageName;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  return <ResponsiveImage name={name} alt={alt} priority={priority} sizes={sizes} />;
}
function PageHero({ title, image = pageImages.projects }: { title: string; image?: ImageName }) {
  return (
    <section className="page-hero">
      <Image name={image} alt={title} sizes="100vw" />
      <div className="page-hero-copy">
        <h1>{title}</h1>
      </div>
    </section>
  );
}
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const ChevronIcon = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

function useBackToClose(onClose: () => void) {
  const latest = useRef(onClose);
  latest.current = onClose;
  useEffect(() => {
    const layer: HistoryLayer = { depth: 0, close: () => latest.current() };
    let active = false;
    // Deferred so React's development double-run of effects (mount, unmount, mount) pushes only once.
    const timer = window.setTimeout(() => {
      const state = (window.history.state ?? {}) as { pjDepth?: number };
      layer.depth = (state.pjDepth ?? 0) + 1;
      // The prototype method skips the router's own pushState wrapper, which would re-render the route.
      History.prototype.pushState.call(window.history, { ...state, pjDepth: layer.depth }, "");
      installPopGuard();
      historyLayers.add(layer);
      setHistoryDepth(layer.depth);
      active = true;
    }, 0);
    return () => {
      window.clearTimeout(timer);
      if (!active) return;
      historyLayers.delete(layer);
      // Closed from the screen (not by back): take our entry off the history again.
      if (depthOf() === layer.depth) window.history.back();
    };
  }, []);
}

function ProjectLightbox({
  items,
  index,
  close,
  move,
}: {
  items: Project[];
  index: number;
  close: () => void;
  move: (n: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  useBackToClose(close);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const previousFocus = document.activeElement;
    if (!el.open) el.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight")
        move(
          (index + (document.documentElement.dir === "rtl" ? -1 : 1) + items.length) % items.length,
        );
      if (event.key === "ArrowLeft")
        move(
          (index + (document.documentElement.dir === "rtl" ? 1 : -1) + items.length) % items.length,
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, move]);
  const project = items[index]!;
  useEffect(() => {
    const neighbors = new Set(
      items.length > 1
        ? [items[(index - 1 + items.length) % items.length], items[(index + 1) % items.length]]
        : [],
    );
    const preloads: HTMLImageElement[] = [];
    neighbors.forEach((neighbor) => {
      if (!neighbor) return;
      const source = getImageSources(neighbor.image);
      if (!source) return;
      const preload = new window.Image();
      preload.decoding = "async";
      preload.srcset = source.srcSet;
      preload.sizes = "90vw";
      preload.src = source.src;
      preloads.push(preload);
    });
    return () =>
      preloads.forEach((preload) => {
        preload.removeAttribute("src");
        preload.removeAttribute("srcset");
      });
  }, [index, items]);
  const backward = () =>
    move((index + (document.documentElement.dir === "rtl" ? 1 : -1) + items.length) % items.length);
  const forward = () =>
    move((index + (document.documentElement.dir === "rtl" ? -1 : 1) + items.length) % items.length);
  return (
    <dialog
      ref={dialog}
      className="media-dialog project-dialog"
      onClose={close}
      onCancel={close}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      <button className="dialog-close" aria-label={ui.close} onClick={close}>
        <span>{ui.close}</span>
        <CloseIcon />
      </button>
      <div
        className="lightbox-image"
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const end = event.changedTouches[0];
          touchStart.current = null;
          if (!start || !end) return;
          const dx = end.clientX - start.x;
          const dy = end.clientY - start.y;
          // Swipe down closes; a mostly horizontal swipe moves to the next photo.
          if (dy > 90 && dy > Math.abs(dx) * 1.5) close();
          else if (Math.abs(dx) > 45) (dx < 0 ? forward : backward)();
        }}
      >
        <Image name={project.image} alt={imageAlt(project.title)} sizes="90vw" />
        <button
          className="lightbox-prev"
          aria-label={ui.previous}
          onClick={() => move((index - 1 + items.length) % items.length)}
        >
          <ChevronIcon dir="left" />
        </button>
        <button
          className="lightbox-next"
          aria-label={ui.next}
          onClick={() => move((index + 1) % items.length)}
        >
          <ChevronIcon dir="right" />
        </button>
      </div>
      <button type="button" className="lightbox-close-bottom" onClick={close}>
        {ui.close}
      </button>
      <div className="lightbox-info">
        <span>
          {formatNumber(index + 1)} / {formatNumber(items.length)}
        </span>
        <h2>{imageAlt(project.title)}</h2>
        {project.status && <p>{imageAlt(portfolio.statusLabels[project.status])}</p>}
        <div className="spec-row">
          {project.type && <span>{imageAlt(project.type)}</span>}
          {project.location && (
            <span>
              {imageAlt(portfolio.specLabels.location)}: {imageAlt(project.location)}
            </span>
          )}
          {project.buildingAreaM2 != null && (
            <span>
              {imageAlt(portfolio.specLabels.area)}: {formatArea(project.buildingAreaM2)}
            </span>
          )}
          {project.scope && (
            <span>
              {imageAlt(portfolio.specLabels.scope)}: {imageAlt(project.scope)}
            </span>
          )}
          {project.stage && (
            <span>
              {imageAlt(portfolio.specLabels.stage)}: {imageAlt(project.stage)}
            </span>
          )}
        </div>
      </div>
    </dialog>
  );
}

function HomeServices() {
  const [open, setOpen] = useState(1);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const scrollTimer = useRef<number>(0);
  const choose = (index: number) => {
    setOpen(index);
    // On phones the open panel above collapses while this one grows, so bring it back into view.
    if (!window.matchMedia("(max-width: 860px)").matches) return;
    window.clearTimeout(scrollTimer.current);
    scrollTimer.current = window.setTimeout(() => {
      const el = panels.current[index];
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < 80 || rect.bottom > window.innerHeight) {
        el.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
      }
    }, 700);
  };
  useEffect(() => () => window.clearTimeout(scrollTimer.current), []);
  return (
    <section className="hx-services">
      <div className="hx-wrap">
        <h2 data-reveal>{imageAlt(services.title)}</h2>
        <div className="hx-panels">
          {services.items.map((service, index) => (
            <article
              key={service.id}
              ref={(node) => {
                panels.current[index] = node;
              }}
              className={`hx-panel${open === index ? " open" : ""}`}
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover)").matches) setOpen(index);
              }}
            >
              <Image
                name={homeServiceImages[index]!}
                alt=""
                sizes="(max-width: 860px) 100vw, 60vw"
              />
              <button
                type="button"
                className="hx-panel-hit"
                aria-expanded={open === index}
                onClick={() => choose(index)}
                onFocus={() => setOpen(index)}
              >
                <strong>{imageAlt(service.title)}</strong>
              </button>
              <div className="hx-panel-body">
                <p>{imageAlt(service.description)}</p>
                <Link to="/services" hash={service.id} tabIndex={open === index ? 0 : -1}>
                  {imageAlt(siteLabels.readMore)}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeWorks({ onOpen }: { onOpen: (index: number) => void }) {
  const project = projects[0]!;
  const count = homeWorkImages.length;
  const wheel = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const state = useRef({ pos: 0, target: 0, drag: false, startX: 0, startPos: 0, moved: 0 });
  const idle = useRef(0);
  const hovering = useRef(false);

  const wrap = useCallback(
    (d: number) => {
      const r = ((d % count) + count) % count;
      return r > count / 2 ? r - count : r;
    },
    [count],
  );
  const goTo = useCallback((target: number) => {
    state.current.target = target;
    idle.current = performance.now();
  }, []);

  useEffect(() => {
    const el = wheel.current;
    if (!el) return;
    const s = state.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = -1;
    let frame = 0;
    let last = performance.now();
    let acc = 0;
    idle.current = last;
    const draw = () => {
      const width = items.current[0]?.offsetWidth ?? 600;
      const radius = width * 1.05;
      items.current.forEach((item, i) => {
        if (!item) return;
        const d = wrap(i - s.pos);
        const angle = d * 0.27;
        const far = Math.abs(d);
        const x = Math.sin(angle) * radius * 1.35;
        const y = (1 - Math.cos(angle)) * radius * 0.62;
        const scale = Math.max(0.38, 1 - 0.2 * far);
        const opacity = far > 3.4 ? 0 : 1 - Math.max(0, far - 2.6) * 1.25;
        item.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(angle * 52).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        item.style.opacity = String(Math.max(0, opacity));
        item.style.zIndex = String(100 - Math.round(far * 10));
        item.style.setProperty("--dim", String(Math.min(0.55, far * 0.28)));
        item.style.pointerEvents = opacity <= 0 ? "none" : "auto";
        item.tabIndex = far < 0.5 ? 0 : -1;
      });
      const centre = ((Math.round(s.pos) % count) + count) % count;
      if (centre !== current) {
        current = centre;
        dots.current.forEach((dot, i) => dot?.classList.toggle("on", i === centre));
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      if (
        !s.drag &&
        !hovering.current &&
        !document.hidden &&
        !reduced.matches &&
        now - idle.current > 2200
      ) {
        acc += dt;
        if (acc > 4200) {
          acc = 0;
          s.target = Math.round(s.target) + 1;
        }
      } else if (s.drag || hovering.current) {
        acc = 0;
      }
      s.pos += (s.target - s.pos) * Math.min(1, dt * 0.006);
      if (Math.abs(s.target - s.pos) < 0.0005) s.pos = s.target;
      draw();
      frame = requestAnimationFrame(tick);
    };
    draw();
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [count, wrap]);

  const onPointerDown = (event: React.PointerEvent) => {
    const s = state.current;
    s.drag = true;
    s.moved = 0;
    s.startX = event.clientX;
    s.startPos = s.target;
    wheel.current?.classList.add("drag");
  };
  const onPointerMove = (event: React.PointerEvent) => {
    const s = state.current;
    if (!s.drag) return;
    const d = event.clientX - s.startX;
    s.moved = Math.max(s.moved, Math.abs(d));
    const width = items.current[0]?.offsetWidth ?? 600;
    s.target = s.startPos - d / (width * 0.55);
    idle.current = performance.now();
  };
  const endDrag = () => {
    const s = state.current;
    if (!s.drag) return;
    s.drag = false;
    wheel.current?.classList.remove("drag");
    s.target = Math.round(s.target);
    idle.current = performance.now();
  };
  const onItemClick = (index: number) => {
    const s = state.current;
    if (s.moved > 6) {
      s.moved = 0;
      return;
    }
    const centre = ((Math.round(s.pos) % count) + count) % count;
    if (index === centre) onOpen(index);
    else goTo(Math.round(s.pos) + wrap(index - Math.round(s.pos)));
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    const s = state.current;
    if (event.key === "ArrowRight") goTo(Math.round(s.target) - 1);
    if (event.key === "ArrowLeft") goTo(Math.round(s.target) + 1);
  };

  return (
    <section className="hx-works">
      <div className="hx-wrap hx-works-head">
        <h2 data-reveal>{imageAlt(portfolio.title)}</h2>
        <div className="hx-specs">
          {project.type && (
            <div>
              <span>{imageAlt(portfolio.specLabels.type)}</span>
              <strong>{imageAlt(project.type)}</strong>
            </div>
          )}
          {project.location && (
            <div>
              <span>{imageAlt(portfolio.specLabels.location)}</span>
              <strong>{imageAlt(project.location)}</strong>
            </div>
          )}
          {project.buildingAreaM2 != null && (
            <div>
              <span>{imageAlt(portfolio.specLabels.area)}</span>
              <strong>{formatArea(project.buildingAreaM2)}</strong>
            </div>
          )}
        </div>
      </div>
      <div
        className="hx-wheel"
        ref={wheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
        onKeyDown={onKeyDown}
      >
        {homeWorkImages.map((image, index) => (
          <button
            type="button"
            className="hx-work"
            key={image}
            ref={(node) => {
              items.current[index] = node;
            }}
            aria-label={imageAlt(project.title)}
            onClick={() => onItemClick(index)}
          >
            <Image
              name={image}
              alt={imageAlt(project.title)}
              sizes="(max-width: 860px) 74vw, 58vw"
            />
            <span className="hx-dim" />
          </button>
        ))}
      </div>
      <div className="hx-wheel-ctl">
        <button
          type="button"
          className="hx-wheel-arrow"
          aria-label={ui.previous}
          onClick={() => goTo(Math.round(state.current.target) - 1)}
        >
          <ChevronIcon dir="left" />
        </button>
        <div className="hx-wheel-dots" aria-hidden="true">
          {homeWorkImages.map((image, index) => (
            <span
              key={image}
              ref={(node) => {
                dots.current[index] = node;
              }}
              onClick={() =>
                goTo(Math.round(state.current.pos) + wrap(index - Math.round(state.current.pos)))
              }
            />
          ))}
        </div>
        <button
          type="button"
          className="hx-wheel-arrow"
          aria-label={ui.next}
          onClick={() => goTo(Math.round(state.current.target) + 1)}
        >
          <ChevronIcon dir="right" />
        </button>
      </div>
    </section>
  );
}

export function HomePage() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const gallery = homeWorkImages.map((image) => ({ ...projects[0]!, image }));
  return (
    <>
      <section className="hx-hero">
        <Image name={heroImage} alt={imageAlt(hero.slogan)} priority sizes="100vw" />
        <div className="hx-hero-copy">
          <h1>{imageAlt(hero.slogan)}</h1>
          <p>{imageAlt(hero.subline)}</p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick("hero")}
            >
              {imageAlt(hero.primaryCta)}
            </a>
            <Link className="button button-secondary" to="/services">
              {imageAlt(hero.secondaryCta)}
            </Link>
          </div>
        </div>
      </section>
      <section className="hx-about">
        <div className="hx-about-copy">
          <h2 data-reveal>{imageAlt(about.title)}</h2>
          <p>{imageAlt(about.paragraphs[0]!)}</p>
          <p>{imageAlt(about.paragraphs[1]!)}</p>
          <Link className="button button-light" to="/about">
            {imageAlt(siteLabels.readMore)}
          </Link>
        </div>
        <div className="hx-about-photo">
          <Image
            name={homeAboutImage}
            alt={imageAlt(about.title)}
            sizes="(max-width: 860px) 100vw, 55vw"
          />
        </div>
      </section>
      <HomeServices />
      <HomeWorks onOpen={setActiveProject} />
      <section className="hx-why">
        <Image name={homeWhyImage} alt="" sizes="100vw" />
        <div className="hx-wrap hx-why-grid">
          <h2 data-reveal>{imageAlt(whyFarc.title)}</h2>
          <p className="hx-card hx-card-a" data-reveal>
            {imageAlt(whyFarc.paragraphs[0]!)}
          </p>
          <p className="hx-card hx-card-b" data-reveal>
            {imageAlt(whyFarc.paragraphs[1]!)}
          </p>
        </div>
      </section>
      <section className="hx-cta">
        <Image name={homeCtaImage} alt="" sizes="100vw" />
        <div className="hx-wrap hx-cta-grid">
          <div data-reveal>
            <h2>{imageAlt(finalCta.title)}</h2>
            <p>{imageAlt(finalCta.text)}</p>
          </div>
          <div className="hx-cta-actions">
            <a
              className="button button-light"
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick("home_final")}
            >
              {imageAlt(hero.primaryCta)}
            </a>
            <a
              href={`mailto:${contact.email}`}
              dir="ltr"
              onClick={() => trackEmailClick("home_final")}
            >
              {contact.email}
            </a>
          </div>
        </div>
      </section>
      {activeProject !== null && (
        <ProjectLightbox
          items={gallery}
          index={activeProject}
          close={() => setActiveProject(null)}
          move={setActiveProject}
        />
      )}
    </>
  );
}

export function AboutPage() {
  const sizes = "(min-width: 1024px) 40vw, 100vw";
  return (
    <>
      <section className="page-hero ab-hero">
        <Image name={imagePlan.about.hero} alt="" sizes="100vw" priority />
        <div className="page-hero-copy">
          <h1>{imageAlt(about.title)}</h1>
        </div>
      </section>
      <div className="ab-paper">
        <section className="ab-intro">
          <div className="ab-wrap ab-intro-grid">
            <div className="ab-intro-photo" data-reveal suppressHydrationWarning>
              <Image name={imagePlan.about.intro} alt="" sizes={sizes} />
            </div>
            <div className="ab-intro-card" data-reveal suppressHydrationWarning>
              <p className="ab-lead">{imageAlt(about.paragraphs[0]!)}</p>
              <p>{imageAlt(about.paragraphs[1]!)}</p>
              <p>{imageAlt(about.paragraphs[2]!)}</p>
            </div>
          </div>
        </section>
        <section className="ab-timeline">
          <div className="ab-wrap">
            <div className="ab-timeline-line" aria-hidden="true" />
            <div className="ab-timeline-grid">
              {[about.vision, about.mission, about.goal].map((item) => (
                <article
                  className="ab-node"
                  data-reveal
                  key={item.title.ar}
                  suppressHydrationWarning
                >
                  <i aria-hidden="true" />
                  <h2>{imageAlt(item.title)}</h2>
                  <p>{imageAlt(item.text)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
      <section className="ab-why">
        <div className="ab-why-photo" aria-hidden="true">
          <Image name={imagePlan.about.why} alt="" sizes="(min-width: 1024px) 66vw, 100vw" />
        </div>
        <div className="ab-wrap">
          <div className="ab-why-text" data-reveal suppressHydrationWarning>
            <h2>{imageAlt(whyFarc.title)}</h2>
            {whyFarc.paragraphs.map((paragraph, i) => (
              <p key={i}>{imageAlt(paragraph)}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="ab-ac accreditations">
        <div className="ab-ac-photo" aria-hidden="true">
          <Image name={imagePlan.about.accreditations} alt="" sizes="100vw" />
        </div>
        <div className="ab-wrap ab-ac-grid">
          <div className="ab-ac-head" data-reveal suppressHydrationWarning>
            <h2>{imageAlt(accreditations.title)}</h2>
            <p>{imageAlt(accreditations.intro)}</p>
          </div>
          <ul className="ab-ac-list">
            {accreditations.items.map((item, index) => (
              <li key={item.ar} data-reveal suppressHydrationWarning>
                <b aria-hidden="true">
                  <svg viewBox="0 0 48 48">
                    <path
                      d="M24 3 41 10v12c0 11-7 18-17 23C14 40 7 33 7 22V10l17-7Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path d="m16 24 5 5 11-12" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </b>
                <span>{imageAlt(item).replace(/\.$/, "")}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCTA image={imagePlan.about.cta} />
    </>
  );
}

const serviceIcons: Record<string, ReactNode> = {
  consultancy: (
    <>
      <path d="M8 10h32v20H23l-9 8v-8H8z" />
      <path d="M15 17h18M15 23h11" />
    </>
  ),
  "engineering-design": (
    <>
      <path d="M10 40V8l30 32z" />
      <path d="M17 33V23l10 10z" />
      <path d="M10 16h6M10 24h4" />
    </>
  ),
  "interior-design": (
    <>
      <path d="M13 24v-6a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v6" />
      <path d="M7 28a4 4 0 0 1 8 0v4h18v-4a4 4 0 0 1 8 0v11H7z" />
      <path d="M13 39v4M35 39v4" />
    </>
  ),
  supervision: (
    <>
      <path d="M8 31a16 16 0 0 1 32 0z" />
      <path d="M5 35h38" />
      <path d="M24 15v16M17 19v12M31 19v12" />
    </>
  ),
  "project-management": (
    <>
      <path d="M8 8v32" />
      <rect x="13" y="11" width="14" height="6" rx="2" />
      <rect x="20" y="21" width="20" height="6" rx="2" />
      <rect x="15" y="31" width="16" height="6" rx="2" />
    </>
  ),
};
function ServiceIcon({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {serviceIcons[id]}
    </svg>
  );
}

export function ServicesPage() {
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [active, setActive] = useState<string | null>(null);
  // While a click scrolls to a service, the scroll-spy stays quiet so the highlight lands once.
  const locked = useRef(false);
  const lockTimer = useRef<number | undefined>(undefined);
  const strip = useRef<HTMLDivElement>(null);

  const go = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    setActive(id);
    locked.current = true;
    window.clearTimeout(lockTimer.current);
    const release = () => {
      window.clearTimeout(lockTimer.current);
      lockTimer.current = window.setTimeout(() => {
        locked.current = false;
      }, 80);
    };
    lockTimer.current = window.setTimeout(() => {
      locked.current = false;
    }, 1400);
    window.addEventListener("scrollend", release, { once: true });
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView?.({ behavior: calm ? "auto" : "smooth", block: "start" });
  }, []);

  useEffect(() => {
    if (services.items.some((item) => item.id === hash)) {
      setActive(hash);
      const frame = requestAnimationFrame(() => go(hash));
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [hash, go]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (locked.current) return;
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-38% 0px -58% 0px" },
    );
    document.querySelectorAll(".sv-sec").forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      window.clearTimeout(lockTimer.current);
    };
  }, []);

  // Keep the active icon inside the horizontal strip on phones, without moving the page.
  useEffect(() => {
    const box = strip.current;
    const tab = box?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!box || !tab || box.scrollWidth <= box.clientWidth + 1) return;
    box.scrollTo({
      left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  const works = nav.find((item) => item.id === "projects");
  return (
    <>
      <section className="page-hero ab-hero">
        <Image name={imagePlan.services.hero} alt="" sizes="100vw" priority />
        <div className="page-hero-copy">
          <h1>{imageAlt(services.title)}</h1>
        </div>
      </section>
      <nav className="sv-nav" aria-label={imageAlt(services.title)}>
        <div className="sv-nav-row" ref={strip}>
          {services.items.map((item) => (
            <button
              type="button"
              key={item.id}
              aria-current={active === item.id ? "true" : undefined}
              onClick={() => go(item.id)}
            >
              <ServiceIcon id={item.id} />
              <span>{imageAlt(item.title)}</span>
            </button>
          ))}
        </div>
      </nav>
      <div className="ab-paper sv-list">
        {services.items.map((item, index) => {
          const image = item.images[0];
          return (
            <section
              className={`sv-sec${index % 2 ? " sv-flip" : ""}${item.id === "interior-design" ? " sv-plan" : ""}`}
              id={item.id}
              key={item.id}
            >
              <div className="ab-wrap sv-grid">
                {image && (
                  <div className="sv-photo" data-reveal suppressHydrationWarning>
                    <Image
                      name={image}
                      alt={imageAlt(item.title)}
                      sizes="(min-width: 1024px) 60vw, 100vw"
                    />
                  </div>
                )}
                <div className="sv-card" data-reveal suppressHydrationWarning>
                  <div className="sv-head">
                    <span className="sv-icon">
                      <ServiceIcon id={item.id} />
                    </span>
                    <h2>{imageAlt(item.title)}</h2>
                  </div>
                  <p>{imageAlt(item.description)}</p>
                </div>
              </div>
            </section>
          );
        })}
      </div>
      {works && (
        <section className="sv-works">
          <div className="sv-works-photo" aria-hidden="true">
            <Image name={imagePlan.services.works} alt="" sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <div className="ab-wrap">
            <div className="sv-works-text" data-reveal suppressHydrationWarning>
              <h2>{imageAlt(works.label)}</h2>
              <p>{imageAlt(portfolio.intro[0]!)}</p>
              <Link className="button button-light" to="/projects">
                {imageAlt(works.label)}
              </Link>
            </div>
          </div>
        </section>
      )}
      <ContactCTA placement="services_cta" image={imagePlan.services.cta} />
    </>
  );
}

function ProjectDialog({
  project,
  close,
  openImage,
}: {
  project: Project;
  close: () => void;
  openImage: (n: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useBackToClose(close);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const previousFocus = document.activeElement;
    if (!el.open) el.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);
  const title = imageAlt(project.title);
  return (
    <dialog
      ref={dialog}
      className="pj-dialog"
      aria-label={title}
      onClose={close}
      onCancel={close}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      <header className="pj-dh">
        <div>
          <h2>{title}</h2>
          <div className="pj-specs">
            {project.location && (
              <span>
                {imageAlt(portfolio.specLabels.location)}: {imageAlt(project.location)}
              </span>
            )}
            {project.buildingAreaM2 != null && (
              <span>
                {imageAlt(portfolio.specLabels.area)}: {formatArea(project.buildingAreaM2)}
              </span>
            )}
          </div>
        </div>
        <button type="button" className="pj-x" aria-label={ui.close} onClick={close}>
          <span>{ui.close}</span>
          <CloseIcon />
        </button>
      </header>
      <div className="pj-mg">
        {project.gallery.map((image, position) => (
          <button
            type="button"
            key={image}
            aria-label={`${title} ${formatNumber(position + 1)}`}
            onClick={() => openImage(position)}
          >
            <Image
              name={image}
              alt={title}
              sizes={
                position === 0 ? "(min-width: 1024px) 60vw, 94vw" : "(min-width: 1024px) 30vw, 47vw"
              }
            />
          </button>
        ))}
      </div>
    </dialog>
  );
}

export function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const typeName = (project: Project) => (project.type ? imageAlt(project.type) : "");
  const types = [...new Set(projects.map(typeName).filter(Boolean))];
  const shown = projects.filter((project) => filter === "all" || typeName(project) === filter);
  const current = projects.find((project) => project.id === openId) ?? null;
  const items = current ? current.gallery.map((image) => ({ ...current, image })) : [];
  return (
    <>
      <section className="page-hero ab-hero">
        <Image name={pageImages.projects} alt="" sizes="100vw" priority />
        <div className="page-hero-copy">
          <h1>{imageAlt(portfolio.title)}</h1>
        </div>
      </section>
      <div className="pj-page">
        <div className="pj-bg" aria-hidden="true">
          <div className="pj-bgf">
            <div className="pj-gd" />
            <i className="pj-o1" />
            <i className="pj-o2" />
            <i className="pj-o3" />
          </div>
        </div>
        <section className="content-section projects-intro">
          {portfolio.intro.map((paragraph, i) => (
            <p key={i}>{imageAlt(paragraph)}</p>
          ))}
        </section>
        <div className="pj-bar" role="group" aria-label={imageAlt(portfolio.title)}>
          {[
            { key: "all", label: "\u0627\u0644\u0643\u0644", count: projects.length },
            ...types.map((type) => ({
              key: type,
              label: type,
              count: projects.filter((project) => typeName(project) === type).length,
            })),
          ].map((chip) => (
            <button
              type="button"
              key={chip.key}
              aria-pressed={filter === chip.key}
              className={filter === chip.key ? "is-active" : ""}
              onClick={() => setFilter(chip.key)}
            >
              {chip.label}
              <u>:</u>
              <small>{formatNumber(chip.count)}</small>
            </button>
          ))}
        </div>
        <section className="pj-grid">
          {shown.map((project, index) => {
            const [front, second, third] = project.gallery;
            const title = imageAlt(project.title);
            return (
              <button
                type="button"
                key={project.id}
                className="pj-card"
                style={{ animationDelay: `${index * 80}ms` }}
                aria-label={title}
                data-cursor={"\u0639\u0631\u0636"}
                onClick={() => setOpenId(project.id)}
              >
                <div className="pj-tp">
                  <span>{typeName(project)}</span>
                  <u>:</u>
                  <b>{formatNumber(projects.indexOf(project) + 1, 2)}</b>
                  <i />
                </div>
                <div className="pj-stk">
                  {third && (
                    <div className="pj-ly pj-l3">
                      <div className="pj-in">
                        <Image name={third} alt="" sizes="(min-width: 1024px) 30vw, 80vw" />
                      </div>
                    </div>
                  )}
                  {second && (
                    <div className="pj-ly pj-l2">
                      <div className="pj-in">
                        <Image name={second} alt="" sizes="(min-width: 1024px) 30vw, 80vw" />
                      </div>
                    </div>
                  )}
                  <div className="pj-ly pj-l1">
                    <div className="pj-in">
                      <Image name={front!} alt={title} sizes="(min-width: 1024px) 30vw, 80vw" />
                    </div>
                    <div className="pj-cp">
                      <b>{project.location ? imageAlt(project.location) : title}</b>
                      {project.buildingAreaM2 != null && (
                        <span>{formatArea(project.buildingAreaM2)}</span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      </div>
      {(planning.image || planning.intro) && (
        <section className="content-section planning-section">
          <h2>{imageAlt(planning.title)}</h2>
          {planning.intro && <p>{imageAlt(planning.intro)}</p>}
          {planning.image && <Image name={planning.image} alt={imageAlt(planning.title)} />}
        </section>
      )}
      <ContactCTA placement="projects_cta" image={imagePlan.projectsCta} />
      {current && (
        <ProjectDialog
          project={current}
          close={() => {
            setActive(null);
            setOpenId(null);
          }}
          openImage={setActive}
        />
      )}
      {current && active !== null && (
        <ProjectLightbox
          items={items}
          index={active}
          close={() => setActive(null)}
          move={setActive}
        />
      )}
    </>
  );
}

export function ContactPage() {
  // WhatsApp currently points to the supplied office landline; its WhatsApp registration needs confirmation.
  const address = imageAlt(contact.address);
  const lang = imageAlt({ ar: "ar", en: "en" }) as "ar" | "en";
  const [text, setText] = useState("");
  const typed = text.trim();
  const intro = imageAlt(finalCta.text);
  return (
    <section className="ct-phone">
      <ResponsiveImage
        name={pageImages.contact}
        alt=""
        sizes="100vw"
        priority
        className="ct-phone-bg"
      />
      <div className="ct-phone-in">
        <div className="ct-device">
          <div className="ct-screen">
            <div className="ct-bar">
              <span className="ct-av">
                <FarcLogo variant="wordmark" title="FARC" />
              </span>
              <div>
                <b>FARC | فارك</b>
                <small dir="ltr">{contact.whatsappDisplay}</small>
              </div>
            </div>
            <div className="ct-thread">
              <div className="ct-bubble ct-bubble-in">{intro}</div>
              {typed && <div className="ct-bubble ct-bubble-out">{typed}</div>}
            </div>
            <form
              className="ct-composer"
              onSubmit={(event) => {
                event.preventDefault();
                if (!typed) return;
                trackWhatsAppClick("contact_page");
                window.open(whatsappUrl(lang, typed), "_blank", "noopener");
              }}
            >
              <label className="ct-field">
                {!text && <span aria-hidden="true">{ctLabels.hint}</span>}
                <input
                  type="text"
                  value={text}
                  maxLength={300}
                  onChange={(event) => setText(event.target.value)}
                  aria-label={ctLabels.write}
                />
              </label>
              <button type="submit" disabled={!typed} aria-label={imageAlt(hero.primaryCta)}>
                <WhatsAppIcon />
              </button>
            </form>
          </div>
        </div>
        <div className="ct-info">
          <h1>{imageAlt(finalCta.title)}</h1>
          <p>{intro}</p>
          <ul className="ct-chips">
            <li>
              <a
                className="ct-chip-wa"
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackWhatsAppClick("contact_page")}
              >
                <WhatsAppIcon />
                <bdi dir="ltr">{contact.whatsappDisplay}</bdi>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} onClick={() => trackEmailClick("contact_page")}>
                <Icon>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </Icon>
                <bdi dir="ltr">{contact.email}</bdi>
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phoneTel}`}>
                <Icon>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </Icon>
                <bdi dir="ltr">{contact.phoneDisplay}</bdi>
              </a>
            </li>
            <li>
              <a href={contact.instagramUrl} target="_blank" rel="noreferrer">
                <InstagramIcon />
                <bdi dir="ltr">@{contact.instagramHandle}</bdi>
              </a>
            </li>
            <li>
              <a href={mapLinks().open} target="_blank" rel="noreferrer">
                <Icon>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </Icon>
                <span>{address}</span>
              </a>
            </li>
          </ul>
          <div className="ct-map">
            <OfficeMap address={address} />
          </div>
          {contact.hours && <p className="ct-hours">{imageAlt(contact.hours)}</p>}
        </div>
      </div>
    </section>
  );
}
export function PrivacyPage() {
  return (
    <section className="content-section privacy-page">
      <h1>{imageAlt(privacyTitle)}</h1>
      {privacy.sections.map((section) => (
        <article key={section.title.ar}>
          <h2>{imageAlt(section.title)}</h2>
          <p>{imageAlt(section.text)}</p>
        </article>
      ))}
      <p>
        <a href={`mailto:${contact.email}`} dir="ltr" onClick={() => trackEmailClick("privacy")}>
          {contact.email}
        </a>
      </p>
    </section>
  );
}
