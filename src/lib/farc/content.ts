import villa from "@/assets/farc-villa.asset.json";
import interior from "@/assets/farc-interior.asset.json";
import garden from "@/assets/farc-garden.asset.json";
export type Language = "en" | "ar";
export type Copy = { en: string; ar: string };
export const contact = {
  whatsapp: "966138082521",
  email: "",
  instagram: "https://www.instagram.com/farc_sa",
  source: "https://www.farc.com.sa/en",
};
export const images = { villa: villa.url, interior: interior.url, garden: garden.url };
export const companyIntro: Copy = {
  en: "FARC is an engineering office with a national team, specializing in design, supervision, engineering consultancy and project management.",
  ar: "فارك مكتب هندسي بكادر وطني متخصص في تقديم خدمات التصميم والإشراف والاستشارات الهندسية وإدارة المشاريع.",
};
export const services = [
  {
    id: "architecture",
    title: { en: "Architectural design", ar: "التصميم المعماري" },
    description: {
      en: "Thoughtful planning. Distinctive architecture. Spaces shaped around the way you live.",
      ar: "تخطيط مدروس وعمارة مميزة ومساحات تستجيب لأسلوب حياتك.",
    },
    detail: {
      en: "From initial concepts and spatial planning to a cohesive architectural design, we bring clarity to your vision and attention to every detail.",
      ar: "من الأفكار الأولية والتخطيط المكاني إلى التصميم المعماري المتكامل، نمنح رؤيتك الوضوح مع الاهتمام بكل التفاصيل.",
    },
    image: images.villa,
  },
  {
    id: "interiors",
    title: { en: "Interior design", ar: "التصميم الداخلي" },
    description: {
      en: "Considered materials, natural light and a sense of place. Interiors with lasting character.",
      ar: "مواد مختارة بعناية وإضاءة طبيعية وهوية مميزة، لتصميم داخلي يدوم.",
    },
    detail: {
      en: "An integrated approach to space, finishes and furnishings, balancing everyday functionality with a refined visual language.",
      ar: "نهج متكامل للمساحات والتشطيبات والأثاث، يوازن بين الوظيفة اليومية واللغة البصرية الراقية.",
    },
    image: images.interior,
  },
  {
    id: "landscape",
    title: { en: "Landscape design", ar: "تصميم المناظر الطبيعية" },
    description: {
      en: "A dialogue between architecture and nature. Outdoor spaces that feel beautifully connected.",
      ar: "حوار بين العمارة والطبيعة ومساحات خارجية مترابطة وجميلة.",
    },
    detail: {
      en: "Courtyards, gardens and outdoor environments conceived as a natural extension of the built space.",
      ar: "أفنية وحدائق وبيئات خارجية تُصمم لتكون امتداداً طبيعياً للمساحات المبنية.",
    },
    image: images.garden,
  },
  {
    id: "consultancy",
    title: { en: "Engineering consultancy", ar: "الاستشارات الهندسية" },
    description: {
      en: "Clear technical guidance for confident project decisions.",
      ar: "إرشاد فني واضح لاتخاذ قرارات مدروسة في مشروعك.",
    },
    detail: {
      en: "Engineering insight to help align design ambitions with technical requirements and project priorities.",
      ar: "رؤية هندسية تساعد على مواءمة طموحات التصميم مع المتطلبات الفنية وأولويات المشروع.",
    },
    image: images.villa,
  },
  {
    id: "supervision",
    title: { en: "Engineering supervision", ar: "الإشراف الهندسي" },
    description: {
      en: "Attention to quality, from drawings to the built environment.",
      ar: "اهتمام بالجودة من المخططات إلى البيئة المبنية.",
    },
    detail: {
      en: "Engineering supervision that keeps design intent, execution quality and technical coordination in focus.",
      ar: "إشراف هندسي يضع رؤية التصميم وجودة التنفيذ والتنسيق الفني في صميم العمل.",
    },
    image: images.interior,
  },
  {
    id: "management",
    title: { en: "Project management", ar: "إدارة المشاريع" },
    description: {
      en: "A coordinated approach, with your project’s goals at the centre.",
      ar: "نهج منسق يضع أهداف مشروعك في المركز.",
    },
    detail: {
      en: "Coordinating project priorities and stakeholders with a structured, considered approach to delivery.",
      ar: "تنسيق أولويات المشروع والأطراف المعنية من خلال نهج منظم ومدروس.",
    },
    image: images.garden,
  },
];
export const categories = [
  { id: "all", en: "All projects", ar: "جميع المشاريع" },
  { id: "residential", en: "Residential", ar: "سكني" },
  { id: "interior", en: "Interiors", ar: "تصميم داخلي" },
  { id: "landscape", en: "Landscape", ar: "تنسيق الحدائق" },
  { id: "hospitality", en: "Hospitality", ar: "ضيافة" },
  { id: "commercial", en: "Commercial", ar: "تجاري" },
  { id: "development", en: "Developments", ar: "تطوير عمراني" },
];
export const projects = [
  {
    slug: "stone-residence",
    category: "residential",
    title: { en: "The Stone Residence", ar: "منزل الحجر" },
    image: images.villa,
    description: {
      en: "An illustrative residential concept exploring sculptural stone volumes, shaded terraces and a seamless connection to the landscape.",
      ar: "تصور سكني توضيحي يستكشف الكتل الحجرية والشرفات المظللة والاتصال المتناغم مع الطبيعة.",
    },
  },
  {
    slug: "quiet-living",
    category: "interior",
    title: { en: "A Study in Quiet Living", ar: "مساحات للحياة الهادئة" },
    image: images.interior,
    description: {
      en: "An illustrative interior concept combining natural materials, soft light and a carefully balanced palette.",
      ar: "تصور داخلي توضيحي يجمع المواد الطبيعية والإضاءة الناعمة ولوحة ألوان متوازنة.",
    },
  },
  {
    slug: "courtyard-garden",
    category: "landscape",
    title: { en: "The Courtyard Garden", ar: "حديقة الفناء" },
    image: images.garden,
    description: {
      en: "An illustrative landscape concept bringing water, native planting and architectural geometry into harmony.",
      ar: "تصور توضيحي لتنسيق الحدائق يجمع الماء والنباتات المحلية والهندسة المعمارية بانسجام.",
    },
  },
];
export function whatsappUrl(message = "Hello FARC, I would like to discuss a project.") {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
export function categoryName(id: string, lang: Language) {
  return categories.find((c) => c.id === id)?.[lang] ?? id;
}
