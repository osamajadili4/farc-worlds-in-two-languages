import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/farc/pages";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Start a conversation",
      "Contact FARC through official WhatsApp and Instagram links to discuss your architectural or engineering project.",
      "/contact",
    ),
  component: ContactPage,
});
