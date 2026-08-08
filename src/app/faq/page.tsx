import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "FAQ — Woolenlillies",
  description: "Answers to the questions I’m asked most often.",
};

export default function Page() {
  return (
    <PageShell
      title="FAQ"
      intro="Answers to the questions I’m asked most often."
    />
  );
}
