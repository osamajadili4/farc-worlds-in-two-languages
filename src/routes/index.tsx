import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/farc/pages";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Architecture with purpose",
      "FARC architecture, interior design, landscape design and engineering consultancy. Thoughtful spaces, built around your vision.",
      "/",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "FARC",
          description:
            "Architecture and engineering office providing design, supervision, consultancy and project management.",
          telephone: "+966138082521",
          sameAs: ["https://www.farc.com.sa/en", "https://www.instagram.com/farc_sa"],
        }),
      },
    ],
  }),
  component: HomePage,
});
