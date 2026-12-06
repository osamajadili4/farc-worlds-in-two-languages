import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/farc/pages";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead(
      "Projects & design perspectives",
      "Explore clearly identified architecture, interior and landscape concepts in the FARC portfolio.",
      "/projects",
    ),
  component: ProjectsPage,
});
