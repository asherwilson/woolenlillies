import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "My Story — Woolenlillies",
  description: "How Woolenlillies began, and the hands behind every piece.",
};

export default function Page() {
  return (
    <PageShell
      title="My Story"
      intro="How Woolenlillies began, and the hands behind every piece."
    />
  );
}
