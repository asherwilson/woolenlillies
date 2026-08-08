import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Gallery — Woolenlillies",
  description:
    "A closer look at the process, the materials, and the finished pieces.",
};

export default function Page() {
  return (
    <PageShell
      title="Gallery"
      intro="A closer look at the process, the materials, and the finished pieces."
    />
  );
}
