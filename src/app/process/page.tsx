import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Process — Woolenlillies",
  description: "From fibre to finished piece, made slowly and by hand.",
};

export default function Page() {
  return (
    <PageShell
      title="Process"
      intro="From fibre to finished piece, made slowly and by hand."
    />
  );
}
