import { heroImage, contact } from "./site-content";
import { getImageSources } from "@/components/farc/responsive-image";
import { marketingConfig } from "./tracking";

export function pageHead(title: string, description: string, path: string) {
  const pageTitle = path === "/" ? "Farc sa" : `${title} | Farc sa`;
  const base = marketingConfig.siteUrl.replace(/\/$/, "");
  const safeDescription =
    description.length > 160 ? `${description.slice(0, 157).trimEnd()}\u2026` : description;
  const image = getImageSources(heroImage);
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "\u0641\u0627\u0631\u0643 / FARC",
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.ar,
      addressCountry: "SA",
    },
    telephone: contact.phoneDisplay,
    email: contact.email,
    sameAs: [contact.instagramUrl],
  };
  const absoluteImage = base && image ? new URL(image.src, `${base}/`).href : null;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: safeDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: safeDescription },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_SA" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(absoluteImage
        ? [
            { property: "og:image", content: absoluteImage },
            { name: "twitter:image", content: absoluteImage },
          ]
        : []),
    ],
    links: base ? [{ rel: "canonical", href: `${base}${path}` }] : [],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(organization) }],
  };
}
