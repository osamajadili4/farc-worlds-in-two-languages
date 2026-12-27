import manifest from "@/assets/projects/images.manifest.json";

/**
 * FARC site content — single source of truth for the site.
 * Arabic text comes verbatim from FARC's "محتوى الموقع" document.
 * English is a translation kept hidden until `englishEnabled` is true.
 * Entries marked `proposed` are UI labels that are not in FARC's document.
 */
export type Localized = { ar: string; en: string };

/** Every image name comes from images.manifest.json, so a typo in a name fails the type check. */
export type ImageName = keyof typeof manifest;
const withPrefix = (prefix: string): ImageName[] =>
  (Object.keys(manifest) as ImageName[]).filter((n) => n.startsWith(prefix)).sort();

/** r0266-01 is a render with an information card drawn into it; the site shows that data as text. */
const excluded: ImageName[] = ["r0266-01", ...withPrefix("interior-")];
/**
 * The interior-* photos are the weakest on the site: their source files are about half the
 * resolution of the r0266 renders (3200-3500 px against 6250 px) and visibly softer, so they are
 * left out everywhere. To bring them back, delete `withPrefix("interior-")` from `excluded`, give
 * `imagePlan.services.interiorDesign` and `imagePlan.covers.interior` their images again, and the
 * interior project below reappears.
 */

export const flags = {
  /** The site opens in Arabic; the language button switches to English. */
  englishEnabled: true,
} as const;

/**
 * Image plan: every image is assigned to ONE place only, so no picture appears twice on the site
 * (a test enforces this). Whatever is not assigned here fills the project galleries below.
 */
export const imagePlan = {
  /** One clear image on the home page hero. */
  hero: "r0266-09" as ImageName,
  homeAbout: "r0266-21" as ImageName,
  /** Home services panels, in the order of `services.items`. */
  homeServices: ["r0266-02", "r0266-06", "r0266-16", "r0266-12", "r0266-28"] as ImageName[],
  /** Home "our work" wheel, in the order the photos turn. */
  homeWorks: [
    "r0266-05",
    "r0266-27",
    "r0266-24",
    "r0266-17",
    "r0266-11",
    "r0266-15",
    "r0266-14",
    "r0266-26",
    "r0266-19",
  ] as ImageName[],
  homeWhy: "r0266-23" as ImageName,
  homeCta: "r0266-13" as ImageName,
  about: {
    hero: "r0587-18" as ImageName,
    intro: "r0567-16" as ImageName,
    why: "r0478-06" as ImageName,
    accreditations: "r0415-01" as ImageName,
    cta: "r0477-04" as ImageName,
  },
  services: {
    hero: "r0339-06" as ImageName,
    consultancy: ["r0587-07"] as ImageName[],
    engineeringDesign: ["r0412-01"] as ImageName[],
    interiorDesign: ["plan-interior"] as ImageName[],
    supervision: ["r0266-20"] as ImageName[],
    management: ["r0266-10"] as ImageName[],
    works: "r0567-04" as ImageName,
    cta: "r0409-09" as ImageName,
  },
  projectsHero: "r0381-05" as ImageName,
  projectsCta: "r0400-07" as ImageName,
  contactHero: "r0381-02" as ImageName,
  /** Cover of each project card (it is the first image of that project's gallery). */
  covers: { r0266: "r0266-08" as ImageName, interior: null as ImageName | null },
};

const flat = (value: unknown): ImageName[] =>
  typeof value === "string"
    ? [value as ImageName]
    : Array.isArray(value)
      ? value.flatMap(flat)
      : value && typeof value === "object"
        ? Object.values(value).flatMap(flat)
        : [];
/** Every image placed by the plan, in order. */
export const plannedImages: ImageName[] = flat(imagePlan);

