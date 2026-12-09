
"use client";

import { useRef } from "react";

const clinicPhotos = [
    {
        src: "/assets/clinic-1.jpg",
        title: "Our Dental Clinic",
    },
    {
        src: "/assets/clinic-2.jpg",
        title: "Clinic Interior",
    },
    {
        src: "/assets/clinic-3.jpg",
        title: "Modern Dental Care",
    },
    {
        src: "/assets/clinic-4.jpg",
        title: "Treatment Room",
    },
    {
        src: "/assets/clinic-5.jpg",
        title: "Patient Care",
    },
];

export default function ClinicGallery() {
    const galleryRef = useRef<HTMLDivElement>(null);

    const moveGallery = (direction: "left" | "right") => {
        if (!galleryRef.current) return;

        galleryRef.current.scrollBy({
            left: direction === "right" ? 400 : -400,
            behavior: "smooth",
        });
    };

    return (
        <section
            id="gallery"
            className="w-full scroll-mt-24 bg-[#f1f9fa] px-5 py-16"
        >
            <div className="mx-auto max-w-[1380px]">
                <div className="mb-10 text-center">
                    <span className="text-sm font-bold uppercase tracking-[3px] text-[#16A34A]">
                        Our Clinic
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-[#102A43] md:text-4xl">
                        Explore Our Dental Clinic
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#4f647a] md:text-base">
                        Take a look at our clinic and the comfortable environment
                        we have created for every smile.
                    </p>
                </div>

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

                <div
                    ref={galleryRef}
                    className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5"
                    style={{ scrollbarWidth: "thin" }}
                >
                    {clinicPhotos.map((photo, index) => (
                        <article
                            key={photo.src}
                            className="group w-[85%] shrink-0 snap-center overflow-hidden rounded-2xl border border-[#16A34A]/15 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[48%] lg:w-[32%]"
                        >
                            <div className="aspect-[3/2] overflow-hidden bg-[#e5f6f0]">
                                <img
                                    src={photo.src}
                                    alt={photo.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="text-lg font-bold text-[#102A43]">
                                    {photo.title}
                                </h3>
                                <p className="mt-1 text-sm text-[#4f647a]">
                                    JP Dental Care
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="mt-3 text-center text-xs text-[#4f647a]">
                    Swipe or use the arrows to explore our clinic photos.
                </p>
            </div>
        </section>
    );
}
