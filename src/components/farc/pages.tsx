import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ResponsiveImage, getImageSources } from "./responsive-image";
import { ContactCTA } from "./shell";
import { ContactLines } from "./contact-lines";
import { Slideshow } from "./slideshow";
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

const t = (copy: { ar: string; en: string }) => (flags.englishEnabled ? copy.en : copy.ar);
const imageAlt = (value: { ar: string; en: string }) =>
  flags.englishEnabled &&
  (typeof document === "undefined" || document.documentElement.lang === "en")
    ? value.en
    : value.ar;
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
  const touchStart = useRef<number | null>(null);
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
        {"\u00d7"}
      </button>
      <div
        className="lightbox-image"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const end = event.changedTouches[0]?.clientX;
          if (start !== null && end !== undefined && Math.abs(end - start) > 45)
            (end < start ? forward : backward)();
          touchStart.current = null;
        }}
      >
        <Image name={project.image} alt={imageAlt(project.title)} sizes="90vw" />
      </div>
      <button className="lightbox-prev" aria-label={ui.previous} onClick={backward}>
        {"\u2039"}
      </button>
      <button className="lightbox-next" aria-label={ui.next} onClick={forward}>
        {"\u203a"}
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
          aria-label="‹"
          onClick={() => goTo(Math.round(state.current.target) - 1)}
        >
          ‹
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
          aria-label="›"
          onClick={() => goTo(Math.round(state.current.target) + 1)}
        >
          ›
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

/** Stack of images that replace each other with a soft wipe; the previous one stays underneath. */
function WipeStack({
  items,
  active,
  alt,
  sizes,
}: {
  items: { key: string; name: ImageName }[];
  active: string;
  alt: string;
  sizes: string;
}) {
  const [pair, setPair] = useState<{ cur: string; prev: string | null }>({
    cur: active,
    prev: null,
  });
  if (pair.cur !== active) setPair({ cur: active, prev: pair.cur });
  return (
    <div className="wipe-stack">
      {items.map((item) => (
        <div
          key={item.key}
          className={`wipe-item${item.key === active ? " on" : item.key === pair.prev ? " prev" : ""}`}
          aria-hidden={item.key !== active}
        >
          <ResponsiveImage
            name={item.name}
            alt={item.key === active ? alt : ""}
            sizes={sizes}
            eager
          />
        </div>
      ))}
    </div>
  );
}