/** Preferred order for the remaining project images (neighbours are different views). */
const galleryOrder: ImageName[] = [
  "r0266-11",
  "r0266-15",
  "r0266-18",
  "r0266-24",
  "r0266-27",
  "r0266-12",
  "r0266-16",
  "r0266-19",
  "r0266-25",
  "r0266-28",
  "r0266-13",
  "r0266-22",
  "r0266-34",
];
const unplaced = (prefix: string): ImageName[] => {
  const rest = withPrefix(prefix).filter(
    (n) => !excluded.includes(n) && !plannedImages.includes(n),
  );
  return [
    ...galleryOrder.filter((n) => rest.includes(n)),
    ...rest.filter((n) => !galleryOrder.includes(n)),
  ];
};
/** Gallery images that are not used anywhere else. */
export const projectGalleryImages: ImageName[] = unplaced("r0266-");
export const interiorGalleryImages: ImageName[] = unplaced("interior-");

export const heroImage: ImageName = imagePlan.hero;
export const homeAboutImage: ImageName = imagePlan.homeAbout;
export const homeServiceImages: ImageName[] = imagePlan.homeServices;
export const homeWorkImages: ImageName[] = imagePlan.homeWorks;
export const homeWhyImage: ImageName = imagePlan.homeWhy;
export const homeCtaImage: ImageName = imagePlan.homeCta;
/** Hero image of each inner page. */
export const pageImages: Record<"about" | "services" | "projects" | "contact", ImageName> = {
  about: imagePlan.about.hero,
  services: imagePlan.services.hero,
  projects: imagePlan.projectsHero,
  contact: imagePlan.contactHero,
};

/** Proposed UI labels (not in FARC's document). */
export const siteLabels = {
  readMore: { ar: "اعرف المزيد", en: "Learn more" },
  gallery: { ar: "معرض الصور", en: "Gallery" },
} as const;

export const privacyTitle: Localized = { ar: "سياسة الخصوصية", en: "Privacy policy" }; // proposed label

/** Privacy policy text (proposed wording; it must be reviewed by FARC's legal adviser). */
export const privacy = {
  sections: [
    {
      title: { ar: "نطاق هذه السياسة", en: "Scope" },
      text: {
        ar: "توضح هذه السياسة كيف يتعامل موقع فارك مع المعلومات عند زيارتكم له أو تواصلكم معنا.",
        en: "This policy explains how the FARC website handles information when you visit it or contact us.",
      },
    },
    {
      title: { ar: "المعلومات التي نستلمها", en: "Information we receive" },
      text: {
        ar: "لا يحتوي الموقع على نماذج لجمع البيانات. عند تواصلكم معنا عبر واتساب أو البريد الإلكتروني أو الهاتف، نستلم المعلومات التي ترسلونها بأنفسكم، ونستخدمها للرد على طلبكم فقط.",
        en: "The website has no data-collection forms. When you contact us by WhatsApp, email or phone we receive the information you send, and we use it only to respond to your request.",
      },
    },
    {
      title: { ar: "ملفات تعريف الارتباط وقياس الزيارات", en: "Cookies and analytics" },
      text: {
        ar: "قد نستخدم أدوات لقياس الزيارات وتحسين الموقع. لا تُفعَّل هذه الأدوات إلا بعد موافقتكم، ويمكنكم رفضها أو تغيير اختياركم في أي وقت من خلال خيار تفضيلات ملفات الارتباط أسفل الصفحة.",
        en: "We may use tools to measure visits and improve the site. They are enabled only after you consent, and you can decline or change your choice at any time through the cookie preferences option at the bottom of the page.",
      },
    },
    {
      title: { ar: "خدمات خارجية", en: "Third-party services" },
      text: {
        ar: "يحمّل الموقع خطوطه من خدمة Google Fonts، وتفتح روابط واتساب وإنستغرام خدمات خارجية لها سياساتها الخاصة بالخصوصية.",
        en: "The site loads its fonts from Google Fonts, and the WhatsApp and Instagram links open external services that have their own privacy policies.",
      },
    },
    {
      title: { ar: "التواصل بشأن بياناتكم", en: "Contact about your data" },
      text: {
        ar: "لأي استفسار عن بياناتكم أو لطلب الاطلاع عليها أو تصحيحها أو حذفها، راسلونا على البريد الإلكتروني الرسمي للمكتب.",
        en: "For any question about your data, or to request access, correction or deletion, email the office at its official address.",
      },
    },
  ],
} as const;

