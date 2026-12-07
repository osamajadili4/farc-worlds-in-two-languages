import { images } from "./content";
import { marketingConfig } from "./tracking";
export function pageHead(
  title: string,
  description: string,
  path: string,
  image: string | null = images.villa,
) {
  const base = marketingConfig.siteUrl.replace(/\/$/, "");
  return {
    meta: [
      { title: `${title} | FARC Architecture & Engineering` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | FARC` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: base ? [{ rel: "canonical", href: `${base}${path}` }] : [],
  };
}
