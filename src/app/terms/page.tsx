import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Terms — Woolenlillies",
  description: "The terms that apply when you shop with Woolenlillies.",
};

export default function Page() {
  return (
    <PageShell
      title="Terms"
      intro="The terms that apply when you shop with Woolenlillies."
    />
  );
}
