import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/components/farc/pages";
import { pageHead } from "@/lib/farc/seo";
export const Route = createFileRoute("/privacy")({ head: () => pageHead("سياسة الخصوصية", "سياسة الخصوصية", "/privacy"), component: PrivacyPage });
