import { marketingConfig } from "./tracking";
export function pageHead(
  title: string,
  description: string,
  path: string,
  image: string | null = null,
) {
  const base = marketingConfig.siteUrl.replace(/\/$/, "");
  return {
    meta: [
      { title: `${title} | \u0641\u0627\u0631\u0643` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | \u0641\u0627\u0631\u0643` },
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
