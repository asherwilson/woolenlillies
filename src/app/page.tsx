import Bio from "@/components/bio";
import CTA from "@/components/cta";
import Featured from "@/components/featured";
import Hero from "@/components/hero";
import Journal from "@/components/journal";
import Moments from "@/components/moments";

export default function Home() {
  return (
    <>
      <section className="h-hero overflow-hidden">
        <Hero />
      </section>

      <Bio />

      <Featured />

      <Moments />

      <Journal />

      <CTA />
    </>
  );
}