export const nav = [
  { id: "home", to: "/", label: { ar: "الرئيسية", en: "Home" } }, // proposed label
  { id: "about", to: "/about", label: { ar: "من نحن", en: "About Us" } },
  { id: "services", to: "/services", label: { ar: "خدماتنا", en: "Our Services" } },
  { id: "projects", to: "/projects", label: { ar: "نماذج أعمالنا", en: "Our Portfolio" } },
  { id: "contact", to: "/contact", label: { ar: "تواصل معنا", en: "Contact Us" } }, // proposed label
] as const;

export const hero = {
  slogan: {
    ar: "حلول هندسية مدروسة، ومساحات تعكس رؤيتكم.",
    en: "Thoughtful Engineering Solutions. Spaces That Reflect Your Vision.",
  },
  /** Placement in the source document is unconfirmed. */
  subline: {
    ar: "للتصميم والاستشارات الهندسية وإدارة المشاريع",
    en: "Engineering Design, Consultancy & Project Management",
  },
  primaryCta: { ar: "تواصل عبر واتساب", en: "Contact us on WhatsApp" }, // proposed
  secondaryCta: { ar: "استكشف خدماتنا", en: "Explore our services" }, // proposed
} as const;

export const about = {
  title: { ar: "من نحن", en: "Who We Are" },
  paragraphs: [
    {
      ar: "فارك مكتب هندسي يقدّم خدمات التصميم والاستشارات الهندسية والإشراف وإدارة المشاريع، من خلال فريق يجمع مهندسين وفنيين من تخصصات متعددة، يعملون على تطوير حلول مبتكرة تستجيب لاحتياجات العملاء وطبيعة مشاريعهم.",
      en: "FARC is a multidisciplinary engineering consultancy providing design, engineering consultancy, supervision, and project management services. Our team brings together engineers and technical specialists from diverse disciplines to develop innovative solutions tailored to each client’s needs and the unique requirements of every project.",
    },
    {
      ar: "نؤمن بأن جودة المشروع تبدأ من فهم غايته؛ لذلك نجمع بين المعرفة الهندسية والتقنيات الحديثة والرؤية الإبداعية لتقديم تصاميم تتوازن فيها الجمالية والكفاءة الوظيفية وقابلية التنفيذ، مع مراعاة البيئة المحيطة واحتياجات المجتمع.",
      en: "We believe that exceptional projects begin with a clear understanding of their purpose. By combining engineering expertise, advanced technologies, and creative vision, we deliver designs that balance aesthetics, functionality, and constructability while respecting the surrounding environment and the needs of the community.",
    },
    {
      ar: "نتعامل مع كل مشروع بوصفه تجربة مستقلة، لها متطلباتها وهويتها، ونسعى إلى ترجمة تطلعات عملائنا إلى حلول واضحة ومدروسة، من الفكرة الأولى إلى متابعة مراحل التنفيذ ضمن نطاق خدماتنا.",
      en: "We approach every project as a unique undertaking with its own identity and requirements. From the initial concept through the relevant stages of construction, we translate our clients’ aspirations into clear, carefully considered solutions within the agreed scope of our services.",
    },
  ],
  vision: {
    title: { ar: "رؤيتنا", en: "Our Vision" },
    text: {
      ar: "أن نكون من المكاتب الهندسية الاستشارية الرائدة محليًّا، وأن نتوسع نحو حضور دولي، من خلال حلول متميزة في التصميم والإشراف وإدارة المشاريع، والتطوير المستمر لخدماتنا بما يواكب تطلعات العملاء وتطور القطاع الهندسي.",
      en: "To become one of the leading engineering consultancies in Saudi Arabia and expand our international presence through excellence in design, engineering supervision, and project management, while continuously evolving our services to meet client aspirations and keep pace with industry advancements.",
    },
  },
  mission: {
    title: { ar: "رسالتنا", en: "Our Mission" },
    text: {
      ar: "تقديم خدمات هندسية متكاملة تقوم على الفهم الدقيق لاحتياجات العملاء، وتوظيف الخبرات والتقنيات الحديثة، والالتزام بالمعايير المهنية؛ بما يسهم في تطوير مشاريع ذات جودة وقيمة مستدامة.",
      en: "To deliver integrated engineering services grounded in a thorough understanding of our clients’ needs, drawing on professional expertise, advanced technologies, and a commitment to industry standards to create high-quality projects with lasting value.",
    },
  },
  goal: {
    title: { ar: "هدفنا", en: "Our Goal" },
    text: {
      ar: "تطوير حلول هندسية تجمع بين الرؤية العلمية والتقنيات الحديثة، وتسهم في الارتقاء بجودة المشاريع والممارسة المهنية، وتحقيق التوازن بين متطلبات التصميم والتنفيذ والتكلفة.",
      en: "To develop engineering solutions that combine scientific principles with advanced technologies, elevate project quality and professional practice, and strike the right balance between design requirements, construction feasibility, and cost efficiency.",
    },
  },
} as const;

