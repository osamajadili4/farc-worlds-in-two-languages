import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { formatNumber } from "@/lib/farc/format";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ContactLines, ShieldIcon, WhatsAppIcon } from "./contact-lines";
import { FarcLogo } from "./farc-logo";
import { useLanguage } from "./language";
import { pick } from "@/lib/farc/locale";
import { MotionEffects } from "./motion-effects";
import {
  activateTracking,
  getConsent,
  hasConsent,
  setConsent,
  trackEmailClick,
  trackPageView,
  trackWhatsAppClick,
  marketingConfig,
} from "@/lib/farc/tracking";
import {
  contact,
  finalCta,
  flags,
  hero,
  nav,
  whatsappUrl,
  type ImageName,
} from "@/lib/farc/site-content";
import { ResponsiveImage } from "./responsive-image";

const localize = pick;
const labels = {
  get navigation() {
    return pick({
      ar: "\u0627\u0644\u062a\u0646\u0642\u0644 \u0627\u0644\u0631\u0626\u064a\u0633\u064a",
      en: "Main navigation",
    });
  },
  get openMenu() {
    return pick({
      ar: "\u0641\u062a\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629",
      en: "Open menu",
    });
  },
  get closeMenu() {
    return pick({
      ar: "\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629",
      en: "Close menu",
    });
  },
  get whatsapp() {
    return pick({ ar: "\u0648\u0627\u062a\u0633\u0627\u0628", en: "WhatsApp" });
  },
  get instagram() {
    return pick({ ar: "\u0625\u0646\u0633\u062a\u063a\u0631\u0627\u0645", en: "Instagram" });
  },
  get footerNav() {
    return pick({
      ar: "\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0645\u0648\u0642\u0639",
      en: "Site links",
    });
  },
  get privacy() {
    return pick({
      ar: "\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629",
      en: "Privacy Policy",
    });
  },
  get cookie() {
    return pick({
      ar: "\u062a\u0641\u0636\u064a\u0644\u0627\u062a \u0645\u0644\u0641\u0627\u062a \u0627\u0644\u0627\u0631\u062a\u0628\u0627\u0637",
      en: "Cookie preferences",
    });
  },
  get cookieTitle() {
    return pick({ ar: "ملفات تعريف الارتباط", en: "Cookies" });
  },
  get cookieText() {
    return pick({
      ar: "نستخدم ملفات تعريف الارتباط لقياس الزيارات وتحسين تجربتكم على الموقع، ولا نفعّلها إلا بموافقتكم.",
      en: "We use cookies to measure visits and improve your experience on the site, and we only enable them with your consent.",
    });
  },
  get accept() {
    return pick({ ar: "\u0642\u0628\u0648\u0644", en: "Accept" });
  },
  get decline() {
    return pick({ ar: "\u0631\u0641\u0636", en: "Decline" });
  },
};

export function Logo() {
  return (
    <Link to="/" className="brand-logo" aria-label="FARC" dir="ltr">
      <FarcLogo variant="full" aria-hidden="true" />
    </Link>
  );
}

