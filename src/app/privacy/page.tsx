import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Privacy — Woolenlillies",
  description:
    "What information is collected when you visit or order, and how it’s used.",
};

export default function Page() {
  return (
    <PageShell
      title="Privacy"
      intro="What information is collected when you visit or order, and how it’s used."
    />
  );
}
