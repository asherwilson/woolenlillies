import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Care Guide — Woolenlillies",
  description: "How to keep your handmade pieces soft and lasting for years.",
};

export default function Page() {
  return (
    <PageShell
      title="Care Guide"
      intro="How to keep your handmade pieces soft and lasting for years."
    />
  );
}
