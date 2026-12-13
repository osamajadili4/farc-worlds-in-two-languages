import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/farc/pages";
import { services } from "@/lib/farc/site-content";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      services.title.ar,
      services.items.map((item) => item.title.ar).join("، "),
      "/services",
    ),
  component: ServicesPage,
});
