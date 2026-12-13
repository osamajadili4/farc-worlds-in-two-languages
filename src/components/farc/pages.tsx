import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ResponsiveImage } from "./responsive-image";
import { ContactCTA } from "./shell";
import {
  flags,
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
  privacyTitle,
  whatsappUrl,
  shouldShowDraft,
  draftImageLabel,
  type ImageName,
  type Project,
} from "@/lib/farc/site-content";
import { trackEmailClick, trackWhatsAppClick } from "@/lib/farc/tracking";

const t = (copy: { ar: string; en: string }) => (flags.englishEnabled ? copy.en : copy.ar);
const imageAlt = (value: { ar: string; en: string }) =>
  flags.englishEnabled &&
  (typeof document === "undefined" || document.documentElement.lang === "en")
    ? value.en
    : value.ar;
const ui = {
  play: "\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0645\u0631\u0626\u064a",
  close: "\u0625\u063a\u0644\u0627\u0642",
  previous: "\u0627\u0644\u0633\u0627\u0628\u0642",
  next: "\u0627\u0644\u062a\u0627\u0644\u064a",
  contact: "\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",
  map: "\u0627\u0644\u062e\u0631\u064a\u0637\u0629",
  privacy: "\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629",
  instagram: "\u0625\u0646\u0633\u062a\u063a\u0631\u0627\u0645",
} as const;

