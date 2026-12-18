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
  /** English UI/content stays hidden until the Arabic is approved. */
  englishEnabled: false,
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
  contactHero: "r0266-07" as ImageName,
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
  { id: "about", to: "/about", label: { ar: "من نحن", en: "About us" } },
  { id: "services", to: "/services", label: { ar: "خدماتنا", en: "Services" } },
  { id: "projects", to: "/projects", label: { ar: "نماذج أعمالنا", en: "Projects" } },
  { id: "contact", to: "/contact", label: { ar: "تواصل معنا", en: "Contact us" } }, // proposed label
] as const;

export const hero = {
  slogan: {
    ar: "حلول هندسية مدروسة، ومساحات تعكس رؤيتكم.",
    en: "Thoughtful engineering solutions, and spaces that reflect your vision.",
  },
  /** Placement in the source document is unconfirmed. */
  subline: {
    ar: "للتصميم والاستشارات الهندسية وإدارة المشاريع",
    en: "For design, engineering consultancy and project management",
  },
  primaryCta: { ar: "تواصل عبر واتساب", en: "Contact us on WhatsApp" }, // proposed
  secondaryCta: { ar: "استكشف خدماتنا", en: "Explore our services" }, // proposed
} as const;

export const about = {
  title: { ar: "من نحن", en: "About us" },
  paragraphs: [
    {
      ar: "فارك مكتب هندسي يقدّم خدمات التصميم والاستشارات الهندسية والإشراف وإدارة المشاريع، من خلال فريق يجمع مهندسين وفنيين من تخصصات متعددة، يعملون على تطوير حلول مبتكرة تستجيب لاحتياجات العملاء وطبيعة مشاريعهم.",
      en: "FARC is an engineering office providing design, engineering consultancy, supervision and project management services through a team of engineers and technicians from multiple disciplines, developing innovative solutions that respond to clients' needs and the nature of their projects.",
    },
    {
      ar: "نؤمن بأن جودة المشروع تبدأ من فهم غايته؛ لذلك نجمع بين المعرفة الهندسية والتقنيات الحديثة والرؤية الإبداعية لتقديم تصاميم تتوازن فيها الجمالية والكفاءة الوظيفية وقابلية التنفيذ، مع مراعاة البيئة المحيطة واحتياجات المجتمع.",
      en: "We believe a project's quality begins with understanding its purpose. We therefore combine engineering knowledge, modern technologies and creative vision to deliver designs that balance aesthetics, functional efficiency and buildability, with regard for the surrounding environment and community needs.",
    },
    {
      ar: "نتعامل مع كل مشروع بوصفه تجربة مستقلة، لها متطلباتها وهويتها، ونسعى إلى ترجمة تطلعات عملائنا إلى حلول واضحة ومدروسة، من الفكرة الأولى إلى متابعة مراحل التنفيذ ضمن نطاق خدماتنا.",
      en: "We treat each project as a distinct experience with its own requirements and identity, and we strive to translate our clients' aspirations into clear, well-considered solutions, from the first idea through to following up the stages of execution within the scope of our services.",
    },
  ],
  vision: {
    title: { ar: "رؤيتنا", en: "Our vision" },
    text: {
      ar: "أن نكون من المكاتب الهندسية الاستشارية الرائدة محليًّا، وأن نتوسع نحو حضور دولي، من خلال حلول متميزة في التصميم والإشراف وإدارة المشاريع، والتطوير المستمر لخدماتنا بما يواكب تطلعات العملاء وتطور القطاع الهندسي.",
      en: "To be among the leading engineering consultancy offices locally and to expand toward an international presence, through distinguished solutions in design, supervision and project management, and the continuous development of our services in step with client aspirations and the evolution of the engineering sector.",
    },
  },
  mission: {
    title: { ar: "رسالتنا", en: "Our mission" },
    text: {
      ar: "تقديم خدمات هندسية متكاملة تقوم على الفهم الدقيق لاحتياجات العملاء، وتوظيف الخبرات والتقنيات الحديثة، والالتزام بالمعايير المهنية؛ بما يسهم في تطوير مشاريع ذات جودة وقيمة مستدامة.",
      en: "To provide integrated engineering services founded on a precise understanding of client needs, the application of expertise and modern technologies, and adherence to professional standards, contributing to projects of lasting quality and value.",
    },
  },
  goal: {
    title: { ar: "هدفنا", en: "Our goal" },
    text: {
      ar: "تطوير حلول هندسية تجمع بين الرؤية العلمية والتقنيات الحديثة، وتسهم في الارتقاء بجودة المشاريع والممارسة المهنية، وتحقيق التوازن بين متطلبات التصميم والتنفيذ والتكلفة.",
      en: "To develop engineering solutions that combine scientific vision with modern technologies, contribute to raising project quality and professional practice, and balance the requirements of design, execution and cost.",
    },
  },
} as const;

