import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/farc/pages";
import { hero } from "@/lib/farc/site-content";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/")({
  head: () => pageHead(hero.slogan.ar, hero.subline.ar, "/"),
  component: HomePage,
});