function DraftChip() {
  return flags.draftMode ? <span className="draft-chip">{imageAlt(draftImageLabel)}</span> : null;
}
function Image({
  name,
  alt,
  priority = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
}: {
  name: ImageName;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  return <ResponsiveImage name={name} alt={alt} priority={priority} sizes={sizes} />;
}
function PageHero({
  title,
  image = "render-villa-arches" as ImageName,
}: {
  title: string;
  image?: ImageName;
}) {
  return (
    <section className="page-hero">
      <Image name={image} alt={title} sizes="100vw" />
      <div className="page-hero-copy">
        <h1>{title}</h1>
      </div>
      <DraftChip />
    </section>
  );
}
function VideoBlock() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <section className="video-section">
      <button
        className="video-poster"
        data-cursor={"\u062a\u0634\u063a\u064a\u0644"}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={ui.play}
      >
        <img
          src="/media/farc-showreel-poster.webp"
          alt=""
          width="1280"
          height="720"
          loading="lazy"
        />
        <span aria-hidden="true">▶</span>
      </button>
      <dialog
        ref={dialog}
        className="media-dialog"
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <button className="dialog-close" aria-label={ui.close} onClick={() => setOpen(false)}>
          {"\u00d7"}
        </button>
        {open && (
          <video controls playsInline preload="none" poster="/media/farc-showreel-poster.webp">
            <source src="/media/farc-showreel-720.mp4" type="video/mp4" />
            <source src="/media/farc-showreel-480.mp4" type="video/mp4" />
          </video>
        )}
      </dialog>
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
          {new Intl.NumberFormat("ar").format(index + 1)} /{" "}
          {new Intl.NumberFormat("ar").format(items.length)}
        </span>
        <h2>{imageAlt(project.title)}</h2>
        <p>{imageAlt(portfolio.statusLabels[project.status])}</p>
        <div className="spec-row">
          {project.location && (
            <span>
              {imageAlt(portfolio.specLabels.location)}: {imageAlt(project.location)}
            </span>
          )}
          {project.buildingAreaM2 != null && (
            <span>
              {imageAlt(portfolio.specLabels.area)}: {project.buildingAreaM2}{" "}
              {imageAlt(portfolio.specLabels.areaUnit)}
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

export function HomePage() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const shown = projects.filter((project) => shouldShowDraft(project.draft)).slice(0, 3);
  return (
    <>
      <section className="editorial-hero">
        <Image name="render-villa-arches" alt={imageAlt(hero.slogan)} priority sizes="100vw" />
        <div className="editorial-hero-copy">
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
        <DraftChip />
      </section>
      <section className="editorial-section intro-block">
        <p>{imageAlt(about.paragraphs[0]!)}</p>
        <Link to="/about">{imageAlt(about.title)}</Link>
      </section>
      <VideoBlock />
      <section className="services-strip">
        <h2>{imageAlt(services.title)}</h2>
        <div>
          {services.items.map((service) => (
            <Link key={service.id} to="/services" hash={service.id}>
              <span>{service.id}</span>
              <strong>{imageAlt(service.title)}</strong>
            </Link>
          ))}
        </div>
      </section>
      <section className="featured-projects" data-curtain>
        <h2>{imageAlt(portfolio.title)}</h2>
        {shown.map((project, index) => (
          <button
            type="button"
            key={project.id}
            className="featured-project"
            data-cursor={"\u0639\u0631\u0636"}
            onClick={() => setActiveProject(index)}
          >
            <Image name={project.image} alt={imageAlt(project.title)} sizes="100vw" />
            <span className="featured-project-title">{imageAlt(project.title)}</span>
            <span className="featured-project-counter">
              {new Intl.NumberFormat("ar").format(index + 1)} /{" "}
              {new Intl.NumberFormat("ar").format(shown.length)}
            </span>
            {project.draft && <DraftChip />}
          </button>
        ))}
      </section>
      <section className="editorial-section why-block">
        <h2>{imageAlt(whyFarc.title)}</h2>
        <p>{imageAlt(whyFarc.paragraphs[0]!)}</p>
      </section>
      <section className="final-cta" data-curtain>
        <h2>{imageAlt(finalCta.title)}</h2>
        <p>{imageAlt(finalCta.text)}</p>
        <a
          className="button button-primary"
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackWhatsAppClick("home_final")}
        >
          {imageAlt(finalCta.whatsappLabel)}
        </a>
        <a href={`mailto:${contact.email}`} onClick={() => trackEmailClick("home_final")}>
          {contact.email}
        </a>
      </section>
      {activeProject !== null && (
        <ProjectLightbox
          items={shown}
          index={activeProject}
          close={() => setActiveProject(null)}
          move={setActiveProject}
        />
      )}
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero title={imageAlt(about.title)} image="render-villa-street" />
      <section className="content-section about-copy">
        {about.paragraphs.map((paragraph, index) => (
          <article data-reveal={index % 2 ? "end" : "start"} key={index}>
            <p>{imageAlt(paragraph)}</p>
            {index < 2 && (
              <>
                <Image
                  name={index === 0 ? "render-villa-arches" : "render-garden-courtyard"}
                  alt={imageAlt(about.title)}
                />
                <DraftChip />
              </>
            )}
          </article>
        ))}
      </section>
      <section className="values-grid" data-curtain>
        {[about.vision, about.mission, about.goal].map((item) => (
          <article key={item.title.ar}>
            <h2>{imageAlt(item.title)}</h2>
            <p>{imageAlt(item.text)}</p>
          </article>
        ))}
      </section>
      <section className="content-section">
        <h2>{imageAlt(whyFarc.title)}</h2>
        {whyFarc.paragraphs.map((paragraph, i) => (
          <p key={i}>{imageAlt(paragraph)}</p>
        ))}
      </section>
      <section className="content-section accreditations">
        <h2>{imageAlt(accreditations.title)}</h2>
        <p>{imageAlt(accreditations.intro)}</p>
        <ul>
          {accreditations.items.map((item) => (
            <li key={item.ar}>{imageAlt(item)}</li>
          ))}
        </ul>
      </section>
      <ContactCTA />
    </>
  );
}

export function ServicesPage() {
  const navigate = useNavigate();
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [active, setActive] = useState<string>(services.items[0]?.id ?? "");
  useEffect(() => {
    const id = hash;
    if (services.items.some((item) => item.id === id)) setActive(id);
  }, [hash]);
  function select(id: string) {
    setActive(id);
    if (id) navigate({ to: "/services", hash: id, replace: true, resetScroll: false });
    else navigate({ to: "/services", replace: true, resetScroll: false });
  }
  return (
    <>
      <PageHero title={imageAlt(services.title)} />
      <section className="services-accordion">
        {services.items.map((service, index) => {
          const isOpen = active === service.id;
          return (
            <article
              className="service-panel"
              id={service.id}
              key={service.id}
              data-reveal={index % 2 ? "end" : "start"}
            >
              <h2>
                <button
                  aria-expanded={isOpen}
                  aria-controls={`${service.id}-content`}
                  onClick={() => select(isOpen ? "" : service.id)}
                >
                  <span>{new Intl.NumberFormat("ar").format(index + 1)}</span>
                  {imageAlt(service.title)}
                </button>
              </h2>
              <div
                id={`${service.id}-content`}
                className="service-panel-content"
                aria-hidden={!isOpen}
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div>
                  <div className="service-panel-inner">
                    <Image name={service.image} alt={imageAlt(service.title)} />
                    <div>
                      <p>{imageAlt(service.description)}</p>
                      <DraftChip />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
      <ContactCTA placement="services_cta" />
    </>
  );
}

export function ProjectsPage() {
  const [active, setActive] = useState<number | null>(null);
  const shown = projects.filter((project) => shouldShowDraft(project.draft));
  return (
    <>
      <PageHero title={imageAlt(portfolio.title)} />
      <section className="content-section projects-intro">
        {portfolio.intro.map((paragraph, i) => (
          <p key={i}>{imageAlt(paragraph)}</p>
        ))}
      </section>
      {shown.length > 0 && (
        <section className="project-grid">
          {shown.map((project, index) => (
            <button
              type="button"
              className={`project-card${index === 0 ? " project-featured" : ""}`}
              key={project.id}
              onClick={() => setActive(index)}
            >
              <Image name={project.image} alt={imageAlt(project.title)} />
              <strong>{imageAlt(project.title)}</strong>
              <span className="status-chip">
                {imageAlt(portfolio.statusLabels[project.status])}
              </span>
              {project.draft && <DraftChip />}
              <span className="spec-row">
                {[
                  project.location && imageAlt(project.location),
                  project.buildingAreaM2 != null &&
                    `${project.buildingAreaM2} ${imageAlt(portfolio.specLabels.areaUnit)}`,
                  project.scope && imageAlt(project.scope),
                  project.stage && imageAlt(project.stage),
                ]
                  .filter(Boolean)
                  .join(" \u00b7 ")}
              </span>
            </button>
          ))}
        </section>
      )}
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
          items={shown}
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
      <PageHero title={imageAlt(nav[4].label)} />
      <section className="contact-grid content-section">
        <address>
          {imageAlt(contact.address)}
          <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
          <a
            className="button button-primary"
            href={whatsappUrl()}
            onClick={() => trackWhatsAppClick("contact_page")}
          >
            {imageAlt(finalCta.whatsappLabel)}
          </a>
          <a href={`mailto:${contact.email}`} onClick={() => trackEmailClick("contact_page")}>
            {contact.email}
          </a>
          <a href={contact.instagramUrl} target="_blank" rel="noreferrer">
            {ui.instagram}
          </a>
          {contact.hours && <p>{imageAlt(contact.hours)}</p>}
          {contact.mapUrl && <a href={contact.mapUrl}>{ui.map}</a>}
        </address>
      </section>
    </>
  );
}
export function PrivacyPage() {
  return (
    <section className="content-section privacy-page">
      <h1>{imageAlt(privacyTitle)}</h1>
    </section>
  );
}
