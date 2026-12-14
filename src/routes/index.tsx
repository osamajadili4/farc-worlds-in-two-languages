import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/farc/pages";
import { getImageSources } from "@/components/farc/responsive-image";
import { hero, heroImage } from "@/lib/farc/site-content";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/")({
  head: () => {
    const sources = getImageSources(heroImage);
    const base = pageHead(hero.slogan.ar, hero.subline.ar, "/");
    return {
      ...base,
      links: [
        ...base.links,
        ...(sources
          ? [
              {
                rel: "preload",
                as: "image",
                href: sources.src,
                imageSrcSet: sources.srcSet,
                imageSizes: "100vw",
                fetchPriority: "high" as const,
              },
            ]
          : []),
      ],
    };
  },
  component: HomePage,
});