export function ServicesPage() {
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [active, setActive] = useState<string>(services.items[0]?.id ?? "");
  const [shot, setShot] = useState(0);
  const [gallery, setGallery] = useState<Project[] | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (services.items.some((item) => item.id === hash)) {
      setActive(hash);
      setShot(0);
    }
  }, [hash]);
  function select(id: string) {
    setActive(id);
    setShot(0);
  }
  // Keep the active tab visible inside the horizontal strip (phones) without moving the page.
  useEffect(() => {
    const strip = tabs.current;
    const tab = strip?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth + 1) return;
    const target = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
    strip.scrollTo({ left: target, behavior: "smooth" });
  }, [active]);
  const activeIndex = Math.max(
    0,
    services.items.findIndex((item) => item.id === active),
  );
  const service = services.items[activeIndex]!;
  const serviceImages: ImageName[] = [...service.images];
  const galleryItems: Project[] = serviceImages.map((image) => ({
    id: image,
    image,
    gallery: serviceImages,
    title: service.title,
    type: null,
    status: null,
    location: null,
    buildingAreaM2: null,
    scope: null,
    stage: null,
  }));
  const associatedProject =
    "projectId" in service
      ? projects.find((project) => project.id === service.projectId)
      : undefined;
  const stageItems = services.items.flatMap((item) =>
    item.images.map((name, position) => ({ key: `${item.id}:${position}`, name })),
  );
  const total = services.items.length;
  const step = (delta: number) => select(services.items[(activeIndex + delta + total) % total]!.id);
  function onKeyDown(event: React.KeyboardEvent) {
    const move =
      event.key === "ArrowDown" || event.key === "ArrowLeft"
        ? 1
        : event.key === "ArrowUp" || event.key === "ArrowRight"
          ? -1
          : 0;
    if (!move) return;
    event.preventDefault();
    const next = services.items[(activeIndex + move + total) % total]!;
    select(next.id);
    tabs.current?.querySelector<HTMLElement>(`#tab-${next.id}`)?.focus();
  }
  return (
    <>
      <PageHero title={imageAlt(services.title)} image={pageImages.services} />
      <section className="services-showcase">
        <div
          className="services-tabs"
          role="tablist"
          aria-orientation="vertical"
          ref={tabs}
          onKeyDown={onKeyDown}
        >
          {services.items.map((item, index) => (
            <button
              type="button"
              role="tab"
              key={item.id}
              id={`tab-${item.id}`}
              aria-selected={active === item.id}
              aria-controls="services-stage"
              tabIndex={active === item.id ? 0 : -1}
              onClick={() => select(item.id)}
            >
              <span>{formatNumber(index + 1)}</span>
              <strong>{imageAlt(item.title)}</strong>
            </button>
          ))}
        </div>
        <div
          className={serviceImages.length ? "services-stage" : "services-stage no-media"}
          id="services-stage"
          role="tabpanel"
          aria-labelledby={`tab-${service.id}`}
        >
          {serviceImages.length > 0 && (
            <div className="services-media">
              <WipeStack
                items={stageItems}
                active={`${service.id}:${Math.min(shot, serviceImages.length - 1)}`}
                alt={imageAlt(service.title)}
                sizes="(min-width:1024px) 55vw, 100vw"
              />
              <button
                type="button"
                className="services-open"
                aria-label={imageAlt(service.title)}
                data-cursor={"عرض"}
                onClick={() => {
                  setGallery(galleryItems);
                  setGalleryIndex(Math.min(shot, serviceImages.length - 1));
                }}
              />
              <div className="services-arrows">
                <button type="button" aria-label={ui.previous} onClick={() => step(-1)}>
                  {"›"}
                </button>
                <button type="button" aria-label={ui.next} onClick={() => step(1)}>
                  {"‹"}
                </button>
              </div>
            </div>
          )}
          <div className="services-copy" key={service.id}>
            <p className="services-count">
              {formatNumber(activeIndex + 1)} / {formatNumber(total)}
            </p>
            <h2>{imageAlt(service.title)}</h2>
            <p>{imageAlt(service.description)}</p>
            {associatedProject && (
              <p className="service-spec">
                {[
                  associatedProject.type && imageAlt(associatedProject.type),
                  associatedProject.location && imageAlt(associatedProject.location),
                  associatedProject.buildingAreaM2 != null &&
                    formatArea(associatedProject.buildingAreaM2),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
            {serviceImages.length > 1 && (
              <div className="services-thumbs">
                {serviceImages.map((image, imageIndex) => (
                  <button
                    type="button"
                    key={image}
                    aria-pressed={imageIndex === shot}
                    aria-label={`${imageAlt(service.title)} ${formatNumber(imageIndex + 1)}`}
                    onClick={() => setShot(imageIndex)}
                  >
                    <Image name={image} alt="" sizes="160px" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <ContactCTA placement="services_cta" />
      {gallery && (
        <ProjectLightbox
          items={gallery}
          index={galleryIndex}
          close={() => setGallery(null)}
          move={setGalleryIndex}
        />
      )}
    </>
  );
}

type GalleryLayout = "slideshow" | "rail" | "mosaic" | "duo";
/** Every group of the portfolio is presented differently: [layout, number of images]. */
const galleryPlans: Record<string, [GalleryLayout, number][]> = {
  r0266: [
    ["slideshow", 4],
    ["rail", 5],
    ["mosaic", 4],
  ],
  interior: [["duo", 2]],
};

export function ProjectsPage() {
  const [active, setActive] = useState<number | null>(null);
  const [tab, setTab] = useState(0);
  const shown = projects;
  const gallery = shown.flatMap((project) =>
    project.gallery.map((image) => ({ ...project, image })),
  );
  const projectStarts = shown.map((project) => gallery.findIndex((item) => item.id === project.id));
  const project = shown[tab] ?? shown[0]!;
  const start = projectStarts[tab] ?? 0;
  const rest = project.gallery.slice(1);
  const blocks: { layout: GalleryLayout; items: ImageName[]; offset: number }[] = [];
  let cursor = 0;
  (galleryPlans[project.id] ?? [["mosaic", rest.length]]).forEach(([layout, size], n, all) => {
    const take = n === all.length - 1 ? rest.length - cursor : size;
    if (take > 0) blocks.push({ layout, items: rest.slice(cursor, cursor + take), offset: cursor });
    cursor += take;
  });
  const specs = [
    project.location && [portfolio.specLabels.location, imageAlt(project.location)],
    project.buildingAreaM2 != null && [
      portfolio.specLabels.area,
      formatArea(project.buildingAreaM2),
    ],
    project.scope && [portfolio.specLabels.scope, imageAlt(project.scope)],
    project.stage && [portfolio.specLabels.stage, imageAlt(project.stage)],
  ].filter(Boolean) as [{ ar: string; en: string }, string][];
  return (
    <>
      <PageHero title={imageAlt(portfolio.title)} image={pageImages.projects} />
      <section className="content-section projects-intro">
        {portfolio.intro.map((paragraph, i) => (
          <p key={i}>{imageAlt(paragraph)}</p>
        ))}
      </section>
      <div className="project-tabs" role="tablist" hidden={shown.length < 2}>
        {shown.map((item, index) => (
          <button
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={tab === index}
            aria-controls="project-panel"
            key={item.id}
            className={tab === index ? "is-active" : ""}
            onClick={() => setTab(index)}
          >
            {item.type ? imageAlt(item.type) : imageAlt(item.title)}
          </button>
        ))}
      </div>
      <section
        className="project-panel"
        id="project-panel"
        role="tabpanel"
        aria-labelledby={`tab-${project.id}`}
        key={project.id}
      >
        <header className="project-detail">
          <h2>{imageAlt(project.title)}</h2>
          {project.status && (
            <span className="status-chip">{imageAlt(portfolio.statusLabels[project.status])}</span>
          )}
          {specs.length > 0 && (
            <dl>
              {specs.map(([label, value]) => (
                <div key={label.ar}>
                  <dt>{imageAlt(label)}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>
        <div className="gallery-section">
          <div className="gallery-block gallery-cover">
            <button
              type="button"
              data-cursor={"\u0639\u0631\u0636"}
              aria-label={imageAlt(project.title)}
              onClick={() => setActive(start)}
            >
              <Image name={project.gallery[0]!} alt={imageAlt(project.title)} sizes="100vw" />
            </button>
          </div>
          {blocks.map((block) => {
            const open = (position: number) => setActive(start + 1 + block.offset + position);
            if (block.layout === "slideshow")
              return (
                <Slideshow
                  key={block.layout}
                  className="gallery-slideshow"
                  effect="slide"
                  images={block.items}
                  alt={imageAlt(project.title)}
                  sizes="(min-width: 1024px) 1100px, 100vw"
                  interval={3400}
                  onOpen={open}
                  labels={{ previous: ui.previous, next: ui.next }}
                />
              );
            return (
              <div className={`gallery-block gallery-${block.layout}`} key={block.layout}>
                {block.items.map((image, position) => (
                  <button
                    type="button"
                    key={image}
                    data-cursor={"\u0639\u0631\u0636"}
                    aria-label={`${imageAlt(project.title)} ${formatNumber(block.offset + position + 2)}`}
                    onClick={() => open(position)}
                  >
                    <Image
                      name={image}
                      alt={imageAlt(project.title)}
                      sizes={
                        block.layout === "rail"
                          ? "(min-width: 1024px) 40vw, 82vw"
                          : "(min-width: 1024px) 33vw, 50vw"
                      }
                    />
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </section>
      {(planning.image || planning.intro) && (
        <section className="content-section planning-section">
          <h2>{imageAlt(planning.title)}</h2>
          {planning.intro && <p>{imageAlt(planning.intro)}</p>}
          {planning.image && <Image name={planning.image} alt={imageAlt(planning.title)} />}
        </section>
      )}
      <ContactCTA placement="projects_cta" />
      {active !== null && (
        <ProjectLightbox
          items={gallery}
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
  return (
    <>
      <PageHero title={imageAlt(nav[4].label)} image={pageImages.contact} />
      <section className="contact-grid content-section">
        <div className="contact-layout">
          <address>
            <ContactLines address={imageAlt(contact.address)} source="contact_page" />
            <a
              className="button button-primary"
              href={whatsappUrl()}
              onClick={() => trackWhatsAppClick("contact_page")}
            >
              {imageAlt(hero.primaryCta)}
            </a>
            {contact.hours && <p>{imageAlt(contact.hours)}</p>}
            <a href={mapLinks().open} target="_blank" rel="noreferrer">
              {ui.map}
            </a>
          </address>
          <OfficeMap address={imageAlt(contact.address)} />
        </div>
      </section>
    </>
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
