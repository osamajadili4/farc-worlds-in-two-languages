import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/farc/pages";
import { portfolio } from "@/lib/farc/site-content";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/projects")({
  head: () => pageHead(portfolio.title.ar, portfolio.intro[0].ar, "/projects"),
  component: ProjectsPage,
});