export const services = {
  title: { ar: "خدماتنا", en: "Our Services" },
  items: [
    {
      id: "consultancy",
      title: { ar: "الاستشارات الهندسية", en: "Engineering Consultancy" },
      description: {
        ar: "تقديم المشورة الفنية ودراسة متطلبات المشاريع، ومساعدة العملاء على تقييم الخيارات واتخاذ قرارات مدروسة تتناسب مع أهدافهم.",
        en: "We provide expert technical advice, assess project requirements, and help clients evaluate their options and make informed decisions aligned with their objectives.",
      },
      images: imagePlan.services.consultancy,
    },
    {
      id: "engineering-design",
      title: { ar: "التصميم الهندسي", en: "Engineering Design" },
      description: {
        ar: "إعداد التصاميم والمخططات الهندسية بما يراعي احتياجات المشروع، ويحقق التكامل بين الجوانب الجمالية والوظيفية والمتطلبات الفنية.",
        en: "We develop engineering designs and detailed drawings tailored to each project’s requirements, bringing together aesthetics, functionality, and technical precision.",
      },
      images: imagePlan.services.engineeringDesign,
      projectId: "r0266",
    },
    {
      id: "interior-design",
      title: { ar: "التصميم الداخلي", en: "Interior Design" },
      description: {
        ar: "تطوير مساحات داخلية تعبّر عن هوية المستخدم واحتياجاته، من خلال توزيع مدروس للفراغات وتناسق المواد والألوان والإضاءة، بما يحقق الراحة وكفاءة الاستخدام.",
        en: "We create interior spaces that reflect the identity and needs of their occupants. Through thoughtful spatial planning and a harmonious selection of materials, colours, and lighting, we enhance comfort, functionality, and the overall user experience.",
      },
      images: imagePlan.services.interiorDesign,
    },
    {
      id: "supervision",
      title: { ar: "الإشراف الهندسي", en: "Engineering Supervision" },
      description: {
        ar: "متابعة الأعمال في الموقع ومراجعة مدى توافقها مع المخططات والمواصفات المعتمدة، ورصد الملاحظات الفنية ومتابعة معالجتها ضمن نطاق الإشراف المتفق عليه.",
        en: "We monitor on-site construction activities, review compliance with approved drawings and specifications, identify technical issues, and follow up on corrective actions within the agreed scope of supervision.",
      },
      images: imagePlan.services.supervision,
    },
    {
      id: "project-management",
      title: { ar: "إدارة المشاريع الإنشائية", en: "Construction Project Management" },
      description: {
        ar: "تنظيم مراحل المشروع والتنسيق بين أطرافه، ومتابعة التقدم والجداول الزمنية والتكاليف والجودة، بما يدعم سير العمل وتحقيق الأهداف المحددة.",
        en: "We coordinate project phases, facilitate collaboration among stakeholders, and monitor progress, schedules, costs, and quality to support efficient project delivery and achieve defined objectives.",
      },
      images: imagePlan.services.management,
    },
  ],
} as const;

