import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Globe2, Menu, X, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { activateTracking, hasConsent, track, trackPageView, trackWhatsAppClick } from "@/lib/farc/tracking";
import { contact, whatsappUrl } from "@/lib/farc/content";
const navigation = [
  { to: "/", en: "Home", ar: "الرئيسية" },
  { to: "/about", en: "About us", ar: "من نحن" },
  { to: "/services", en: "Our services", ar: "خدماتنا" },
  { to: "/projects", en: "Projects", ar: "المشاريع" },
  { to: "/contact", en: "Contact", ar: "تواصل معنا" },
] as const;
export function Logo() {
  const { t } = useLanguage();
  return (
    <Link to="/" className="wordmark" aria-label="FARC home">
      FARC<span>{t({ en: "Architecture & Engineering", ar: "العمارة والهندسة" })}</span>
    </Link>
  );
}
export function ContactCTA() {
  const { t } = useLanguage();
  return (
    <section className="cta-band">
      <div className="container-studio cta-inner">
        <div>
          <div className="section-label">
            {t({ en: "Your vision. Our expertise.", ar: "رؤيتك. خبرتنا." })}
          </div>
          <h2>
            {t({ en: "Let’s create something exceptional.", ar: "لنصنع معاً شيئاً استثنائياً." })}
          </h2>
        </div>
        <Button variant="studio" asChild>
          <Link to="/contact" onClick={() => track("contact_cta_click")}>
            {t({ en: "Start a conversation", ar: "ابدأ الحوار" })}
            <ArrowUpRight className="arrow-forward" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [consent, setConsent] = useState<string | null>("unloaded");
  useEffect(() => {
    const saved = localStorage.getItem("farc-consent");
    setConsent(saved);
    // Returning visitor who accepted earlier: start tracking on load.
    if (hasConsent()) activateTracking();
  }, []);
  useEffect(() => {
    setOpen(false);
    trackPageView(pathname);
  }, [pathname]);
  function choose(value: string) {
    const previous = localStorage.getItem("farc-consent");
    localStorage.setItem("farc-consent", value);
    setConsent(value);
    if (value === "accepted") {
      activateTracking();
      trackPageView(pathname);
    } else if (previous === "accepted") {
      window.location.reload();
    }
  }
  return (
    <>
      <header className="site-header">
        <div className="container-studio nav-inner">
          <Logo />
          <nav
            aria-label={t({ en: "Main navigation", ar: "القائمة الرئيسية" })}
            className="desktop-nav"
          >
            {navigation.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-link ${pathname === n.to ? "active" : ""}`}
              >
                {n[lang]}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Button
              variant="ghost"
              className="lang-button"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
            >
              <Globe2 size={14} />
              {lang === "en" ? "العربية" : "English"}
            </Button>
            <Button variant="studio" asChild>
              <Link
                to="/contact"
                onClick={() => track("contact_cta_click", { placement: "header" })}
              >
                {t({ en: "Let’s talk", ar: "لنتحدث" })}
                <ArrowUpRight className="arrow-forward" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="menu-button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {n[lang]}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="container-studio">
          <div className="footer-main">
            <div className="footer-brand">
              <Logo />
              <p>
                {t({
                  en: "Thoughtful architecture. Considered engineering. Built around your vision.",
                  ar: "عمارة مدروسة وهندسة متقنة، تنطلق من رؤيتك.",
                })}
              </p>
            </div>
            <div>
              <h3>{t({ en: "Explore", ar: "استكشف" })}</h3>
              <div className="footer-links">
                {navigation.slice(1).map((n) => (
                  <Link key={n.to} to={n.to}>
                    {n[lang]}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3>{t({ en: "Connect", ar: "تواصل" })}</h3>
              <div className="footer-links">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("footer")}
                >
                  WhatsApp ↗
                </a>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2"
                >
                  <Instagram size={12} />
                  Instagram ↗
                </a>
                <Link to="/contact">{t({ en: "Contact information", ar: "معلومات التواصل" })}</Link>
              </div>
            </div>
            <div>
              <h3>{t({ en: "Our perspective", ar: "رؤيتنا" })}</h3>
              <p>
                {t({
                  en: "Architecture that responds to people, place and possibility.",
                  ar: "عمارة تستجيب للإنسان والمكان والإمكانات.",
                })}
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} FARC.{" "}
              {t({ en: "All rights reserved.", ar: "جميع الحقوق محفوظة." })}
            </span>
            <div className="flex gap-6">
              <Link to="/privacy">{t({ en: "Privacy policy", ar: "سياسة الخصوصية" })}</Link>
              <Button
                variant="text"
                className="h-auto border-0 text-[9px]"
                onClick={() => setConsent(null)}
              >
                {t({ en: "Cookie preferences", ar: "تفضيلات ملفات الارتباط" })}
              </Button>
            </div>
            <span>{t({ en: "Architecture with purpose.", ar: "عمارة ذات هدف." })}</span>
          </div>
        </div>
      </footer>
      {consent === null && (
        <aside className="cookie-notice" aria-label="Cookie preferences">
          <p>
            {t({
              en: "We use optional analytics cookies to understand visits. They stay off unless you accept. You can change your choice anytime.",
              ar: "نستخدم ملفات ارتباط تحليلية اختيارية لفهم الزيارات. تبقى معطلة حتى توافق ويمكنك تغيير اختيارك في أي وقت.",
            })}{" "}
            <Link to="/privacy" className="underline">
              {t({ en: "Privacy policy", ar: "سياسة الخصوصية" })}
            </Link>
          </p>
          <div className="cookie-actions">
            <Button variant="text" onClick={() => choose("declined")}>
              {t({ en: "Decline", ar: "رفض" })}
            </Button>
            <Button variant="studio" onClick={() => choose("accepted")}>
              {t({ en: "Accept analytics", ar: "قبول التحليلات" })}
            </Button>
          </div>
        </aside>
      )}
    </>
  );
}
