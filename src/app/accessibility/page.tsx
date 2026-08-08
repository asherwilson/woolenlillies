import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Accessibility — Woolenlillies",
  description: "My commitment to keeping this shop usable for everyone.",
};

export default function Page() {
  return (
    <PageShell
      title="Accessibility"
      intro="My commitment to keeping this shop usable for everyone."
    />
  );
}