export const portfolio = {
  title: { ar: "نماذج أعمالنا", en: "Selected Projects" },
  intro: [
    {
      ar: "تعرض الصفحات التالية مختارات من أعمال فارك، وتوضح نهجنا في تحويل متطلبات كل مشروع إلى حلول هندسية وتصميمية تستجيب لطبيعته وأهدافه.",
      en: "Explore a curated selection of FARC’s work, showcasing our approach to transforming each project’s requirements into engineering and design solutions tailored to its character and objectives.",
    },
    {
      ar: "نقدّم من خلال هذه النماذج رؤية أقرب إلى أسلوب عملنا؛ بدءًا من فهم احتياجات العميل وتطوير الفكرة، وصولًا إلى معالجة التفاصيل وتنسيق عناصر المشروع، مع توضيح نطاق مساهمتنا والمرحلة التي يعرضها كل نموذج.",
      en: "Our portfolio offers a closer look at how we work, from understanding our clients’ needs and developing initial concepts to refining details and coordinating design elements. Each featured project highlights the scope of our contribution and the stage of development presented.",
    },
  ],
  /** Spec labels requested in FARC's voice notes; wording is proposed. */
  specLabels: {
    type: { ar: "النوع", en: "Type" }, // proposed
    location: { ar: "الموقع", en: "Location" },
    area: { ar: "مساحة البناء", en: "Building area" },
    scope: { ar: "نطاق مساهمتنا", en: "Our contribution" },
    stage: { ar: "المرحلة", en: "Stage" },
    areaUnit: { ar: "م²", en: "m²" },
  },
  /** Only shown when a project sets `status`. */
  statusLabels: {
    built: { ar: "منفّذ", en: "Completed" },
    inProgress: { ar: "قيد التنفيذ", en: "In progress" },
    design: { ar: "مرحلة تصميم", en: "Design stage" },
    visualization: { ar: "تصور ثلاثي الأبعاد", en: "3D visualization" },
  },
} as const;

export type ProjectStatus = "built" | "inProgress" | "design" | "visualization";
export type Project = {
  id: string;
  featured?: boolean;
  image: ImageName;
  gallery: ImageName[];
  title: Localized;
  /** Optional fields: omitted from the UI when null. */
  type: Localized | null;
  status: ProjectStatus | null;
  location: Localized | null;
  buildingAreaM2: number | null;
  scope: Localized | null;
  stage: Localized | null;
};

/** Building area as shown on the site, e.g. "٢١٬٣٠٠ م²". */
export function formatArea(
  m2: number,
  lang: "ar" | "en" = typeof document !== "undefined" && document.documentElement.lang === "en"
    ? "en"
    : "ar",
): string {
  const n = new Intl.NumberFormat(lang === "ar" ? "ar-SA-u-nu-arab" : "en-US").format(m2);
  return `${n} ${portfolio.specLabels.areaUnit[lang]}`;
}

