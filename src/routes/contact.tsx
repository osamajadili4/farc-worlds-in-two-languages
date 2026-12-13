import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/farc/pages";
import { contact, nav } from "@/lib/farc/site-content";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/contact")({
  head: () => pageHead(nav[4].label.ar, contact.address.ar, "/contact"),
  component: ContactPage,
});
