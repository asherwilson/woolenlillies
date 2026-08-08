import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Collections — Woolenlillies",
  description:
    "Handcrafted pieces made in small batches, from cozy knits to seasonal gifts.",
};

export default function Page() {
  return (
    <PageShell
      title="Collections"
      intro="Handcrafted pieces made in small batches, from cozy knits to seasonal gifts."
    />
  );
}
