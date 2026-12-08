
"use client";

import { useState } from "react";

const reviews = [
    {
        name: "Patient Review 1",
        role: "Verified Patient",
        rating: 5,
        message:
            "The clinic experience was very comfortable. The staff were friendly and the doctors explained everything clearly.",
    },
    {
        name: "Patient Review 2",
        role: "Verified Patient",
        rating: 5,
        message:
            "A clean and welcoming clinic. The treatment process was smooth and the team was very supportive.",
    },
    {
        name: "Patient Review 3",
        role: "Verified Patient",
        rating: 5,
        message:
            "Very professional dental care. I had a comfortable experience throughout my visit.",
    },
];

export default function PatientReviews() {
    const [current, setCurrent] = useState(0);

    const nextReview = () => {
        setCurrent((prev) => (prev + 1) % reviews.length);
    };

    const previousReview = () => {
        setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
    };

    return (
        <section
            id="review"
            className="w-full bg-[#fffaf6] py-20 px-5 md:px-12"
        >
            <div className="mx-auto max-w-7xl">

                <div className="mb-12 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#c47c68]">
                        Patient Testimonials
                    </p>

                    <h2 className="text-3xl font-bold text-[#243b4a] md:text-5xl">
                        What Our Patients Say
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                        Real experiences and trusted dental care that make every smile special.
                    </p>
                </div>

                <div className="grid gap-7 md:grid-cols-3">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className={`rounded-2xl border border-[#f0e2dc] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${index === current ? "ring-2 ring-[#c47c68]" : ""
                                }`}
                        >
                            <div className="mb-5 flex gap-1 text-xl text-[#e6a23c]">
                                {Array.from({ length: review.rating }).map((_, i) => (
                                    <span key={i}>★</span>
                                ))}
                            </div>

                            <p className="mb-8 min-h-24 leading-7 text-gray-600">
                                "{review.message}"
                            </p>

                            <div className="border-t border-gray-100 pt-5">
                                <h3 className="font-bold text-[#243b4a]">
                                    {review.name}
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    {review.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 flex items-center justify-center gap-5">
                    <button
                        onClick={previousReview}
                        aria-label="Previous review"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c47c68] text-xl text-[#c47c68] transition hover:bg-[#c47c68] hover:text-white"
                    >
                        ←
                    </button>

                    <span className="text-sm font-medium text-gray-600">
                        {current + 1} / {reviews.length}
                    </span>

                    <button
                        onClick={nextReview}
                        aria-label="Next review"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c47c68] text-xl text-[#c47c68] transition hover:bg-[#c47c68] hover:text-white"
                    >
                        →
                    </button>
                </div>

            </div>
        </section>
    );
}
