import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/components/farc/pages";
import { pageHead } from "@/lib/farc/seo";
import { privacyTitle } from "@/lib/farc/site-content";
export const Route = createFileRoute("/privacy")({
  head: () => pageHead(privacyTitle.ar, privacyTitle.ar, "/privacy"),
  component: PrivacyPage,
});
