import Button from "@/components/button";

export default function Bio() {
  return (
    <section className="grid grid-cols-1 items-center gap-12 px-6 py-16 sm:px-8 sm:py-20 md:min-h-screen md:grid-cols-2 md:gap-14 md:px-12 md:py-24 lg:px-16">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="dm-serif-display text-3xl text-[#3C3C3B] sm:text-4xl lg:text-5xl">
          Alicia Wilson
        </h2>

        <p className="mt-4 text-base font-medium text-[#665F57] sm:text-lg">
          Maker • Fibre Artist • Founder of Woolenlillies
        </p>

        <div className="mt-8 space-y-6 text-left text-base leading-relaxed text-[#3C3C3B] md:mt-10 md:text-lg">
          <p>
            Creating by hand has always been more than a hobby for me, it’s a
            way to slow down, express creativity, and share something meaningful
            with others. Every piece I make is crafted with care, using
            thoughtfully chosen materials and attention to the little details
            that make handmade work so special.
          </p>

          <p>
            Nature, the changing seasons, and the simple comforts of home
            inspire every collection I create. Whether it’s a cozy knit, a
            carefully prepared kit, or a one-of-a-kind handmade piece, my hope
            is that each creation brings warmth, comfort, and a little joy into
            your everyday life.
          </p>
        </div>

        <div className="mt-8 md:mt-10">
          <Button
            href="/my-story"
            variant="primary"
            className="w-full sm:w-auto"
          >
            Read My Story
          </Button>
        </div>
      </div>

      <div className="flex h-full items-center justify-center">
        <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden bg-[#A8B89A] lg:max-w-lg">
          {/* Alicia image placeholder */}
        </div>
      </div>
    </section>
  );
}
