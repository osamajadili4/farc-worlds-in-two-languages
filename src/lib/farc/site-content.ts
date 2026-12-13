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
const excluded: ImageName[] = ["r0266-01"];
/**
 * Renders that show a building-name sign or clear third-party brand logos. They stay in the
 * repository but are not shown until FARC confirms they may be published.
 */
const heldForReview: ImageName[] = [
  "r0266-07",
  "r0266-08",
  "r0266-09",
  "r0266-10",
  "r0266-11",
  "r0266-12",
  "r0266-13",
  "r0266-17",
  "r0266-18",
  "r0266-19",
];
const isPublic = (n: ImageName) => !excluded.includes(n) && !heldForReview.includes(n);

/** Hand-ordered first, then every other public image of FARC's largest project. */
const showcase: ImageName[] = [
  "r0266-03",
  "r0266-02",
  "r0266-14",
  "r0266-20",
  "r0266-23",
  "r0266-26",
  "r0266-29",
  "r0266-32",
];
export const projectImages: ImageName[] = [
  ...showcase,
  ...withPrefix("r0266-").filter((n) => isPublic(n) && !showcase.includes(n)),
];
export const interiorImages: ImageName[] = withPrefix("interior-");

export const flags = {
  /** English UI/content stays hidden until the Arabic is approved. */
  englishEnabled: false,
} as const;

export const heroImage: ImageName = "r0266-03";
/** Home page: three full-bleed bands (counter 1 / 3 ... 3 / 3). */
export const featuredBands: ImageName[] = ["r0266-14", "r0266-20", "r0266-23"];
/** Same camera view at day, dusk and night: used for the scroll crossfade section. */
export const timeOfDay = {
  day: "r0266-02" as ImageName,
  dusk: "r0266-03" as ImageName,
  night: "r0266-04" as ImageName,
  labels: {
    day: { ar: "نهاراً", en: "Day" }, // proposed
    dusk: { ar: "غروباً", en: "Dusk" }, // proposed
    night: { ar: "ليلاً", en: "Night" }, // proposed
  },
} as const;
/** Hero image of each inner page. */
export const pageImages: Record<"about" | "services" | "projects" | "contact", ImageName> = {
  about: "r0266-26",
  services: "r0266-14",
  projects: "r0266-02",
  contact: "r0266-05",
};

export const privacyTitle: Localized = { ar: "سياسة الخصوصية", en: "Privacy policy" }; // proposed label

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
      images: ["r0266-05"],
    },
    {
      id: "engineering-design",
      title: { ar: "التصميم الهندسي", en: "Engineering design" },
      description: {
        ar: "إعداد التصاميم والمخططات الهندسية بما يراعي احتياجات المشروع، ويحقق التكامل بين الجوانب الجمالية والوظيفية والمتطلبات الفنية.",
        en: "Preparing engineering designs and drawings that respond to the project's needs and integrate aesthetic, functional and technical requirements.",
      },
      /** Different views of FARC's largest project are shown in this section. */
      images: projectImages,
      projectId: "r0266",
    },
    {
      id: "interior-design",
      title: { ar: "التصميم الداخلي", en: "Interior design" },
      description: {
        ar: "تطوير مساحات داخلية تعبّر عن هوية المستخدم واحتياجاته، من خلال توزيع مدروس للفراغات وتناسق المواد والألوان والإضاءة، بما يحقق الراحة وكفاءة الاستخدام.",
        en: "Developing interior spaces that express the user's identity and needs, through considered spatial planning and coordinated materials, colors and lighting, for comfort and efficient use.",
      },
      images: interiorImages,
    },
    {
      id: "supervision",
      title: { ar: "الإشراف الهندسي", en: "Engineering supervision" },
      description: {
        ar: "متابعة الأعمال في الموقع ومراجعة مدى توافقها مع المخططات والمواصفات المعتمدة، ورصد الملاحظات الفنية ومتابعة معالجتها ضمن نطاق الإشراف المتفق عليه.",
        en: "Following up on site works and reviewing their conformity with approved drawings and specifications, recording technical observations and following their resolution within the agreed scope of supervision.",
      },
      images: ["r0266-30"],
    },
    {
      id: "project-management",
      title: { ar: "إدارة المشاريع الإنشائية", en: "Construction project management" },
      description: {
        ar: "تنظيم مراحل المشروع والتنسيق بين أطرافه، ومتابعة التقدم والجداول الزمنية والتكاليف والجودة، بما يدعم سير العمل وتحقيق الأهداف المحددة.",
        en: "Organizing project phases and coordinating between parties, tracking progress, schedules, costs and quality to support workflow and the achievement of defined objectives.",
      },
      images: ["r0266-29"],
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
  const n = new Intl.NumberFormat(lang === "ar" ? "ar-SA" : "en-US").format(m2);
  return `${n} ${portfolio.specLabels.areaUnit[lang]}`;
}

/** First project = FARC's largest project, the one they lead with. */
export const projects: Project[] = [
  {
    id: "r0266",
    featured: true,
    image: heroImage,
    gallery: projectImages,
    title: { ar: "مشروع تجاري – إداري", en: "Commercial – administrative project" },
    type: { ar: "تجاري – إداري", en: "Commercial – administrative" },
    status: null,
    location: { ar: "سيهات", en: "Saihat" },
    buildingAreaM2: 21300,
    scope: null,
    stage: null,
  },
  {
    id: "interior",
    image: "interior-staircase-tree",
    gallery: interiorImages,
    title: { ar: "نماذج من التصميم الداخلي", en: "Interior design work" },
    type: { ar: "تصميم داخلي", en: "Interior design" },
    status: null,
    location: null,
    buildingAreaM2: null,
    scope: null,
    stage: null,
  },
];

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
  whatsappMessage: {
    ar: "مرحباً فارك، أرغب في الاستفسار عن خدماتكم.", // proposed
    en: "Hello FARC, I would like to enquire about your services.",
  },
  email: "info@farc.com.sa",
  instagramHandle: "farc_sa",
  instagramUrl: "https://www.instagram.com/farc_sa/",
  hours: null as Localized | null,
  mapUrl: null as string | null,
} as const;

export function whatsappUrl(lang: "ar" | "en" = "ar", custom?: string): string {
  const text = custom ?? contact.whatsappMessage[lang];
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
