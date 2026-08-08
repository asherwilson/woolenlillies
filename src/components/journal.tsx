import Image from "next/image";
import Button from "@/components/button";

const articles = [
  {
    image: "/images/image-1.jpg",
    title: "Choosing the Perfect Yarn",
    description:
      "The fibres you choose can completely change the feel of a finished project.",
  },
  {
    image: "/images/image-2.jpg",
    title: "Autumn Inspirations",
    description: "How changing seasons influence every new collection.",
  },
  {
    image: "/images/image-3.jpg",
    title: "A Day in the Studio",
    description: "A look behind the scenes of handcrafted creations.",
  },
];

export default function Journal() {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="dm-serif-display text-3xl text-[#3C3C3B] sm:text-4xl lg:text-5xl">
          From The Journal
        </h2>

        <p className="mt-5 text-base leading-relaxed text-[#3C3C3B] sm:mt-6 sm:text-lg">
          Stories, inspiration, and behind-the-scenes moments from my creative
          journey, along with tips and ideas for fellow makers.
        </p>
      </div>

      <div className="mx-auto mt-14 max-w-7xl space-y-16 md:mt-20 md:space-y-24">
        {articles.map((article, index) => (
          <article
            key={article.title}
            className={`group flex flex-col items-center gap-8 md:flex-row md:gap-12 ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="relative aspect-[4/3] w-full max-w-xl overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 576px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="w-full max-w-xl text-left">
              <h3 className="dm-serif-display text-2xl text-[#3C3C3B] sm:text-3xl lg:text-4xl">
                {article.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#3C3C3B] sm:mt-5 sm:text-lg">
                {article.description}
              </p>

              <div className="mt-6 sm:mt-8">
                <Button
                  href="/journal"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  Read Article
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
