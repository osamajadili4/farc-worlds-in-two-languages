import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  DraftingCompass,
  Armchair,
  Trees,
  MessageCircle,
  Mail,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { ContactCTA } from "./shell";
import {
  images,
  services,
  projects,
  categories,
  categoryName,
  companyIntro,
  contact,
  whatsappUrl,
  type Copy,
} from "@/lib/farc/content";
import { trackEvent, trackWhatsAppClick, trackEmailClick } from "@/lib/farc/tracking";
export function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      {children}
    </div>
  );
}
function TextLink({
  to,
  children,
}: {
  to: "/about" | "/services" | "/projects" | "/contact";
  children: React.ReactNode;
}) {
  return (
    <Button variant="text" asChild>
      <Link to={to}>
        {children}
        <ArrowUpRight className="arrow-forward" />
      </Link>
    </Button>
  );
}
export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const { t, lang } = useLanguage();
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="project-card"
    >
      <div className="project-image">
        <img
          src={project.image}
          alt={
            t(project.title) +
            " — " +
            t({ en: "illustrative design concept", ar: "تصور تصميمي توضيحي" })
          }
          loading="lazy"
          width="720"
          height="540"
        />
      </div>
      <div className="project-card-top">
        <h3>{t(project.title)}</h3>
        <ArrowUpRight size={17} className="arrow-forward" />
      </div>
      <div className="project-meta">
        <span>{categoryName(project.category, lang)}</span>
        <span>{t({ en: "Illustrative concept", ar: "تصور توضيحي" })}</span>
      </div>
    </Link>
  );
}
const conceptNotice: Copy = {
  en: "Illustrative design concepts · Generated imagery, not completed FARC projects.",
  ar: "تصورات تصميمية توضيحية · صور مولّدة وليست مشاريع منفذة بواسطة فارك.",
};
export function HomePage() {
  const { t } = useLanguage();
  const icons = [DraftingCompass, Armchair, Trees];
  return (
    <>
      <section className="hero">
        <img
          src={images.villa}
          alt={t({
            en: "Illustrative contemporary limestone villa with a reflecting pool and palm trees",
            ar: "تصور لفيلا معاصرة من الحجر الجيري مع بركة عاكسة وأشجار نخيل",
          })}
          fetchPriority="high"
          width="1672"
          height="940"
        />
        <div className="container-studio hero-inner animate-in">
          <div className="eyebrow">
            {t({ en: "Architecture. Engineering. Possibility.", ar: "عمارة. هندسة. إمكانات." })}
          </div>
          <h1>
            {t({ en: "FARC", ar: "فارك" })}
            <br />
            {t({ en: "Spaces with vision.", ar: "مساحات برؤية." })}
            <br />
            <em>{t({ en: "Built with purpose.", ar: "تُبنى بهدف." })}</em>
          </h1>
          <p className="hero-copy">
            {t({
              en: "We bring your vision to life through thoughtful design and considered engineering.",
              ar: "نحقق رؤيتك من خلال تصميم مدروس وهندسة متقنة.",
            })}
          </p>
          <Button variant="light" asChild>
            <Link to="/projects">
              {t({ en: "Explore our projects", ar: "استكشف المشاريع" })}
              <ArrowUpRight className="arrow-forward" />
            </Link>
          </Button>
        </div>
        <div className="container-studio hero-bottom">
          <span className="flex items-center gap-3">
            {t({ en: "Discover FARC", ar: "اكتشف فارك" })}
            <ArrowDown size={13} />
          </span>
          <span className="hero-caption">
            {t({ en: "Illustrative architectural concept", ar: "تصور معماري توضيحي" })}
          </span>
          <span className="hero-counter">
            01
            <span />
            03
          </span>
        </div>
      </section>
      <section className="section">
        <div className="container-studio intro-layout">
          <div>
            <SectionLabel number="01">{t({ en: "The studio", ar: "المكتب" })}</SectionLabel>
            <h2 className="intro-title">
              {t({
                en: "Considered design.\nMeaningful spaces.",
                ar: "تصميم مدروس. مساحات ذات معنى.",
              })}
            </h2>
          </div>
          <div className="intro-description">
            <p className="body-copy">
              {t(companyIntro)}{" "}
              {t({
                en: "We approach every project with a clear vision: to respond to your requirements with quality, efficiency and thoughtful design.",
                ar: "نتعامل مع كل مشروع برؤية واضحة: تلبية متطلباتك بجودة وكفاءة وتصميم مدروس.",
              })}
            </p>
            <TextLink to="/about">{t({ en: "More about FARC", ar: "المزيد عن فارك" })}</TextLink>
          </div>
        </div>
      </section>
      <section className="section services-band">
        <div className="container-studio">
          <div className="section-heading">
            <div>
              <SectionLabel number="02">{t({ en: "Our expertise", ar: "خبراتنا" })}</SectionLabel>
              <h2>{t({ en: "From vision to reality.", ar: "من الرؤية إلى الواقع." })}</h2>
            </div>
            <TextLink to="/services">{t({ en: "All services", ar: "جميع الخدمات" })}</TextLink>
          </div>
          <div className="service-preview-grid">
            {services.slice(0, 3).map((s, i) => {
              const Icon = icons[i] ?? DraftingCompass;
              return (
                <article className="service-preview" key={s.id}>
                  <Icon className="service-icon" size={32} strokeWidth={1} />
                  <h3>{t(s.title)}</h3>
                  <p>{t(s.description)}</p>
                  <TextLink to="/services">
                    {t({ en: "Explore service", ar: "استكشف الخدمة" })}
                  </TextLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-studio">
          <div className="section-heading">
            <div>
              <SectionLabel number="03">
                {t({ en: "Design perspectives", ar: "رؤى تصميمية" })}
              </SectionLabel>
              <h2>{t({ en: "A glimpse of what’s possible.", ar: "لمحة عما هو ممكن." })}</h2>
            </div>
            <TextLink to="/projects">
              {t({ en: "View all projects", ar: "جميع المشاريع" })}
            </TextLink>
          </div>
          <div className="project-grid">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="project-note">{t(conceptNotice)}</p>
        </div>
      </section>
      <section className="section approach-band">
        <div className="container-studio approach-grid">
          <img
            src={images.interior}
            alt={t({
              en: "Illustrative interior with natural materials and courtyard views",
              ar: "تصور داخلي بمواد طبيعية وإطلالة على الفناء",
            })}
            loading="lazy"
            width="720"
            height="540"
          />
          <div className="approach-content">
            <SectionLabel number="04">{t({ en: "Our approach", ar: "نهجنا" })}</SectionLabel>
            <h2>
              {t({
                en: "Thoughtful at every scale.\nPrecise in every detail.",
                ar: "مدروس في كل مقياس. دقيق في كل تفصيل.",
              })}
            </h2>
            <p className="body-copy">
              {t({
                en: "Good architecture begins with listening. We connect your aspirations with a scientific approach and modern technology, creating a considered path from idea to execution.",
                ar: "تبدأ العمارة الجيدة بالإصغاء. نربط تطلعاتك بنهج علمي وتقنيات حديثة، لنرسم مساراً مدروساً من الفكرة إلى التنفيذ.",
              })}
            </p>
            <div className="approach-steps">
              {[
                { en: "Understand", ar: "نفهم" },
                { en: "Design", ar: "نصمم" },
                { en: "Coordinate", ar: "ننسق" },
              ].map((s, i) => (
                <span key={s.en}>
                  <small>0{i + 1}</small>
                  {t(s)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-studio partner-row">
          <div>
            <SectionLabel number="05">{t({ en: "Our connections", ar: "شركاؤنا" })}</SectionLabel>
            <p className="project-note">
              {t({
                en: "Partners listed on FARC’s official website.",
                ar: "شركاء مُدرجون على موقع فارك الرسمي.",
              })}
            </p>
          </div>
          <div className="partner-names">
            <a href="https://mdesigns.sa/" target="_blank" rel="noreferrer">
              M Designs
            </a>
            <a href="https://jinanfadak.sa/" target="_blank" rel="noreferrer">
              {t({ en: "Jinan Fadak", ar: "جنان فدك" })}
            </a>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
function PageTop({ label, title, description }: { label: Copy; title: Copy; description?: Copy }) {
  const { t } = useLanguage();
  return (
    <div className="container-studio page-top animate-in">
      <div className="section-label">{t(label)}</div>
      <h1>{t(title)}</h1>
      {description && <p className="body-copy">{t(description)}</p>}
    </div>
  );
}
export function AboutPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageTop
        label={{ en: "About FARC", ar: "عن فارك" }}
        title={{ en: "A clear vision. A considered approach.", ar: "رؤية واضحة. نهج مدروس." }}
        description={companyIntro}
      />
      <div className="container-studio">
        <img
          className="wide-image"
          src={images.villa}
          alt={t({
            en: "Illustrative stone villa reflecting FARC’s architectural design focus",
            ar: "تصور لفيلا حجرية يعكس الاهتمام بالتصميم المعماري",
          })}
          width="1672"
          height="940"
        />
        <p className="project-note">{t(conceptNotice)}</p>
      </div>
      <section className="section">
        <div className="container-studio">
          <SectionLabel number="01">{t({ en: "What guides us", ar: "ما يرشدنا" })}</SectionLabel>
          <div className="values-grid">
            {[
              {
                title: { en: "Our vision", ar: "رؤيتنا" },
                copy: {
                  en: "Responding to customer requirements with high quality and efficiency.",
                  ar: "التعامل مع متطلبات العملاء بجودة وكفاءة عالية.",
                },
              },
              {
                title: { en: "Our goal", ar: "هدفنا" },
                copy: {
                  en: "Providing engineering services with a scientific vision and modern technology to contribute to the advancement of the profession at all levels.",
                  ar: "تقديم خدمات هندسية برؤية علمية وتقنية حديثة للمساهمة في الارتقاء بالمهنة على جميع المستويات.",
                },
              },
              {
                title: { en: "Our approach", ar: "نهجنا" },
                copy: {
                  en: "An integrated focus on design, engineering supervision, consultancy and project management — connecting a project’s vision with its technical needs.",
                  ar: "تركيز متكامل على التصميم والإشراف والاستشارات الهندسية وإدارة المشاريع، لربط رؤية المشروع باحتياجاته الفنية.",
                },
              },
            ].map((v) => (
              <article key={v.title.en} className="value-item">
                <h3>{t(v.title)}</h3>
                <p className="body-copy">{t(v.copy)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
export function ServicesPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageTop
        label={{ en: "Our services", ar: "خدماتنا" }}
        title={{ en: "Expertise that brings your vision together.", ar: "خبرات تُكمل رؤيتك." }}
        description={{
          en: "A considered range of design and engineering services, built around the needs of your project.",
          ar: "مجموعة مدروسة من خدمات التصميم والهندسة، تتمحور حول احتياجات مشروعك.",
        }}
      />
      <div className="container-studio">
        {services.map((s, i) => (
          <article className="service-detail" key={s.id}>
            <img
              src={s.image}
              alt={t(s.title) + " — " + t({ en: "illustrative image", ar: "صورة توضيحية" })}
              loading={i === 0 ? "eager" : "lazy"}
              width="720"
              height="540"
            />
            <div>
              <SectionLabel number={`0${i + 1}`}>
                {t({ en: "Design & engineering", ar: "التصميم والهندسة" })}
              </SectionLabel>
              <h2>{t(s.title)}</h2>
              <p className="body-copy">{t(s.description)}</p>
              <p className="body-copy mt-4">{t(s.detail)}</p>
              <TextLink to="/contact">
                {t({ en: "Discuss your project", ar: "ناقش مشروعك" })}
              </TextLink>
            </div>
          </article>
        ))}
        <p className="project-note pb-12">{t(conceptNotice)}</p>
      </div>
      <ContactCTA />
    </>
  );
}
export function ProjectsPage() {
  const { t, lang } = useLanguage();
  const [category, setCategory] = useState("all");
  const filtered = projects.filter((p) => category === "all" || p.category === category);
  return (
    <>
      <PageTop
        label={{ en: "Projects & perspectives", ar: "مشاريع ورؤى" }}
        title={{ en: "Spaces, thoughtfully imagined.", ar: "مساحات نتخيلها بعناية." }}
        description={{
          en: "Explore illustrative design concepts across architecture, interiors and landscape. Our verified project portfolio will be added here.",
          ar: "استكشف تصورات تصميمية توضيحية في العمارة والتصميم الداخلي وتنسيق الحدائق. ستُضاف أعمالنا المعتمدة هنا.",
        }}
      />
      <section className="container-studio pb-20">
        <div className="filters" aria-label="Project categories">
          {categories.map((c) => (
            <Button
              key={c.id}
              variant="ghost"
              className={`filter-button ${category === c.id ? "selected" : ""}`}
              aria-pressed={category === c.id}
              onClick={() => {
                if (category === c.id) return;
                setCategory(c.id);
                trackEvent("ViewContent", {
                  content_name: c.en,
                  content_category: c.id,
                  content_type: "project_category",
                });
              }}
            >
              {c[lang]}
            </Button>
          ))}
        </div>
        {filtered.length > 0 ? (
          <div className="project-grid">
            {filtered.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>
              {t({
                en: "Verified projects in this category are coming soon.",
                ar: "ستُضاف المشاريع المعتمدة في هذا التصنيف قريباً.",
              })}
            </p>
            <TextLink to="/contact">
              {t({ en: "Discuss a project in this category", ar: "ناقش مشروعاً في هذا التصنيف" })}
            </TextLink>
          </div>
        )}
        <p className="project-note">{t(conceptNotice)}</p>
      </section>
      <ContactCTA />
    </>
  );
}
export function ProjectPage({ slug }: { slug: string }) {
  const { t, lang } = useLanguage();
  const p = projects.find((p) => p.slug === slug);
  const trackedProject = useRef<string | null>(null);
  // The ref survives StrictMode's repeated effects, but resets after a real unmount.
  useEffect(() => {
    if (!p || trackedProject.current === p.slug) return;
    trackedProject.current = p.slug;
    trackEvent("ViewContent", {
      content_name: p.title.en,
      content_category: p.category,
      content_type: "project",
      content_ids: [p.slug],
    });
  }, [p]);
  if (!p)
    return (
      <PageTop
        label={{ en: "Portfolio", ar: "المشاريع" }}
        title={{ en: "Project unavailable", ar: "المشروع غير متاح" }}
      />
    );
  return (
    <>
      <div className="container-studio page-top">
        <Link to="/projects" className="back-link">
          <ArrowLeft size={15} />
          {t({ en: "Back to projects", ar: "العودة إلى المشاريع" })}
        </Link>
        <div className="section-label">
          {categoryName(p.category, lang)} · {t({ en: "Illustrative concept", ar: "تصور توضيحي" })}
        </div>
        <h1>{t(p.title)}</h1>
      </div>
      <div className="container-studio">
        <img
          className="wide-image"
          src={p.image}
          alt={t(p.title) + " — illustrative concept"}
          width="1448"
          height="1086"
        />
        <p className="project-note">{t(conceptNotice)}</p>
      </div>
      <section className="section">
        <div className="container-studio detail-info">
          <dl>
            <dt>{t({ en: "Category", ar: "التصنيف" })}</dt>
            <dd>{categoryName(p.category, lang)}</dd>
            <dt>{t({ en: "Status", ar: "الحالة" })}</dt>
            <dd>
              {t({
                en: "Illustrative concept — not a FARC commission",
                ar: "تصور توضيحي — ليس مشروعاً لفارك",
              })}
            </dd>
          </dl>
          <div>
            <h2>{t({ en: "The design perspective", ar: "الرؤية التصميمية" })}</h2>
            <p className="body-copy mt-6">{t(p.description)}</p>
            <div className="disclosure">
              {t({
                en: "This concept uses generated imagery to illustrate a design direction. It does not represent a completed or commissioned FARC project. No client or location is attributed.",
                ar: "يستخدم هذا التصور صوراً مولّدة لتوضيح اتجاه تصميمي، ولا يمثل مشروعاً منفذاً أو مكلّفاً به لفارك، ولا يُنسب إلى عميل أو موقع.",
              })}
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
export function ContactPage() {
  const { t, lang } = useLanguage();
  return (
    <>
      <PageTop
        label={{ en: "Contact FARC", ar: "تواصل مع فارك" }}
        title={{
          en: "Every great space starts with a conversation.",
          ar: "كل مساحة مميزة تبدأ بحوار.",
        }}
        description={{
          en: "Tell us what you have in mind. Let’s explore the possibilities together.",
          ar: "أخبرنا بما تفكر فيه. لنستكشف الإمكانات معاً.",
        }}
      />
      <section className="container-studio contact-grid pb-20">
        <div>
          <div className="contact-options">
            <div className="contact-option">
              <MessageCircle size={24} strokeWidth={1} />
              <div>
                <h2>WhatsApp</h2>
                <p>
                  {t({
                    en: "Start a direct conversation with the FARC team.",
                    ar: "ابدأ محادثة مباشرة مع فريق فارك.",
                  })}
                </p>
                <p dir="ltr">+966 13 808 2521</p>
                <Button variant="text" asChild>
                  <a
                    href={whatsappUrl(
                      lang === "ar" ? "مرحباً فارك، أرغب في مناقشة مشروع." : undefined,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick("contact_section")}
                  >
                    {t({ en: "Chat on WhatsApp", ar: "تحدث عبر واتساب" })}
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
            <div className="contact-option">
              <Mail size={24} strokeWidth={1} />
              <div>
                <h2>{t({ en: "Email", ar: "البريد الإلكتروني" })}</h2>
                {contact.email ? (
                  <Button variant="text" asChild>
                    <a href={`mailto:${contact.email}`} onClick={() => trackEmailClick("contact_section")}>
                      {contact.email}
                      <ArrowUpRight />
                    </a>
                  </Button>
                ) : (
                  <p>
                    {t({
                      en: "Official email address awaiting confirmation. Please contact us on WhatsApp in the meantime.",
                      ar: "عنوان البريد الإلكتروني الرسمي بانتظار التأكيد. يرجى التواصل عبر واتساب في الوقت الحالي.",
                    })}
                  </p>
                )}
              </div>
            </div>
            <div className="contact-option">
              <Instagram size={24} strokeWidth={1} />
              <div>
                <h2>Instagram</h2>
                <p>@farc_sa</p>
                <Button variant="text" asChild>
                  <a href={contact.instagram} target="_blank" rel="noreferrer">
                    {t({ en: "Follow FARC", ar: "تابع فارك" })}
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="disclosure">
            {t({
              en: "Office address and visiting hours are awaiting confirmation. Contact links are sourced from FARC’s official website.",
              ar: "عنوان المكتب وساعات الزيارة بانتظار التأكيد. روابط التواصل مأخوذة من موقع فارك الرسمي.",
            })}
          </div>
        </div>
        <img
          className="contact-photo"
          src={images.garden}
          alt={t({
            en: "Illustrative architectural courtyard and garden",
            ar: "تصور توضيحي لفناء معماري وحديقة",
          })}
          width="720"
          height="540"
        />
      </section>
    </>
  );
}
export function PrivacyPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageTop
        label={{ en: "Privacy", ar: "الخصوصية" }}
        title={{ en: "Your privacy matters.", ar: "خصوصيتك تهمنا." }}
      />
      <section className="container-studio privacy-copy pb-20">
        {[
          {
            title: { en: "Browsing this website", ar: "تصفح هذا الموقع" },
            copy: {
              en: "This presentation website does not have account registration or an enquiry database. Essential browser storage remembers your language and cookie preferences. Architectural concept images are delivered by our image hosting service.",
              ar: "لا يتضمن هذا الموقع التسجيل أو قاعدة بيانات للاستفسارات. يتذكر التخزين الضروري في المتصفح لغتك وتفضيلات ملفات الارتباط. تُعرض الصور عبر خدمة استضافة الصور.",
            },
          },
          {
            title: { en: "Optional analytics", ar: "التحليلات الاختيارية" },
            copy: {
              en: "Optional analytics and advertising tracking remain disabled unless you consent. If configured, Google analytics and tag management, Meta or TikTok tools may receive page views and contact or project interactions. No tracking IDs are currently configured. Declining leaves these tools off. To withdraw consent after accepting, open Cookie preferences in the footer, decline, and reload the page to stop already-loaded third-party tools.",
              ar: "تبقى التحليلات وتتبع الإعلانات الاختيارية معطلة ما لم توافق. عند إعدادها قد تتلقى أدوات جوجل وميتا وتيك توك بيانات الزيارات والتفاعل مع التواصل والمشاريع. لا توجد حالياً معرّفات تتبع مُعدّة. لسحب الموافقة افتح تفضيلات ملفات الارتباط في أسفل الصفحة، وارفض، ثم أعد تحميل الصفحة لإيقاف الأدوات التي سبق تحميلها.",
            },
          },
          {
            title: { en: "Contact and external services", ar: "التواصل والخدمات الخارجية" },
            copy: {
              en: "WhatsApp and Instagram links open external services with their own privacy policies. Information you send there is handled through those services. Please use FARC’s official WhatsApp to discuss privacy questions. This privacy notice should be reviewed by the company before publication with configured marketing tools.",
              ar: "تفتح روابط واتساب وإنستغرام خدمات خارجية لها سياسات خصوصية خاصة بها. تُعالج المعلومات التي ترسلها عبر تلك الخدمات. يرجى استخدام واتساب الرسمي لفارك للاستفسارات المتعلقة بالخصوصية. ينبغي أن تراجع الشركة هذا الإشعار قبل النشر عند إعداد أدوات التسويق.",
            },
          },
        ].map((s) => (
          <div key={s.title.en}>
            <h2>{t(s.title)}</h2>
            <p>{t(s.copy)}</p>
          </div>
        ))}
      </section>
    </>
  );
}
