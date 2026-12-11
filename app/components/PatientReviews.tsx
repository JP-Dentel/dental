"use client";

import { useState } from "react";
import Reveal from "./Reveal";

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
      className="w-full scroll-mt-24 bg-[#f4f9fb] px-5 py-16 md:px-10"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal className="mb-10 text-center">
          <span className="jp-sec-eyebrow">PATIENT TESTIMONIALS</span>
          <h2 className="jp-sec-title">What Our Patients Say</h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Real experiences and trusted dental care that make every smile feel
            valued and confident.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delayMs={index * 90}>
              <article
                className={`flex h-full flex-col justify-between rounded-[24px] border bg-white p-7 shadow-[0_8px_24px_rgba(28,41,71,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(28,41,71,0.1)] ${
                  index === current
                    ? "border-[#648430] ring-2 ring-[#648430]/25"
                    : "border-[#1C2947]/10"
                }`}
              >
                <div>
                  <div className="mb-4 flex gap-1 text-lg text-[#f59e0b]">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i} aria-hidden="true">
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="text-[15px] leading-7 text-[#4f647a]">
                    &ldquo;{review.message}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1C2947]/8 pt-4">
                  <h3 className="text-base font-extrabold text-[#111111]">
                    {review.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#648430]">
                    {review.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-9 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={previousReview}
            aria-label="Previous review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C2947]/20 bg-white text-lg font-bold text-[#111111] transition hover:border-[#648430] hover:bg-[#648430] hover:text-white"
          >
            ←
          </button>

          <span className="text-sm font-bold text-[#111111]">
            {current + 1} / {reviews.length}
          </span>

          <button
            type="button"
            onClick={nextReview}
            aria-label="Next review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C2947]/20 bg-white text-lg font-bold text-[#111111] transition hover:border-[#648430] hover:bg-[#648430] hover:text-white"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
