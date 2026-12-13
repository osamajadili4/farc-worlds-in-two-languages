import { writeFileSync } from "node:fs";
const origin = process.env.VITE_SITE_URL;
if (!origin || !origin.startsWith("https://"))
  throw new Error("Set VITE_SITE_URL to the real published HTTPS origin.");
const paths = ["/", "/about", "/services", "/projects", "/contact", "/privacy"];
const base = new URL(origin).origin;
const escape = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((path) => `  <url><loc>${escape(base + path)}</loc></url>`).join("\n") +
    "\n</urlset>\n",
);
writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
