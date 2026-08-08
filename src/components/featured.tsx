import Image from "next/image";
import Link from "next/link";
import Button from "@/components/button";

const collections = [
  {
    image: "/images/image-1.jpg",
    title: "Willow Cottage Scarf",
    description:
      "Lightweight, breathable, and perfect for adding warmth and texture to any room.",
  },
  {
    image: "/images/image-2.jpg",
    title: "Forest Bloom Knit",
    description:
      "Made with premium fibres for everyday comfort and effortless style.",
  },
  {
    image: "/images/image-3.jpg",
    title: "Woodland Wool Blanket",
    description:
      "A luxuriously soft handmade wool blanket designed for cozy evenings and timeless comfort.",
  },
  {
    image: "/images/image-4.jpg",
    title: "Sage Meadow Throw",
    description:
      "Lightweight, breathable, and perfect for adding warmth and texture to any room.",
  },
];

export default function Featured() {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="dm-serif-display text-3xl text-[#3C3C3B] sm:text-4xl lg:text-5xl">
          Featured Collections
        </h2>

        <p className="mt-5 text-base font-normal leading-relaxed text-[#3C3C3B] sm:mt-6 sm:text-lg">
          Explore handcrafted pieces thoughtfully created with quality
          materials, timeless designs, and a love for cozy, everyday living.
        </p>
      </div>

      {/* 2 x 2 — cards stretch to the tallest in their row, so no elongation. */}
      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 md:mt-14 md:gap-8">
        {collections.map((collection) => (
          <article
            key={collection.title}
            className="group flex h-full flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col bg-[#A8B89A] px-6 py-7 md:px-7 md:py-8">
              <h3 className="dm-serif-display text-xl text-[#F4EFE8] sm:text-2xl">
                {collection.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#F4EFE8]">
                {collection.description}
              </p>

              <Link
                href="/collections"
                className="mt-6 inline-flex w-full items-center justify-center bg-[#8B987F] px-5 py-3 text-sm font-medium text-[#F4EFE8] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EFE8]"
              >
                Shop Now
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center md:mt-14">
        <Button
          href="/collections"
          variant="primary"
          className="w-full sm:w-auto"
        >
          View All Collections
        </Button>
      </div>
    </section>
  );
}
