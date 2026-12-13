import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { FarcLogo } from "./farc-logo";
import { activateTracking, getConsent, hasConsent, setConsent, trackEmailClick, trackPageView, trackWhatsAppClick } from "@/lib/farc/tracking";
import { contact, draftLabel, flags, nav, whatsappUrl } from "@/lib/farc/site-content";
import { MotionEffects } from "./motion-effects";

const localize = (value: { ar: string; en: string }) => flags.englishEnabled ? value.en : value.ar;

export function Logo() {
  return <Link to="/" className="brand-logo" aria-label="FARC" dir="ltr"><FarcLogo variant="full" aria-hidden="true" /></Link>;
}

export function ContactCTA() {
  return <section className="cta-band"><div className="container-studio"><h2>{localize({ ar: "لنتحدث عن مشروعكم", en: "Let's talk about your project" })}</h2><a className="button button-primary" href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppClick("home_final")}>{localize({ ar: "تواصل عبر واتساب", en: "Contact us on WhatsApp" })}</a></div></section>;
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const [consent, setConsentState] = useState<string | null>("unloaded");
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => { const value = getConsent(); setConsentState(value); if (hasConsent()) activateTracking(); }, []);
  useEffect(() => { setMenuOpen(false); dialogRef.current?.close(); trackPageView(pathname); }, [pathname]);
  useEffect(() => { const dialog = dialogRef.current; if (!dialog) return; if (menuOpen && !dialog.open) dialog.showModal(); if (!menuOpen && dialog.open) dialog.close(); }, [menuOpen]);
  function choose(value: string) { const previous = getConsent(); setConsent(value); setConsentState(value); if (value === "accepted") { activateTracking(); trackPageView(pathname); } else if (previous === "accepted") window.location.reload(); }
  return <>
    <MotionEffects />
    <header className="site-header"><div className="container-studio nav-inner"><Logo /><nav className="desktop-nav" aria-label={localize({ ar: "التنقل الرئيسي", en: "Main navigation" })}>{nav.map((item) => <Link key={item.id} to={item.to}>{localize(item.label)}</Link>)}</nav><a className="button button-primary header-contact" href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppClick("header")}>{localize({ ar: "واتساب", en: "WhatsApp" })}</a><button type="button" className="menu-button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>☰</button></div>
      <dialog ref={dialogRef} className="mobile-dialog" onCancel={() => setMenuOpen(false)} onClick={(event) => { if (event.target === dialogRef.current) setMenuOpen(false); }}><button type="button" className="dialog-close" aria-label="إغلاق القائمة" onClick={() => setMenuOpen(false)}>×</button><nav aria-label="التنقل الرئيسي">{nav.map((item, index) => <Link key={item.id} to={item.to} onClick={() => setMenuOpen(false)}><span>{new Intl.NumberFormat("ar").format(index + 1)}</span>{localize(item.label)}</Link>)}</nav></dialog>
    </header>
    {flags.draftMode && <div className="draft-ribbon" aria-label={localize(draftLabel)}>{localize(draftLabel)}</div>}
    <main>{children}</main>
    <footer className="footer"><div className="container-studio footer-wrap"><div className="footer-main"><Logo /><nav className="footer-nav" aria-label="روابط الموقع">{nav.map((item) => <Link key={item.id} to={item.to}>{localize(item.label)}</Link>)}</nav><address>{localize(contact.address)}<a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a><a href={whatsappUrl()} onClick={() => trackWhatsAppClick("footer")}>واتساب</a><a href={`mailto:${contact.email}`} onClick={() => trackEmailClick("footer")}>{contact.email}</a><a href={contact.instagramUrl} target="_blank" rel="noreferrer">Instagram</a></address></div><div className="footer-bottom"><Link to="/privacy">سياسة الخصوصية</Link><button type="button" onClick={() => setConsentState(null)}>تفضيلات ملفات الارتباط</button><span>© {new Date().getFullYear()} FARC</span></div></div></footer>
    {consent === null && <aside className="cookie-notice" aria-label="تفضيلات ملفات الارتباط"><p>تُستخدم ملفات الارتباط التحليلية الاختيارية بعد موافقتك.</p><div className="cookie-actions"><button type="button" onClick={() => choose("declined")}>رفض</button><button type="button" onClick={() => choose("accepted")}>قبول</button></div></aside>}
  </>;
}
