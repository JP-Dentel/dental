"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

const clinicPhotos = [
  { src: "/assets/clinic-1.jpg", title: "Kid-Friendly Lounge" },
  { src: "/assets/clinic-2.jpg", title: "Pediatric Play Zone" },
  { src: "/assets/clinic-3.jpg", title: "Reception & Waiting Area" },
  { src: "/assets/clinic-4.jpg", title: "Sterile Treatment Room" },
  { src: "/assets/clinic-5.jpg", title: "Pediatric Dental Suite" },
];

export default function ClinicGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const positionRef = useRef(0);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    let frameId = 0;
    let previousTime = 0;

    const animate = (time: number) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min(time - previousTime, 40);
      previousTime = time;

      if (!pausedRef.current) {
        positionRef.current -= delta * 0.035;

        if (Math.abs(positionRef.current) >= gallery.scrollWidth / 2) {
          positionRef.current = 0;
        }

        gallery.scrollLeft = -positionRef.current;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, []);

  const moveGallery = (direction: "left" | "right") => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.scrollBy({
      left: direction === "right" ? 350 : -350,
      behavior: "smooth",
    });
  };

  const repeatedPhotos = [...clinicPhotos, ...clinicPhotos];

  return (
    <section
      id="gallery"
      className="w-full scroll-mt-24 bg-[#ffffff] px-5 py-16"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Gallery Heading */}
        <Reveal className="mb-8 text-center">
          <span className="jp-sec-eyebrow">OUR CLINIC</span>
          <h2 className="jp-sec-title">Explore Our Dental Clinic</h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Take a look inside our clinic and the calm, hygienic environment we
            have created for children and families.
          </p>
        </Reveal>

        {/* Navigation Arrows */}
        <div className="mb-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => moveGallery("left")}
            aria-label="Previous clinic photos"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C2947] text-xl text-white transition hover:bg-[#0c8696]"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={() => moveGallery("right")}
            aria-label="Next clinic photos"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C2947] text-xl text-white transition hover:bg-[#0c8696]"
          >
            ›
          </button>
        </div>

        {/* Automatic Sliding Gallery */}
        <Reveal variant="up" delayMs={100}>
          <div
            ref={galleryRef}
            onMouseEnter={() => (pausedRef.current = true)}
            onMouseLeave={() => (pausedRef.current = false)}
            onTouchStart={() => (pausedRef.current = true)}
            onTouchEnd={() => (pausedRef.current = false)}
            onScroll={() => {
              if (galleryRef.current) {
                positionRef.current = -galleryRef.current.scrollLeft;
              }
            }}
            className="flex cursor-grab select-none gap-5 overflow-x-auto pb-4 active:cursor-grabbing"
            style={{
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
              touchAction: "pan-x",
            }}
          >
            {repeatedPhotos.map((photo, index) => (
              <article
                key={`${photo.src}-${index}`}
                className="group w-[85%] shrink-0 overflow-hidden rounded-2xl border border-[#1C2947]/10 bg-[#f4f9fb] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[48%] lg:w-[32%]"
              >
                <div className="aspect-[3/2] overflow-hidden bg-[#e8f5f7]">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    width={900}
                    height={600}
                    draggable={false}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-base font-bold text-[#1C2947]">
                    {photo.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
