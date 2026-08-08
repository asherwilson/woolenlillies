import Image from "next/image";
import Button from "@/components/button";

/**
 * Spans are shared between the 2-column mobile grid and the 4-column desktop
 * grid: on mobile the wide tiles fill the row, on desktop they form the bento.
 */
const moments = [
  {
    image: "/images/image-1.jpg",
    className: "col-span-2 row-span-2",
    sizes: "(max-width: 768px) 100vw, 50vw",
    alt: "Woolenlillies creative process",
  },
  {
    image: "/images/image-2.jpg",
    className: "col-span-1 row-span-1 md:col-span-2",
    sizes: "(max-width: 768px) 50vw, 50vw",
    alt: "Handmade materials",
  },
  {
    image: "/images/image-3.jpg",
    className: "col-span-1 row-span-1",
    sizes: "(max-width: 768px) 50vw, 25vw",
    alt: "Handcrafted fibre work",
  },
  {
    image: "/images/image-4.jpg",
    className: "col-span-2 row-span-1 md:col-span-1",
    sizes: "(max-width: 768px) 100vw, 25vw",
    alt: "Woolenlillies creations",
  },
];

export default function Moments() {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="dm-serif-display text-3xl text-[#3C3C3B] sm:text-4xl lg:text-5xl">
          Moments Worth Sharing
        </h2>

        <p className="mt-5 text-base leading-relaxed text-[#3C3C3B] sm:mt-6 sm:text-lg">
          A glimpse behind Woolenlillies — from the creative process and
          materials that inspire each piece to the quiet moments that happen
          along the way.
        </p>
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-6xl auto-rows-[38vw] grid-cols-2 gap-3 sm:auto-rows-[30vw] sm:gap-4 md:mt-16 md:auto-rows-[15rem] md:grid-cols-4 lg:auto-rows-[17rem]">
        {moments.map((moment) => (
          <div
            key={moment.image}
            className={`group relative overflow-hidden ${moment.className}`}
          >
            <Image
              src={moment.image}
              alt={moment.alt}
              fill
              sizes={moment.sizes}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center md:mt-12">
        <Button href="/gallery" variant="primary" className="w-full sm:w-auto">
          View Full Gallery
        </Button>
      </div>
    </section>
  );
}
