import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "New Arrivals — Woolenlillies",
  description:
    "The newest pieces to come off the needles, added as they’re finished.",
};

export default function Page() {
  return (
    <PageShell
      title="New Arrivals"
      intro="The newest pieces to come off the needles, added as they’re finished."
    />
  );
}