export const services = {
  title: { ar: "خدماتنا", en: "Our services" },
  items: [
    {
      id: "consultancy",
      title: { ar: "الاستشارات الهندسية", en: "Engineering consultancy" },
      description: {
        ar: "تقديم المشورة الفنية ودراسة متطلبات المشاريع، ومساعدة العملاء على تقييم الخيارات واتخاذ قرارات مدروسة تتناسب مع أهدافهم.",
        en: "Technical advice and study of project requirements, helping clients evaluate options and make well-considered decisions that suit their objectives.",
      },
      images: imagePlan.services.consultancy,
    },
    {
      id: "engineering-design",
      title: { ar: "التصميم الهندسي", en: "Engineering design" },
      description: {
        ar: "إعداد التصاميم والمخططات الهندسية بما يراعي احتياجات المشروع، ويحقق التكامل بين الجوانب الجمالية والوظيفية والمتطلبات الفنية.",
        en: "Preparing engineering designs and drawings that respond to the project's needs and integrate aesthetic, functional and technical requirements.",
      },
      images: imagePlan.services.engineeringDesign,
      projectId: "r0266",
    },
    {
      id: "interior-design",
      title: { ar: "التصميم الداخلي", en: "Interior design" },
      description: {
        ar: "تطوير مساحات داخلية تعبّر عن هوية المستخدم واحتياجاته، من خلال توزيع مدروس للفراغات وتناسق المواد والألوان والإضاءة، بما يحقق الراحة وكفاءة الاستخدام.",
        en: "Developing interior spaces that express the user's identity and needs, through considered spatial planning and coordinated materials, colors and lighting, for comfort and efficient use.",
      },
      images: imagePlan.services.interiorDesign,
    },
    {
      id: "supervision",
      title: { ar: "الإشراف الهندسي", en: "Engineering supervision" },
      description: {
        ar: "متابعة الأعمال في الموقع ومراجعة مدى توافقها مع المخططات والمواصفات المعتمدة، ورصد الملاحظات الفنية ومتابعة معالجتها ضمن نطاق الإشراف المتفق عليه.",
        en: "Following up on site works and reviewing their conformity with approved drawings and specifications, recording technical observations and following their resolution within the agreed scope of supervision.",
      },
      images: imagePlan.services.supervision,
    },
    {
      id: "project-management",
      title: { ar: "إدارة المشاريع الإنشائية", en: "Construction project management" },
      description: {
        ar: "تنظيم مراحل المشروع والتنسيق بين أطرافه، ومتابعة التقدم والجداول الزمنية والتكاليف والجودة، بما يدعم سير العمل وتحقيق الأهداف المحددة.",
        en: "Organizing project phases and coordinating between parties, tracking progress, schedules, costs and quality to support workflow and the achievement of defined objectives.",
      },
      images: imagePlan.services.management,
    },
  ],
} as const;

