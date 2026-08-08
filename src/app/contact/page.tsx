import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Contact — Woolenlillies",
  description:
    "Questions, custom requests, or just to say hello — I’d love to hear from you.",
};

export default function Page() {
  return (
    <PageShell
      title="Contact"
      intro="Questions, custom requests, or just to say hello — I’d love to hear from you."
    />
  );
}
