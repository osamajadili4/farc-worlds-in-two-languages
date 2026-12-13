import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/farc/pages";
import { contact, finalCta } from "@/lib/farc/site-content";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/contact")({ head: () => pageHead("تواصل معنا", contact.address.ar, "/contact"), component: ContactPage });