export const portfolio = {
  title: { ar: "نماذج أعمالنا", en: "Our work" },
  intro: [
    {
      ar: "تعرض الصفحات التالية مختارات من أعمال فارك، وتوضح نهجنا في تحويل متطلبات كل مشروع إلى حلول هندسية وتصميمية تستجيب لطبيعته وأهدافه.",
      en: "The following pages present a selection of FARC's work and illustrate our approach to turning each project's requirements into engineering and design solutions that respond to its nature and objectives.",
    },
    {
      ar: "نقدّم من خلال هذه النماذج رؤية أقرب إلى أسلوب عملنا؛ بدءًا من فهم احتياجات العميل وتطوير الفكرة، وصولًا إلى معالجة التفاصيل وتنسيق عناصر المشروع، مع توضيح نطاق مساهمتنا والمرحلة التي يعرضها كل نموذج.",
      en: "Through these examples we offer a closer view of how we work: from understanding the client's needs and developing the idea, to resolving details and coordinating project elements, with a clear statement of our scope of contribution and the stage each example represents.",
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
export function formatArea(m2: number, lang: "ar" | "en" = "ar"): string {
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
  title: { ar: "الاعتمادات المهنية", en: "Professional accreditations" },
  intro: {
    ar: "نعرض فيما يلي الجهات الواردة ضمن اعتمادات المكتب:",
    en: "Below are the bodies included in the office's accreditations:",
  },
  /** Text only: official logos are not used without written permission. */
  items: [
    { ar: "الهيئة السعودية للمهندسين.", en: "Saudi Council of Engineers." },
    { ar: "وزارة البلديات والإسكان.", en: "Ministry of Municipalities and Housing." },
    { ar: "الهيئة العامة للعقار.", en: "Real Estate General Authority." },
  ],
} as const;

/** Urban planning section: rendered only when `intro` or `image` is set. */
export const planning = {
  title: { ar: "التخطيط العمراني", en: "Urban planning" },
  intro: null as Localized | null,
  image: null as ImageName | null,
} as const;

export const whyFarc = {
  title: { ar: "لماذا فارك؟", en: "Why FARC?" },
  paragraphs: [
    {
      ar: "لأننا ننطلق من احتياجاتكم، ونضع وضوح الحل وجودة العمل في صميم خدماتنا. يجمع فريقنا بين الخبرة الفنية وتكامل التخصصات لتطوير مقترحات تناسب خصوصية كل مشروع، مع اهتمام بالتفاصيل والتواصل والمتابعة.",
      en: "Because we start from your needs and place clarity of solution and quality of work at the heart of our services. Our team combines technical expertise with integrated disciplines to develop proposals that suit the specifics of each project, with attention to detail, communication and follow-up.",
    },
    {
      ar: "نحرص على بناء علاقة مهنية تقوم على الثقة، وفهم الأولويات، وتقديم حلول تتوازن فيها الطموحات التصميمية مع المتطلبات العملية.",
      en: "We aim to build a professional relationship grounded in trust and a clear understanding of priorities, offering solutions that balance design ambition with practical requirements.",
    },
  ],
} as const;

export const finalCta = {
  title: { ar: "لنتحدث عن مشروعكم", en: "Let's talk about your project" },
  text: {
    ar: "تبدأ الخطوة الأولى بفهم رؤيتكم. تواصلوا معنا لمناقشة احتياجات مشروعكم والخدمات الهندسية المناسبة له.",
    en: "The first step begins with understanding your vision. Contact us to discuss your project's needs and the engineering services best suited to it.",
  },
  whatsappLabel: { ar: "اطلب أو تواصل عبر واتساب", en: "Request or contact us on WhatsApp" }, // proposed
  emailLabel: { ar: "أو راسلنا عبر البريد الإلكتروني", en: "Or email us" }, // proposed
} as const;

export const contact = {
  address: {
    ar: "المملكة العربية السعودية – الدمام – شارع الملك عبد العزيز – برج مهنا للأعمال – الدور الرابع – مكتب 403",
    en: "Saudi Arabia – Dammam – King Abdulaziz Street – Mahna Business Tower – 4th Floor – Office 403",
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
  /** FARC's own Google Maps listing, supplied by the client. */
  mapUrl:
    "https://www.google.com/maps/place/FARC+%7C+%D9%81%D8%A7%D8%B1%D9%83/@26.4527186,50.0706132,17z/data=!3m1!4b1!4m6!3m5!1s0x3e49fc3aa5130b9d:0xc297d41c9abade3d!8m2!3d26.4527186!4d50.0706132!16s%2Fg%2F11g9q912_k" as
      string | null,
  /**
   * Map pin. Until FARC confirms exact coordinates (`lat`/`lng`) or a Google Maps share link
   * (`mapUrl`), the map searches by the street address below, which may be approximate.
   */
  map: {
    lat: 26.4527186 as number | null,
    lng: 50.0706132 as number | null,
    query: "Mahna Business Tower, King Abdulaziz Street, Dammam, Saudi Arabia",
  },
} as const;

export function whatsappUrl(lang: "ar" | "en" = "ar", custom?: string): string {
  const text = custom ?? contact.whatsappMessage[lang];
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
