export type Language = "en" | "ar";
export type Copy = { en: string; ar: string };
export const contact = {
  whatsapp: "966568244468",
  email: "info@farc.com",
  instagram: "https://www.instagram.com/farc_sa",
  source: "https://www.farc.com.sa/en",
};
// The image metadata points to Lovable-hosted objects that are not present in
// this deployment. Keep these unset until verified project images are supplied.
export const images = { villa: null, interior: null, garden: null };
export const companyIntro: Copy = {
  en: "FARC provides architectural and structural design, facade and interior design, spatial planning, design development, engineering supervision and project management.",
  ar: "تقدم فارك التصميم المعماري والإنشائي، وتصميم الواجهات والديكور الداخلي، والتخطيط المكاني، وتطوير التصميم، والإشراف الهندسي، وإدارة المشاريع.",
};
export const services = [
  {
    id: "architecture",
    title: { en: "Architectural & structural design", ar: "التصميم المعماري والإنشائي" },
    description: {
      en: "Architectural and structural design, developed around the brief.",
      ar: "تصميم معماري وإنشائي متكامل وفق متطلبات المشروع.",
    },
    detail: {
      en: "Architectural and structural design coordinated from concept through detailed development.",
      ar: "تطوير التصميم المعماري والإنشائي من الفكرة حتى المخططات التفصيلية.",
    },
    image: images.villa,
  },
  {
    id: "facade-interior",
    title: { en: "Facade & interior design", ar: "تصميم الواجهات والديكور الداخلي" },
    description: {
      en: "Facade expression and interior spaces, resolved as one design.",
      ar: "تصميم الواجهات والمساحات الداخلية ضمن رؤية تصميمية واحدة.",
    },
    detail: {
      en: "Facade and interior design coordinated with material, function and context.",
      ar: "تنسيق الواجهة والديكور الداخلي مع المواد والوظيفة والسياق.",
    },
    image: images.interior,
  },
  {
    id: "spatial-planning",
    title: { en: "Spatial planning", ar: "التخطيط المكاني" },
    description: {
      en: "Clear relationships between spaces, circulation and use.",
      ar: "تنظيم واضح للعلاقات بين المساحات والحركة والاستخدام.",
    },
    detail: {
      en: "Spatial planning that organizes functions and movement within the design.",
      ar: "تخطيط مكاني ينسق الوظائف ومسارات الحركة داخل التصميم.",
    },
    image: images.garden,
  },
  {
    id: "design-development",
    title: { en: "Design development", ar: "تطوير التصميم" },
    description: {
      en: "Design decisions carried into coordinated, detailed drawings.",
      ar: "تطوير قرارات التصميم إلى مخططات تفصيلية منسقة.",
    },
    detail: {
      en: "Developing the design through coordinated documentation and detail resolution.",
      ar: "تطوير التصميم عبر توثيق منسق وحل التفاصيل.",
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
  { id: "all", en: "All work", ar: "كل الأعمال" },
  { id: "architecture", en: "Architecture & structure", ar: "العمارة والإنشاء" },
  { id: "facade-interior", en: "Facade & interiors", ar: "الواجهات والتصميم الداخلي" },
  { id: "spatial-planning", en: "Spatial planning", ar: "التخطيط المكاني" },
  { id: "design-development", en: "Design development", ar: "تطوير التصميم" },
  { id: "supervision", en: "Engineering supervision", ar: "الإشراف الهندسي" },
  { id: "management", en: "Project management", ar: "إدارة المشاريع" },
];
export const conceptExamples = [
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
export type Project = { slug: string; category: string; title: Copy; image: string | null; description: Copy };
// Add only projects approved by FARC for public presentation.
export const projects: Project[] = [];
export type Visual = {
  id: string;
  image: "render-villa-arches" | "render-villa-street" | "render-garden-courtyard";
  alt: Copy;
  caption: Copy;
};
export const visuals: Visual[] = [
  {
    id: "arches",
    image: "render-villa-arches",
    alt: {
      en: "3D visualization of a villa entrance framed by tall white arched portals, with landscaped garden and palms",
      ar: "تصور ثلاثي الأبعاد لمدخل فيلا بإطارات بيضاء مقوسة شاهقة وحديقة ونخيل",
    },
    caption: { en: "Villa entrance · 3D visualization", ar: "مدخل فيلا · تصور ثلاثي الأبعاد" },
  },
  {
    id: "street",
    image: "render-villa-street",
    alt: {
      en: "3D visualization of a contemporary villa facade with stone and timber-toned cladding and a rooftop terrace, seen from the street",
      ar: "تصور ثلاثي الأبعاد لواجهة فيلا معاصرة بكسوة حجرية وتراس علوي من جهة الشارع",
    },
    caption: { en: "Villa facade · 3D visualization", ar: "واجهة فيلا · تصور ثلاثي الأبعاد" },
  },
  {
    id: "courtyard",
    image: "render-garden-courtyard",
    alt: {
      en: "3D visualization of a glass-fronted garden courtyard with timber paneling and planting",
      ar: "تصور ثلاثي الأبعاد لفناء حديقة بواجهة زجاجية وتكسية خشبية ونباتات",
    },
    caption: { en: "Garden courtyard · 3D visualization", ar: "فناء حديقة · تصور ثلاثي الأبعاد" },
  },
];
export function whatsappUrl(message = "Hello FARC — DESIGNERS & MORE, I would like to discuss a project.") {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
export function categoryName(id: string, lang: Language) {
  return categories.find((c) => c.id === id)?.[lang] ?? id;
}
