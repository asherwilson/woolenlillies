import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Gift Cards — Woolenlillies",
  description: "Let them choose their own handmade favourite.",
};

export default function Page() {
  return (
    <PageShell
      title="Gift Cards"
      intro="Let them choose their own handmade favourite."
    />
  );
}
