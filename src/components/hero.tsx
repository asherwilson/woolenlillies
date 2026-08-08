"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "@/components/button";

const slides = [
  {
    image: "/images/image-1.jpg",
    title: (
      <>
        Handcrafted with care,
        <br className="hidden sm:inline" /> inspired by nature.
      </>
    ),
    body: "Each piece begins with quality fibres, thoughtful design, and a love for creating timeless handmade goods that bring warmth and comfort into everyday life.",
  },
  {
    image: "/images/image-2.jpg",
    title: (
      <>
        Every Stitch Has
        <br className="hidden sm:inline" /> a Story.
      </>
    ),
    body: "From selecting the perfect yarn to the final finishing touches, every creation is made slowly, intentionally, and by hand.",
  },
  {
    image: "/images/image-3.jpg",
    title: (
      <>
        Made to Be Loved for
        <br className="hidden sm:inline" /> Years.
      </>
    ),
    body: "Discover handcrafted pieces, unique gifts, and seasonal collections created to be treasured through every season.",
  },
  {
    image: "/images/image-4.jpg",
    title: (
      <>
        Inspired by Forests,
        <br className="hidden sm:inline" /> Fields, and Home.
      </>
    ),
    body: "Natural colours, cozy textures, and quiet moments inspire every collection, bringing a little piece of nature into your home.",
  },
  {
    image: "/images/image-5.jpg",
    title: (
      <>
        Crafted for Every Cozy
        <br className="hidden sm:inline" /> Moment.
      </>
    ),
    body: "Whether you're finding the perfect gift or adding something special to your own collection, thank you for supporting handmade craftsmanship.",
  },
];

/** The first slide is repeated at the end so the loop back to it is seamless. */
const infiniteSlides = [...slides, slides[0]].map((slide, index) => ({
  ...slide,
  id: `${slide.image}-${index}`,
}));

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [transition, setTransition] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => prev + 1);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentSlide === slides.length) {
      const timeout = setTimeout(() => {
        setTransition(false);
        setCurrentSlide(0);
      }, 1200);

      return () => clearTimeout(timeout);
    }
  }, [currentSlide]);

  useEffect(() => {
    if (!transition) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransition(true);
        });
      });
    }
  }, [transition]);

  const currentContent = slides[currentSlide] ?? slides[0];

  return (
    <section className="grid h-full grid-cols-1 grid-rows-[42%_1fr] sm:grid-rows-[46%_1fr] md:grid-cols-2 md:grid-rows-1">
      <div className="relative min-h-0 overflow-hidden">
        <div
          className={`absolute inset-0 ${
            transition
              ? "transition-transform duration-[1200ms] ease-in-out"
              : ""
          }`}
          style={{
            transform: `translateY(-${currentSlide * 100}%)`,
          }}
        >
          {infiniteSlides.map((slide, index) => (
            <div key={slide.id} className="relative h-full w-full">
              <Image
                src={slide.image}
                alt="Woolenlillies creation"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
        </div>
      </div>

      {/* overflow-y-auto is a safety valve on very short phones; normally unused. */}
      <div className="flex min-h-0 items-center overflow-y-auto px-6 py-6 sm:px-8 sm:py-8 md:overflow-hidden md:px-12 md:py-0 lg:px-16">
        <div className="w-full max-w-2xl">
          {/* Keyed on the slide so only the copy replays the entrance animation. */}
          <div key={currentSlide}>
            <h1
              className="animate-content-rise text-2xl font-medium leading-tight text-[#3C3C3B] sm:text-4xl lg:text-5xl"
              style={{ "--delay": "80ms" } as React.CSSProperties}
            >
              {currentContent.title}
            </h1>

            <p
              className="animate-content-rise mt-3 max-w-lg text-sm font-normal leading-relaxed text-[#3C3C3B] sm:mt-6 sm:text-base md:text-lg"
              style={{ "--delay": "260ms" } as React.CSSProperties}
            >
              {currentContent.body}
            </p>
          </div>

          {/* Identical on every slide, so it mounts once and never re-animates. */}
          <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <Button
              href="/collections"
              variant="primary"
              className="w-full sm:w-auto"
            >
              Shop Collection
            </Button>

            <Button
              href="/my-story"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              My Story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