const villaType: Localized = { ar: "فيلا سكنية", en: "Residential villa" };
/** Type, location and building area come from FARC's project_info.xlsx. */
const otherProjectData: {
  id: string;
  location: Localized;
  area: number;
  images: ImageName[];
}[] = [
  {
    id: "r0333",
    location: { ar: "الخبر", en: "Khobar" },
    area: 2287,
    images: ["r0333-05", "r0333-06", "r0333-08", "r0333-11", "r0333-12"],
  },
  {
    id: "r0394",
    location: { ar: "الظهران", en: "Dhahran" },
    area: 600,
    images: ["r0394-01", "r0394-03", "r0394-05", "r0394-06", "r0394-07", "r0394-10", "r0394-11"],
  },
  {
    id: "r0412",
    location: { ar: "الظهران", en: "Dhahran" },
    area: 960,
    images: ["r0412-01", "r0412-02", "r0412-04", "r0412-06", "r0412-08", "r0412-10", "r0412-11"],
  },
  {
    id: "r0415",
    location: { ar: "القطيف", en: "Qatif" },
    area: 930,
    images: [
      "r0415-01",
      "r0415-03",
      "r0415-04",
      "r0415-09",
      "r0415-10",
      "r0415-11",
      "r0415-13",
      "r0415-14",
      "r0415-17",
    ],
  },
  {
    id: "r0475",
    location: { ar: "الظهران", en: "Dhahran" },
    area: 830,
    images: [
      "r0475-03",
      "r0475-05",
      "r0475-07",
      "r0475-09",
      "r0475-10",
      "r0475-14",
      "r0475-16",
      "r0475-17",
    ],
  },
  {
    id: "r0567",
    location: { ar: "صفوى", en: "Safwa" },
    area: 1830,
    images: [
      "r0567-02",
      "r0567-03",
      "r0567-04",
      "r0567-07",
      "r0567-09",
      "r0567-11",
      "r0567-12",
      "r0567-16",
      "r0567-17",
    ],
  },
  {
    id: "r0587",
    location: { ar: "الظهران", en: "Dhahran" },
    area: 880,
    images: [
      "r0587-01",
      "r0587-03",
      "r0587-05",
      "r0587-07",
      "r0587-09",
      "r0587-11",
      "r0587-13",
      "r0587-15",
      "r0587-17",
    ],
  },
];
/** Images already placed elsewhere on the site (about, services...) are dropped from these galleries. */
const otherProjects = otherProjectData.map((project) => ({
  ...project,
  images: project.images.filter((name) => !plannedImages.includes(name)),
}));
/** Gallery images of the projects after the first one; none of them is used anywhere else. */
export const extraProjectImages: ImageName[] = otherProjects.flatMap((project) => project.images);

/** First project = FARC's largest project, the one they lead with. */
export const projects: Project[] = (
  [
    {
      id: "r0266",
      featured: true,
      image: imagePlan.covers.r0266,
      gallery: [imagePlan.covers.r0266, ...projectGalleryImages],
      title: { ar: "مشروع تجاري – إداري", en: "Commercial – administrative project" },
      type: { ar: "تجاري – إداري", en: "Commercial – administrative" },
      status: null,
      location: { ar: "سيهات", en: "Saihat" },
      buildingAreaM2: 21300,
      scope: null,
      stage: null,
    },
    ...otherProjects.map(({ id, location, area, images }): Project => ({
      id,
      image: images[0]!,
      gallery: images,
      title: {
        ar: `${villaType.ar} – ${location.ar}`,
        en: `${villaType.en} – ${location.en}`,
      },
      type: villaType,
      status: null,
      location,
      buildingAreaM2: area,
      scope: null,
      stage: null,
    })),
    {
      id: "interior",
      image: imagePlan.covers.interior as ImageName,
      gallery: imagePlan.covers.interior
        ? [imagePlan.covers.interior, ...interiorGalleryImages]
        : [],
      title: { ar: "نماذج من التصميم الداخلي", en: "Interior design work" },
      type: { ar: "تصميم داخلي", en: "Interior design" },
      status: null,
      location: null,
      buildingAreaM2: null,
      scope: null,
      stage: null,
    },
  ] as Project[]
).filter((project) => project.gallery.length > 0);

export const accreditations = {
  title: { ar: "الاعتمادات المهنية", en: "Our Professional Accreditations" },
  intro: {
    ar: "نعرض فيما يلي الجهات الواردة ضمن اعتمادات المكتب:",
    en: "FARC’s professional accreditations include those issued by the following authorities.",
  },
  /** Text only: official logos are not used without written permission. */
  items: [
    { ar: "الهيئة السعودية للمهندسين.", en: "Saudi Council of Engineers (SCE)" },
    { ar: "وزارة البلديات والإسكان.", en: "Ministry of Municipalities and Housing (MOMAH)" },
    { ar: "الهيئة العامة للعقار.", en: "Real Estate General Authority (REGA)" },
  ],
} as const;

