import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/farc/pages";
import { about } from "@/lib/farc/site-content";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/about")({
  head: () => pageHead(about.title.ar, about.paragraphs[0].ar, "/about"),
  component: AboutPage,
});
