import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ResponsiveImage, getImageSources } from "./responsive-image";
import { ContactCTA } from "./shell";
import {
  flags,
  heroImage,
  featuredBands,
  timeOfDay,
  projectImages,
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
  privacyTitle,
  whatsappUrl,
  formatArea,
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
          {new Intl.NumberFormat("ar").format(index + 1)} /{" "}
          {new Intl.NumberFormat("ar").format(items.length)}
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

function TimeOfDay() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset["timeIndex"]));
        });
      },
      { threshold: 0.6 },
    );
    root.querySelectorAll("[data-time-index]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const views = [timeOfDay.day, timeOfDay.dusk, timeOfDay.night];
  const labels = [timeOfDay.labels.day, timeOfDay.labels.dusk, timeOfDay.labels.night];
  return (
    <section className="time-of-day" ref={track} aria-label={imageAlt(portfolio.title)}>
      <div className="time-stage">
        <div className="time-views">
          {views.map((name, index) => (
            <div className={`time-view${active === index ? " is-active" : ""}`} key={name}>
              <Image name={name} alt={imageAlt(portfolio.title)} sizes="100vw" />
            </div>
          ))}
        </div>
        <div className="time-labels" aria-live="polite">
          {labels.map((label, index) => (
            <span className={active === index ? "is-active" : ""} key={label.ar}>
              {imageAlt(label)}
            </span>
          ))}
        </div>
        <span
          className="time-indicator"
          style={{ "--active-index": active } as React.CSSProperties}
        />
      </div>
      <div className="time-sentinels" aria-hidden="true">
        {views.map((view, index) => (
          <span data-time-index={index} key={view} />
        ))}
      </div>
    </section>
  );
}

