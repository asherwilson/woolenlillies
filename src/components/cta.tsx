import Button from "@/components/button";

export default function CTA() {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center bg-[#A8B89A] px-6 py-14 text-center sm:px-8 sm:py-16 md:px-16 md:py-20">
        <h2 className="dm-serif-display text-3xl text-[#F4EFE8] sm:text-4xl lg:text-5xl">
          Autumn Collection
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F4EFE8] sm:mt-6 sm:text-lg">
          Inspired by changing seasons, cozy evenings, and the beauty of
          handmade craftsmanship.
        </p>

        <div className="mt-7 w-full sm:mt-8 sm:w-auto">
          <Button
            href="/collections/autumn"
            variant="card"
            className="w-full sm:w-auto"
          >
            Explore Collection
          </Button>
        </div>
      </div>
    </section>
  );
}
