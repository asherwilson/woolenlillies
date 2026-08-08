import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Shipping & Returns — Woolenlillies",
  description:
    "How your order gets to you, and what to do if something isn’t quite right.",
};

export default function Page() {
  return (
    <PageShell
      title="Shipping & Returns"
      intro="How your order gets to you, and what to do if something isn’t quite right."
    />
  );
}
