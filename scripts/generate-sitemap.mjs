import { writeFileSync } from "node:fs";
const origin = process.env.VITE_SITE_URL;
if (!origin || !origin.startsWith("https://"))
  throw new Error("Set VITE_SITE_URL to the real published HTTPS origin.");
// Keep project detail paths aligned with the slugs in src/lib/farc/content.ts.
const paths = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/projects/stone-residence",
  "/projects/quiet-living",
  "/projects/courtyard-garden",
  "/contact",
  "/privacy",
];
const base = new URL(origin).origin;
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${escape(base + p)}</loc></url>`).join("\n") +
    "\n</urlset>\n",
);
writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