export function HomePage() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const shown = featuredBands;
  const gallery = projectImages.map((image) => ({ ...projects[0]!, image }));
  const [activeBand, setActiveBand] = useState(0);
  const bandsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = bandsRef.current;
    if (!root) return;
    const bands = [...root.querySelectorAll<HTMLElement>("[data-band-index]")];
    const activeObserver = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!current) return;
        const index = Number((current.target as HTMLElement).dataset["bandIndex"]);
        setActiveBand(index);
        bands.forEach((band, bandIndex) => band.classList.toggle("is-covered", bandIndex < index));
      },
      { threshold: [0.55, 0.75] },
    );
    const decodeObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset["bandIndex"]);
          const next = bands[index + 1]?.querySelector("img");
          if (next?.decode) void next.decode().catch(() => undefined);
          decodeObserver.unobserve(entry.target);
        }),
      { rootMargin: "120% 0px" },
    );
    bands.forEach((band) => {
      activeObserver.observe(band);
      decodeObserver.observe(band);
    });
    return () => {
      activeObserver.disconnect();
      decodeObserver.disconnect();
    };
  }, []);
  return (
    <>
      <section className="editorial-hero">
        <Image name={heroImage} alt={imageAlt(hero.slogan)} priority sizes="100vw" />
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
      </section>
      <section className="editorial-section intro-block">
        <p>{imageAlt(about.paragraphs[0]!)}</p>
        <Link to="/about">{imageAlt(about.title)}</Link>
      </section>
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
      <section className="featured-projects" data-curtain ref={bandsRef}>
        <h2>{imageAlt(portfolio.title)}</h2>
        {shown.map((image, index) => (
          <button
            type="button"
            key={image}
            className={`featured-project${activeBand === index ? " is-visible" : ""}`}
            data-band-index={index}
            data-cursor={"\u0639\u0631\u0636"}
            onClick={() => setActiveProject(projectImages.indexOf(image))}
          >
            <Image name={image} alt={imageAlt(projects[0]!.title)} sizes="100vw" />
            <span className="featured-project-title">{imageAlt(projects[0]!.title)}</span>
            <span className="featured-project-counter">
              {new Intl.NumberFormat("ar").format(index + 1)} /{" "}
              {new Intl.NumberFormat("ar").format(shown.length)}
            </span>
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
          {imageAlt(hero.primaryCta)}
        </a>
        <a href={`mailto:${contact.email}`} dir="ltr" onClick={() => trackEmailClick("home_final")}>
          {contact.email}
        </a>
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
  return (
    <>
      <PageHero title={imageAlt(about.title)} image={pageImages.about} />
      <section className="content-section about-copy">
        {about.paragraphs.map((paragraph, index) => (
          <article data-reveal={index % 2 ? "end" : "start"} key={index}>
            <p>{imageAlt(paragraph)}</p>
            {index < 2 && (
              <Image
                name={index === 0 ? pageImages.about : featuredBands[index - 1]!}
                alt={imageAlt(about.title)}
              />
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
        <ul className="accreditation-list" data-reveal="start">
          {accreditations.items.map((item, index) => (
            <li key={item.ar}>
              <span className="accreditation-number">
                {new Intl.NumberFormat("ar", {
                  minimumIntegerDigits: 2,
                  useGrouping: false,
                }).format(index + 1)}
              </span>
              <svg aria-hidden="true" viewBox="0 0 48 48">
                <path
                  d="M24 3 41 10v12c0 11-7 18-17 23C14 40 7 33 7 22V10l17-7Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path d="m16 24 5 5 11-12" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span>{imageAlt(item).replace(/\.$/, "")}</span>
            </li>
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
  const [gallery, setGallery] = useState<Project[] | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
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
      <PageHero title={imageAlt(services.title)} image={pageImages.services} />
      <section className="services-accordion">
        {services.items.map((service, index) => {
          const isOpen = active === service.id;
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
                inert={!isOpen}
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div>
                  <div className="service-panel-inner">
                    <div className="service-gallery">
                      <button
                        type="button"
                        className="service-main-image"
                        onClick={() => {
                          setGallery(galleryItems);
                          setGalleryIndex(0);
                        }}
                      >
                        <Image
                          name={service.images[0]!}
                          alt={imageAlt(service.title)}
                          sizes="(min-width:1024px) 50vw, 100vw"
                        />
                      </button>
                      <div className="service-thumbnails">
                        {serviceImages
                          .slice(0, serviceImages.length > 6 ? 5 : 6)
                          .map((image, imageIndex) => (
                            <button
                              type="button"
                              key={image}
                              aria-label={`${imageAlt(service.title)} ${new Intl.NumberFormat("ar").format(imageIndex + 1)}`}
                              onClick={() => {
                                setGallery(galleryItems);
                                setGalleryIndex(imageIndex);
                              }}
                            >
                              <Image name={image} alt="" sizes="160px" />
                            </button>
                          ))}
                        {serviceImages.length > 6 && (
                          <button
                            className="gallery-more"
                            type="button"
                            onClick={() => {
                              setGallery(galleryItems);
                              setGalleryIndex(5);
                            }}
                          >
                            +{serviceImages.length - 6}
                          </button>
                        )}
                      </div>
                    </div>
                    <div>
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
                            .join(" \u00b7 ")}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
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

export function ProjectsPage() {
  const [active, setActive] = useState<number | null>(null);
  const shown = projects;
  const gallery = shown.flatMap((project) =>
    project.gallery.map((image) => ({ ...project, image })),
  );
  const projectStarts = shown.map((project) => gallery.findIndex((item) => item.id === project.id));
  return (
    <>
      <PageHero title={imageAlt(portfolio.title)} image={pageImages.projects} />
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
              onClick={() => setActive(projectStarts[index]!)}
            >
              <Image name={project.image} alt={imageAlt(project.title)} />
              <strong>{imageAlt(project.title)}</strong>
              {project.status && (
                <span className="status-chip">
                  {imageAlt(portfolio.statusLabels[project.status])}
                </span>
              )}
              <span className="spec-row">
                {[
                  project.type && imageAlt(project.type),
                  project.location && imageAlt(project.location),
                  project.buildingAreaM2 != null && formatArea(project.buildingAreaM2),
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
      {projects[0] && <TimeOfDay />}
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
        <address>
          {imageAlt(contact.address)}
          <a href={`tel:${contact.phoneTel}`} dir="ltr">
            {contact.phoneDisplay}
          </a>
          <a
            className="button button-primary"
            href={whatsappUrl()}
            onClick={() => trackWhatsAppClick("contact_page")}
          >
            {imageAlt(hero.primaryCta)}
          </a>
          <a
            href={`mailto:${contact.email}`}
            dir="ltr"
            onClick={() => trackEmailClick("contact_page")}
          >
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
