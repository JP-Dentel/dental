"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const EQUIPMENT_SLIDES = [
  {
    src: "/assets/clinic-adult-suite.webp",
    alt: "Sterile adult dental treatment chair and modern rotary unit at JP Dental Care",
    position: "center center",
  },
  {
    src: "/assets/clinic-pediatric-suite.webp",
    alt: "Clean pediatric dental suite equipped with LED lighting and sterile workstation",
    position: "center center",
  },
  {
    src: "/assets/clinic-pediatric-checkup.webp",
    alt: "Clinical dental examination following hospital-grade hygiene and sterilization protocols",
    position: "center 22%",
  },
];

export default function EquipmentShowcaseCard() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % EQUIPMENT_SLIDES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl bg-[#14213D] sm:min-h-[460px] lg:min-h-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {EQUIPMENT_SLIDES.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 38vw"
          className={`object-cover transition-all duration-700 ease-out motion-reduce:transition-none ${
            index === activeIndex
              ? "opacity-100 scale-100 group-hover:scale-105 motion-reduce:group-hover:scale-100"
              : "opacity-0 scale-105 pointer-events-none"
          }`}
          style={{ objectPosition: slide.position }}
        />
      ))}

      {/* Subtle Slide Indicator Dots */}
      <div
        className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-[#14213D]/45 px-2.5 py-1.5 backdrop-blur-xs"
        aria-label="Equipment gallery slides"
      >
        {EQUIPMENT_SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View equipment photo ${index + 1}`}
            aria-pressed={index === activeIndex}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === activeIndex
                ? "w-5 bg-white"
                : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Bottom Readability Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(20, 33, 61, 0) 50%, rgba(20, 33, 61, 0.72) 76%, rgba(20, 33, 61, 0.94) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-start p-6 sm:p-7">
        <h3 className="max-w-70 font-heading text-[22px] font-bold leading-[1.2] text-white sm:text-2xl">
          Modern Dental Equipment &amp; Hygiene
        </h3>

        <Link
          href="/#contact-us"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F45B20] px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#df4d15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          <span>Schedule a Clinic Visit</span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <path d="M4.5 11.5 11.5 4.5" />
            <path d="M5.5 4.5h6v6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
