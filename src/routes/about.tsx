import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/farc/pages";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About the studio",
      "Meet FARC, an engineering office with a national team and a scientific approach to architecture, design and project management.",
      "/about",
    ),
  component: AboutPage,
});
