import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/farc/pages";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Design & engineering services",
      "Explore architectural design, interior design, landscape design, engineering consultancy, supervision and project management at FARC.",
      "/services",
    ),
  component: ServicesPage,
});
