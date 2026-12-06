import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectPage } from "@/components/farc/pages";
import { projects } from "@/lib/farc/content";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/projects_/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title.en ?? "Project unavailable",
      loaderData?.description.en ?? "This project is unavailable.",
      `/projects/${loaderData?.slug ?? ""}`,
      loaderData?.image,
    ),
  component: Detail,
});
function Detail() {
  const { slug } = Route.useParams();
  return <ProjectPage slug={slug} />;
}