export function ContactCTA({
  placement = "home_final",
  image,
}: {
  placement?: string;
  image?: ImageName;
}) {
  return (
    <section className={image ? "hx-cta" : "hx-cta hx-cta-plain"}>
      {image && <ResponsiveImage name={image} alt="" sizes="100vw" />}
      <div className="hx-wrap hx-cta-grid">
        <div>
          <h2>{localize(finalCta.title)}</h2>
          <p>{localize(finalCta.text)}</p>
        </div>
        <div className="hx-cta-actions">
          <a
            className="button button-light"
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsAppClick(placement)}
          >
            {localize(hero.primaryCta)}
          </a>
          <a href={`mailto:${contact.email}`} dir="ltr" onClick={() => trackEmailClick(placement)}>
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Header backdrop: the footer's two waves, scaled down, with a faded C mark that drifts with them. */
function HeaderDeco() {
  return (
    <div className="hd-deco" aria-hidden="true">
      <svg className="hd-wave hd-wave-a" viewBox="0 0 600 360" focusable="false">
        <defs>
          <linearGradient id="hd-grad-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6aa8ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#1b3fb8" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path d="M600 0v250C520 330 420 260 340 190S150 60 60 0Z" fill="url(#hd-grad-a)" />
        <path
          d="M600 0v140C540 190 450 150 380 90 350 64 330 30 310 0Z"
          fill="#ffffff"
          opacity="0.07"
        />
      </svg>
      <svg className="hd-wave hd-wave-b" viewBox="0 0 600 360" focusable="false">
        <defs>
          <linearGradient id="hd-grad-b" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#2f6cff" stopOpacity="0.6" />
            <stop offset="1" stopColor="#0b1d6b" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d="M0 360V170C80 90 190 150 280 230S470 330 600 360Z" fill="url(#hd-grad-b)" />
        <path
          d="M0 360V250C70 210 150 250 230 310 250 326 270 344 290 360Z"
          fill="#ffffff"
          opacity="0.06"
        />
      </svg>
      <svg className="hd-c" viewBox="0 0 32.15 64.37" focusable="false">
        <defs>
          <linearGradient id="hd-grad-c" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#8cc4ee" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <path
          d="M32.15 64.3C16.29 64.37 2.43 52.76 0 36.82L11.63 36.77C13.78 46.31 22 52.96 32.05 53.1L32.15 64.3"
          fill="url(#hd-grad-c)"
        />
        <path
          d="M32.15 0L32.1 11.15C22.92 11.21 14.88 17.14 11.93 25.87L0.22 25.89C3.45 10.78 16.74 0.01 32.15 0"
          fill="url(#hd-grad-c)"
        />
      </svg>
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const trackingConfigured = Boolean(
    marketingConfig.ga4 || marketingConfig.gtm || marketingConfig.meta || marketingConfig.tiktok,
  );
  const [consent, setConsentState] = useState<string | null>("unloaded");
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    // Focus outlines are for keyboard users only: no square around things that were clicked or tapped.
    const root = document.documentElement;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab" || event.key.startsWith("Arrow")) root.dataset["kb"] = "";
    };
    const onPointer = () => delete root.dataset["kb"];
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer, true);
    };
  }, []);
  useEffect(() => {
    const value = getConsent();
    setConsentState(value);
    if (hasConsent()) activateTracking();
  }, []);
  useEffect(() => {
    setMenuOpen(false);
    dialogRef.current?.close();
    trackPageView(pathname);
  }, [pathname]);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);
  function choose(value: string) {
    const previous = getConsent();
    setConsent(value);
    setConsentState(value);
    if (value === "accepted") {
      activateTracking();
      trackPageView(pathname);
    } else if (previous === "accepted") window.location.reload();
  }
  const footerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (typeof IntersectionObserver === "undefined") {
      footer.classList.add("ft-in", "ft-play");
      return;
    }
    // The logo's light replays every time the footer scrolls back into view.
    const replay = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15)
          footer.classList.add("ft-play");
        else if (!entry.isIntersecting) footer.classList.remove("ft-play");
      },
      { threshold: [0, 0.15] },
    );
    replay.observe(footer);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          footer.classList.add("ft-in");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(footer);
    return () => {
      observer.disconnect();
      replay.disconnect();
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        {localize({ ar: "تخطّي إلى المحتوى", en: "Skip to content" })}
      </a>
      <MotionEffects />
      <header className="site-header">
        <HeaderDeco />
        <div className="container-studio nav-inner">
          <Logo />
          <nav className="desktop-nav" aria-label={labels.navigation}>
            {nav.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
              >
                {localize(item.label)}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            {flags.englishEnabled && (
              <button
                type="button"
                className="language-toggle"
                data-lang={lang}
                aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              >
                <i aria-hidden="true" />
                <span>عربي</span>
                <span>EN</span>
              </button>
            )}
            <a
              className="button button-primary button-icon header-contact"
              href={whatsappUrl()}
              aria-label={labels.whatsapp}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick("header")}
            >
              <WhatsAppIcon />
            </a>
            <button
              type="button"
              className="menu-button"
              aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>
        <dialog
          ref={dialogRef}
          className="mobile-dialog"
          onCancel={() => setMenuOpen(false)}
          onClick={(event) => {
            if (event.target === dialogRef.current) setMenuOpen(false);
          }}
        >
          <button
            type="button"
            className="dialog-close"
            aria-label={labels.closeMenu}
            onClick={() => setMenuOpen(false)}
          >
            <span>{labels.closeMenu}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <nav aria-label={labels.navigation}>
            {nav.map((item, index) => (
              <Link
                key={item.id}
                to={item.to}
                data-no-transition="true"
                onClick={(event) => {
                  event.preventDefault();
                  setMenuOpen(false);
                  window.setTimeout(() => navigate({ to: item.to }), 50);
                }}
              >
                <span>{formatNumber(index + 1)}</span>
                {localize(item.label)}
              </Link>
            ))}
          </nav>
          {flags.englishEnabled && (
            <button
              type="button"
              className="language-toggle"
              data-lang={lang}
              aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            >
              <i aria-hidden="true" />
              <span>عربي</span>
              <span>EN</span>
            </button>
          )}
        </dialog>
      </header>
      <main id="main-content" key={lang} tabIndex={-1}>
        {children}
      </main>
      <footer className="footer" ref={footerRef}>
        <svg
          className="ft-wave ft-wave-a"
          viewBox="0 0 600 360"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="ft-grad-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6aa8ff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#1b3fb8" stopOpacity="0.1" />
            </linearGradient>
            {/* also used by the faded C mark (.ft-cmark) */}
            <linearGradient id="ft-grad-c" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="1" stopColor="#8cc4ee" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path d="M600 0v250C520 330 420 260 340 190S150 60 60 0Z" fill="url(#ft-grad-a)" />
          <path
            d="M600 0v140C540 190 450 150 380 90 350 64 330 30 310 0Z"
            fill="#ffffff"
            opacity="0.07"
          />
        </svg>
        <svg
          className="ft-wave ft-wave-b"
          viewBox="0 0 600 360"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="ft-grad-b" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#2f6cff" stopOpacity="0.6" />
              <stop offset="1" stopColor="#0b1d6b" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path d="M0 360V170C80 90 190 150 280 230S470 330 600 360Z" fill="url(#ft-grad-b)" />
          <path
            d="M0 360V250C70 210 150 250 230 310 250 326 270 344 290 360Z"
            fill="#ffffff"
            opacity="0.06"
          />
        </svg>
        <FarcLogo variant="mark" className="ft-cmark" aria-hidden="true" />
        <div className="container-studio ft-wrap">
          <div className="ft-top">
            <div className="ft-reveal" style={{ "--i": 0 } as CSSProperties}>
              <Logo />
            </div>
            <nav
              className="footer-nav ft-reveal"
              style={{ "--i": 1 } as CSSProperties}
              aria-label={labels.footerNav}
            >
              {nav.map((item) => (
                <Link key={item.id} to={item.to}>
                  {localize(item.label)}
                </Link>
              ))}
            </nav>
          </div>
          <hr className="ft-line" />
          <address className="ft-contact ft-reveal" style={{ "--i": 2 } as CSSProperties}>
            <ContactLines address={localize(contact.address)} source="footer" />
          </address>
          <hr className="ft-line" />
          <div className="ft-bottom">
            <div className="ft-legal ft-reveal" style={{ "--i": 3 } as CSSProperties}>
              <Link to="/privacy" className="ft-privacy">
                <ShieldIcon />
                {labels.privacy}
              </Link>
              {trackingConfigured && (
                <button type="button" onClick={() => setConsentState(null)}>
                  {labels.cookie}
                </button>
              )}
            </div>
            <p className="ft-copy ft-reveal" style={{ "--i": 4 } as CSSProperties}>
              <span dir="ltr">© {new Date().getFullYear()} FARC</span>
            </p>
          </div>
        </div>
      </footer>
      {trackingConfigured && consent === null && (
        <aside className="cookie-notice" aria-labelledby="cookie-title">
          <h2 id="cookie-title">{labels.cookieTitle}</h2>
          <p>
            {labels.cookieText} <Link to="/privacy">{labels.privacy}</Link>
          </p>
          <div className="cookie-actions">
            <button type="button" onClick={() => choose("declined")}>
              {labels.decline}
            </button>
            <button type="button" onClick={() => choose("accepted")}>
              {labels.accept}
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
