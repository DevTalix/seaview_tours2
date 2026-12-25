"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type HeroSlide = {
  imageSrc: string;
  alt: string;
  overline?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

const SLIDES: HeroSlide[] = [
  {
    imageSrc: "/hero/slide-1.jpg",
    alt: "Uganda safari landscape with wildlife — Sea View Tours",
    overline: "Tours & Travel",
    title: "Discover Uganda's Wild Beauty",
    subtitle:
      "Unforgettable safaris to Bwindi, Murchison Falls, Queen Elizabeth and beyond — planned with care.",
    primaryCta: { label: "Explore Tours", href: "/tours" },
    secondaryCta: { label: "Request a Quote", href: "/request-quote" },
  },
  {
    imageSrc: "/hero/slide-2.jpg",
    alt: "Executive car for hire in Kampala — Sea View Tours",
    overline: "Car Hire",
    title: "Reliable Car Hire Across Uganda",
    subtitle:
      "Executive vans, 4x4 SUVs and safari vehicles — Self-Drive or With Driver, transparent USD/UGX pricing.",
    primaryCta: { label: "View Fleet", href: "/fleet" },
    secondaryCta: { label: "Book Now", href: "/bookings" },
  },
  {
    imageSrc: "/hero/slide-3.jpg",
    alt: "Safari van and 4x4 fleet — Sea View Tours",
    overline: "Our Fleet",
    title: "Well-Maintained Vehicles for Every Journey",
    subtitle:
      "From Toyota Alphard to Landcruiser Prado and pop-up roof safari vans — ready for business or adventure.",
    primaryCta: { label: "Explore Fleet", href: "/fleet" },
    secondaryCta: { label: "Our Services", href: "/services" },
  },
  {
    imageSrc: "/hero/slide-4.jpg",
    alt: "Travel document processing assistance — Sea View Tours",
    overline: "Travel Document Processing",
    title: "Smooth Travel Preparation Support",
    subtitle:
      "We assist with travel document processing and preparation so your journey starts stress-free.",
    primaryCta: { label: "Our Services", href: "/services" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },
  {
    imageSrc: "/hero/slide-5.jpg",
    alt: "Airport transfer vehicle in Kampala — Sea View Tours",
    overline: "Airport Transfers",
    title: "24/7 Airport Pick-ups & Drop-offs",
    subtitle:
      "Meet-and-greet service with private air-conditioned vehicles and professional drivers.",
    primaryCta: { label: "Book Transfer", href: "/services" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },
  {
    imageSrc: "/hero/slide-6.jpg",
    alt: "Custom Uganda tour experience — Sea View Tours",
    overline: "Tailored Journeys",
    title: "Custom Tours Built Around You",
    subtitle:
      "Tell us your dream trip and we will craft the itinerary, vehicle and guide to match.",
    primaryCta: { label: "Request a Quote", href: "/request-quote" },
    secondaryCta: { label: "View Tours", href: "/tours" },
  },
];

export function Hero({ intervalMs = 5500 }: { intervalMs?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, intervalMs);
    return () => clearInterval(timer);
  }, [paused, next, intervalMs]);

  const current = SLIDES[index];

  return (
    <section
      className="relative flex min-h-[520px] items-center overflow-hidden md:min-h-[620px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Hero slideshow"
    >
      {SLIDES.map((slide, i) => (
        <div
          key={slide.imageSrc}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            i === index ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={slide.imageSrc}
            alt={slide.alt}
            fill
            priority={i === 0}
            unoptimized
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-deep-slate/90 via-deep-slate/70 to-deep-slate/25" />

      <div className="site-container relative z-10 w-full py-16">
        <div key={index} className="max-w-2xl animate-[fadeIn_0.7s_ease]">
          {current.overline && (
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">
              {current.overline}
            </p>
          )}
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.15] tracking-tight text-white md:text-6xl">
            {current.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 md:text-lg">
            {current.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {current.primaryCta && (
              <Link href={current.primaryCta.href} className="btn-primary-orange">
                {current.primaryCta.label}
              </Link>
            )}
            {current.secondaryCta && (
              <Link
                href={current.secondaryCta.href}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                {current.secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30 md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30 md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.imageSrc}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-8 bg-action-orange" : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}