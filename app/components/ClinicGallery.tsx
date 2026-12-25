"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

const FEATURED_KIDS_ZONES = [
  { src: "/assets/clinic-kids-lounge.webp", title: "Kid-Friendly Lounge" },
  { src: "/assets/clinic-pediatric-play-zone.webp", title: "Pediatric Play Zone" },
];

const SCROLL_PHOTOS = [
  {
    src: "/assets/clinic-reception-area.webp",
    title: "Reception & Waiting Area",
  },
  {
    src: "/assets/clinic-adult-suite.webp",
    title: "Adult dental suite",
  },
  {
    src: "/assets/clinic-kids-play-zone.webp",
    title: "Kids Play Zone",
  },
  {
    src: "/assets/clinic-pediatric-suite.webp",
    title: "Pediatric Dental Suite",
  },
  {
    src: "/assets/clinic-pediatric-checkup.webp",
    title: "Pediatric Dental Check-up",
  },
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

  // Repeat photos for continuous infinite scrolling
  const repeatedPhotos = [
    ...SCROLL_PHOTOS,
    ...SCROLL_PHOTOS,
    ...SCROLL_PHOTOS,
    ...SCROLL_PHOTOS,
  ];

  return (
    <section
      id="gallery"
      className="w-full scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#ede7fc] via-[#e4dbfa] to-[#dad0f8] py-10"
    >
      <div className="mx-auto max-w-[1180px] px-5">

        {/* Gallery Heading */}

        <Reveal className="mb-6 text-center">
          <h2 className="jp-sec-title">
            <span aria-hidden="true" className="mr-2">
              🏥
            </span>
            Explore Our Dental Clinic
          </h2>

          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Take a look inside our clinic and the calm, hygienic environment we
            have created for children and families.
          </p>
        </Reveal>

        {/* Centered Permanent 2 Featured Kids Lounge & Play Zone Photos */}

        <Reveal variant="scale" delayMs={80}>
          <div className="mx-auto mb-7 grid max-w-[940px] grid-cols-1 gap-5 sm:grid-cols-2">

            {FEATURED_KIDS_ZONES.map((space) => (
              <article
                key={space.src}
                className="overflow-hidden rounded-[10px] border border-[#1C2947]/10 bg-white shadow-[0_10px_28px_rgba(28,41,71,0.07)]"
              >
                <div className="relative h-[215px] w-full overflow-hidden bg-[#e8f5f7] sm:h-[235px]">

                  <Image
                    src={space.src}
                    alt={space.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 460px"
                    className="object-cover"
                  />

                </div>
              </article>
            ))}

          </div>
        </Reveal>
      </div>

      {/* Full-Width Automatic Sliding Gallery */}

      <Reveal variant="scale" delayMs={130}>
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
          className="flex w-full cursor-grab select-none gap-5 overflow-x-auto px-4 pb-2 active:cursor-grabbing sm:px-6"
          style={{
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
            touchAction: "pan-x",
          }}
        >

          {repeatedPhotos.map((photo, index) => (
            <article
              key={`${photo.src}-${index}`}
              className="w-[310px] shrink-0 overflow-hidden rounded-[10px] border border-[#1C2947]/10 bg-white shadow-sm sm:w-[350px]"
            >
              <div className="relative h-[200px] w-full overflow-hidden bg-[#e8f5f7] sm:h-[215px]">

                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="360px"
                  draggable={false}
                  className="object-cover"
                />

              </div>

              <div className="px-4 py-2.5">
                <h3 className="text-sm font-bold text-[#111111]">
                  {photo.title}
                </h3>
              </div>
            </article>
          ))}

        </div>
      </Reveal>
    </section>
  );
}