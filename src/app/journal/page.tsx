import type { Metadata } from "next";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Journal — Woolenlillies",
  description:
    "Stories, inspiration, and behind-the-scenes moments from the studio.",
};

export default function Page() {
  return (
    <PageShell
      title="Journal"
      intro="Stories, inspiration, and behind-the-scenes moments from the studio."
    />
  );
}
