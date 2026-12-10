
"use client";

import { useEffect, useRef } from "react";

const clinicPhotos = [
    { src: "/assets/clinic-1.jpg", title: "Our Dental Clinic" },
    { src: "/assets/clinic-2.jpg", title: "Clinic Interior" },
    { src: "/assets/clinic-3.jpg", title: "Modern Dental Care" },
    { src: "/assets/clinic-4.jpg", title: "Treatment Room" },
    { src: "/assets/clinic-5.jpg", title: "Patient Care" },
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

                if (
                    Math.abs(positionRef.current) >=
                    gallery.scrollWidth / 2
                ) {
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
            className="w-full scroll-mt-24 bg-[#f1f9fa] px-5 pt-16 pb-8"
        >
            <div className="mx-auto max-w-[1380px]">

                {/* Gallery Heading */}
                <div className="mb-10 text-center">
                    <span className="gallery-label inline-block text-sm font-bold uppercase tracking-[3px] text-[#16A34A]">
                        Our Clinic
                    </span>

                    <h2 className="gallery-heading mt-3 text-3xl font-bold text-[#102A43] md:text-4xl">
                        Explore Our Dental Clinic
                    </h2>

                    <p className="gallery-description mx-auto mt-4 max-w-2xl text-sm font-semibold leading-7 text-[#4f647a] md:text-base">
                        Take a look at our clinic and the comfortable environment
                        we have created for every smile.
                    </p>
                </div>

                {/* Navigation Arrows */}
                <div className="mb-5 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => moveGallery("left")}
                        aria-label="Previous clinic photos"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#102A43] text-2xl text-white transition hover:bg-[#16A34A]"
                    >
                        ‹
                    </button>

                    <button
                        type="button"
                        onClick={() => moveGallery("right")}
                        aria-label="Next clinic photos"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#102A43] text-2xl text-white transition hover:bg-[#16A34A]"
                    >
                        ›
                    </button>
                </div>

                {/* Automatic Sliding Gallery */}
                <div
                    ref={galleryRef}
                    onMouseEnter={() => (pausedRef.current = true)}
                    onMouseLeave={() => (pausedRef.current = false)}
                    onTouchStart={() => (pausedRef.current = true)}
                    onTouchEnd={() => (pausedRef.current = false)}
                    onScroll={() => {
                        if (galleryRef.current) {
                            positionRef.current =
                                -galleryRef.current.scrollLeft;
                        }
                    }}
                    className="flex gap-5 overflow-x-auto pb-5 cursor-grab active:cursor-grabbing select-none"
                    style={{
                        scrollbarWidth: "none",
                        WebkitOverflowScrolling: "touch",
                        touchAction: "pan-x",
                    }}
                >
                    {repeatedPhotos.map((photo, index) => (
                        <article
                            key={`${photo.src}-${index}`}
                            className="group w-[85%] shrink-0 overflow-hidden rounded-2xl border border-[#16A34A]/15 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[48%] lg:w-[32%]"
                        >
                            <div className="aspect-[3/2] overflow-hidden bg-[#e5f6f0]">
                                <img
                                    src={photo.src}
                                    alt={photo.title}
                                    draggable={false}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="text-lg font-bold text-[#102A43]">
                                    {photo.title}
                                </h3>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="mt-2 text-center text-xs font-semibold text-[#4f647a]">

                </p>
            </div>

            {/* Heading Animations */}
            <style jsx>{`
                .gallery-label {
                    animation: fadeDown 0.8s ease both;
                }

                .gallery-heading {
                    animation: slideUp 0.9s ease 0.2s both;
                }

                .gallery-description {
                    animation: slideUp 0.9s ease 0.4s both;
                }

                @keyframes fadeDown {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(25px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </section>
    );
}
