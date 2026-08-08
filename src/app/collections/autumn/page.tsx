import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Autumn Collection — Woolenlillies",
  description:
    "Inspired by changing seasons, cozy evenings, and the beauty of handmade craftsmanship.",
};

export default function Page() {
  return (
    <PageShell
      title="Autumn Collection"
      intro="Inspired by changing seasons, cozy evenings, and the beauty of handmade craftsmanship."
    />
  );
}
