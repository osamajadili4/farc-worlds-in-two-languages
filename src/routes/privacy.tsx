import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/components/farc/pages";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy policy",
      "Understand FARC website privacy, optional analytics cookies and external contact services.",
      "/privacy",
    ),
  component: PrivacyPage,
});