/** Urban planning section: rendered only when `intro` or `image` is set. */
export const planning = {
  title: { ar: "التخطيط العمراني", en: "Urban planning" },
  intro: null as Localized | null,
  image: null as ImageName | null,
} as const;

export const whyFarc = {
  title: { ar: "لماذا فارك؟", en: "Why Choose FARC?" },
  paragraphs: [
    {
      ar: "لأننا ننطلق من احتياجاتكم، ونضع وضوح الحل وجودة العمل في صميم خدماتنا. يجمع فريقنا بين الخبرة الفنية وتكامل التخصصات لتطوير مقترحات تناسب خصوصية كل مشروع، مع اهتمام بالتفاصيل والتواصل والمتابعة.",
      en: "We start by understanding your needs, placing clarity and quality at the heart of everything we do. Our multidisciplinary team combines technical expertise with a collaborative approach to develop solutions tailored to the unique character of each project, with close attention to detail, communication, and follow-up.",
    },
    {
      ar: "نحرص على بناء علاقة مهنية تقوم على الثقة، وفهم الأولويات، وتقديم حلول تتوازن فيها الطموحات التصميمية مع المتطلبات العملية.",
      en: "We build professional relationships founded on trust and a clear understanding of your priorities, delivering solutions that balance design ambitions with practical requirements.",
    },
  ],
} as const;

export const finalCta = {
  title: { ar: "لنتحدث عن مشروعكم", en: "Let’s Talk About Your Project" },
  text: {
    ar: "تبدأ الخطوة الأولى بفهم رؤيتكم. تواصلوا معنا لمناقشة احتياجات مشروعكم والخدمات الهندسية المناسبة له.",
    en: "Every project begins with understanding your vision. Get in touch with our team to discuss your project requirements and explore the engineering services best suited to your needs.",
  },
  whatsappLabel: { ar: "اطلب أو تواصل عبر واتساب", en: "Request or contact us on WhatsApp" }, // proposed
  emailLabel: { ar: "أو راسلنا عبر البريد الإلكتروني", en: "Or email us" }, // proposed
} as const;

export const contact = {
  address: {
    ar: "المملكة العربية السعودية – الدمام – شارع الملك عبد العزيز – برج مهنا للأعمال – الدور الرابع – مكتب 403",
    en: "Office 403, 4th Floor, Muhanna Business Tower, King Abdulaziz Street, Dammam, Kingdom of Saudi Arabia",
  },
  /** Landline per FARC's document; also used for the WhatsApp link. */
  phoneDisplay: "+966 13 808 2521",
  phoneTel: "+966138082521",
  /** Digits only, for wa.me. */
  whatsappNumber: "966138082521",
  /** Shown beside the WhatsApp icon; the same landline until FARC supplies a mobile number. */
  whatsappDisplay: "+966 13 808 2521",
  whatsappMessage: {
    ar: "مرحباً فارك، أرغب في الاستفسار عن خدماتكم.", // proposed
    en: "Hello FARC, I would like to enquire about your services.",
  },
  email: "info@farc.com.sa",
  instagramHandle: "farc_sa",
  instagramUrl: "https://www.instagram.com/farc_sa/",
  hours: null as Localized | null,
  /** FARC's office location, shared by the client as a Google Maps link. */
  mapUrl: "https://maps.app.goo.gl/yo6zkNxjWZySWPDA7" as string | null,
  /**
   * Map pin. Until FARC confirms exact coordinates (`lat`/`lng`) or a Google Maps share link
   * (`mapUrl`), the map searches by the street address below, which may be approximate.
   */
  map: {
    lat: 26.452853 as number | null,
    lng: 50.071139 as number | null,
    query: "Mahna Business Tower, King Abdulaziz Street, Dammam, Saudi Arabia",
  },
} as const;

export function whatsappUrl(lang: "ar" | "en" = "ar", custom?: string): string {
  const text = custom ?? contact.whatsappMessage[lang];
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
