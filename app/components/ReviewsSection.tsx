"use client";

import React, { useState, useEffect, useCallback } from "react";
import "./ReviewsSection.css";

/* Google Reviews Link */

const GOOGLE_REVIEW_URL =
  "https://www.google.com/maps/place/JP+Dental+Care/@11.1107436,78.0071006,17z/data=!4m18!1m9!3m8!1s0x3babd5991136ad13:0x17b24edccd9a891e!2sJP+Dental+Care!8m2!3d11.1107436!4d78.0071006!9m1!1b1!16s%2Fg%2F11z_w8409y!3m7!1s0x3babd5991136ad13:0x17b24edccd9a891e!8m2!3d11.1107436!4d78.0071006!9m1!1b1!16s%2Fg%2F11z_w8409y?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D";

interface PatientReview {
  id: string;
  name: string;
  initials: string;
  relation: string;
  treatment: string;
  rating: number;
  date: string;
  quote: string;
  avatarTone: "navy" | "teal" | "mint" | "violet";
}

/* Original Patient Reviews */

const REVIEWS: PatientReview[] = [
  {
    id: "rev-1",
    name: "Priya Karthikeyan",
    initials: "PK",
    relation: "Parent of 5-year-old",
    treatment: "Pediatric Checkup",
    rating: 5,
    date: "2 weeks ago",
    quote:
      "My daughter used to be terrified of dental clinics, but the doctor explained every step playfully and calmly. She walked out smiling and excited for her next checkup.",
    avatarTone: "teal",
  },
  {
    id: "rev-2",
    name: "Aravind Subramanian",
    initials: "AS",
    relation: "Family Patient",
    treatment: "Preventive Care",
    rating: 5,
    date: "1 month ago",
    quote:
      "Spotlessly clean clinic with zero wait time. They took the time to show us X-rays clearly and suggested only what was genuinely needed for our whole family.",
    avatarTone: "navy",
  },
  {
    id: "rev-3",
    name: "Meenakshi Sundaram",
    initials: "MS",
    relation: "Parent of 8-year-old",
    treatment: "Painless Filling",
    rating: 5,
    date: "1 month ago",
    quote:
      "Our son needed a cavity filling and did not feel a single pinch. The patience, gentle hand, and warm reassurance made all the difference for both of us.",
    avatarTone: "violet",
  },
  {
    id: "rev-4",
    name: "Vigneshwaran R.",
    initials: "VR",
    relation: "Adult Care",
    treatment: "Root Canal & Crown",
    rating: 5,
    date: "2 months ago",
    quote:
      "Had a completely pain-free root canal experience. Everything from diagnosis to aftercare instructions was transparent, polite, and reassuring.",
    avatarTone: "mint",
  },
  {
    id: "rev-5",
    name: "Divya Narayanan",
    initials: "DN",
    relation: "Parent of Twins",
    treatment: "Kids Preventive Sealants",
    rating: 5,
    date: "2 months ago",
    quote:
      "The clinic feels so welcoming for kids. Both of my twins sat comfortably for their preventive sealants and learned proper brushing habits without any fuss.",
    avatarTone: "teal",
  },
  {
    id: "rev-6",
    name: "Lakshmi Balasubramanian",
    initials: "LB",
    relation: "Senior Patient",
    treatment: "Dental Restoration",
    rating: 5,
    date: "3 months ago",
    quote:
      "Truly caring doctors who listen patiently to seniors. My restoration fits naturally and comfortably, and the follow-up care has been wonderful.",
    avatarTone: "navy",
  },
];

/* Individual Patient Review Stars */

function StarRow({ rating }: { rating: number }) {
  return (
    <div
      className="jp-review-stars"
      aria-label={`${rating} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          className={`jp-review-star ${
            idx < rating ? "is-filled" : ""
          }`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z" />
        </svg>
      ))}
    </div>
  );
}

/* Main Reviews Section */

export default function ReviewsSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  /* Responsive Review Cards */

  useEffect(() => {
    const updateViewCount = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateViewCount();

    window.addEventListener("resize", updateViewCount);

    return () =>
      window.removeEventListener("resize", updateViewCount);
  }, []);

  const maxIndex = Math.max(
    0,
    REVIEWS.length - cardsPerView
  );

  const safeIndex = Math.min(slideIndex, maxIndex);

  /* Next Review */

  const handleNext = useCallback(() => {
    setSlideIndex((prev) =>
      prev >= maxIndex ? 0 : prev + 1
    );
  }, [maxIndex]);

  /* Previous Review */

  const handlePrev = useCallback(() => {
    setSlideIndex((prev) =>
      prev <= 0 ? maxIndex : prev - 1
    );
  }, [maxIndex]);

  /* Automatic Review Sliding */

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;

    const timer = setInterval(handleNext, 6000);

    return () => clearInterval(timer);
  }, [isPaused, maxIndex, handleNext]);

  const totalDots = maxIndex + 1;

  return (
    <section
      id="review"
      className="jp-reviews-section"
      aria-labelledby="jp-reviews-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >

      <div className="jp-reviews-container">

        {/* Original Heading */}

        <div className="jp-reviews-top">

          <div className="jp-reviews-header">

            <h2
              id="jp-reviews-heading"
              className="jp-reviews-title"
            >
              <span
                aria-hidden="true"
                className="mr-2"
              >
                ⭐
              </span>

              Smiles &amp; Stories From Our Happy Families

            </h2>

            <p className="jp-reviews-subtitle">
              Hear why parents, children, and multi-generational
              families trust JP Dental Care for calm, gentle
              dentistry.
            </p>

          </div>

          {/* UPDATED GOOGLE REVIEWS BUTTON */}

          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="jp-reviews-summary-card"
            aria-label="Google Reviews for JP Dental Care (opens in a new tab)"
            style={{
              textDecoration: "none",
              color: "inherit",
              cursor: "pointer",
            }}
          >

            {/* Original Google Logo */}

            <div
              className="jp-reviews-google-badge"
              aria-hidden="true"
            >

              <svg
                viewBox="0 0 24 24"
                className="jp-reviews-google-icon"
              >

                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />

                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />

                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />

                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />

              </svg>

            </div>

            {/* Google Reviews Text Only */}

            <div className="jp-reviews-score-block">

              <span className="jp-reviews-score-caption">
                Google Reviews
              </span>

            </div>

          </a>

        </div>

        {/* Original Carousel Viewport */}

        <div
          className="jp-reviews-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Patient Reviews Carousel"
        >

          <div className="jp-reviews-viewport">

            <div
              className="jp-reviews-track"
              style={
                {
                  "--slide-index": safeIndex,
                } as React.CSSProperties
              }
            >

              {REVIEWS.map((review) => (

                <article
                  key={review.id}
                  className="jp-review-card"
                >

                  {/* Individual Review Rating */}

                  <div className="jp-review-card-head">

                    <div className="jp-review-rating-wrap">

                      <StarRow rating={review.rating} />

                      <span className="jp-review-rating-text">
                        {review.rating.toFixed(1)}
                      </span>

                    </div>

                    <span className="jp-review-tag">
                      {review.treatment}
                    </span>

                  </div>

                  {/* Review Description */}

                  <div className="jp-review-quote-wrap">

                    <svg
                      className="jp-review-quote-mark"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M9.5 6C5.9 6 3 8.9 3 12.5V19h6v-6H5.8c.4-2 2-3.5 4.2-3.8V6zm11 0C16.9 6 14 8.9 14 12.5V19h6v-6h-3.2c.4-2 2-3.5 4.2-3.8V6z" />
                    </svg>

                    <p className="jp-review-quote">
                      {review.quote}
                    </p>

                  </div>

                  {/* Patient Details */}

                  <footer className="jp-review-footer">

                    <div
                      className={`jp-review-avatar jp-review-avatar--${review.avatarTone}`}
                      aria-hidden="true"
                    >
                      {review.initials}
                    </div>

                    <div className="jp-review-author">

                      <div className="jp-review-name-row">

                        <h3 className="jp-review-name">
                          {review.name}
                        </h3>

                        <span
                          className="jp-review-verified"
                          title="Verified Patient"
                          aria-label="Verified Patient"
                        >

                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 2l2.4 1.9 3-.3 1.2 2.8 2.6 1.5-.6 3 .9 2.9-2 2.3.2 3-2.9.9-1.8 2.4-3-.5-3 .5-1.8-2.4-2.9-.9.2-3-2-2.3.9-2.9-.6-3 2.6-1.5L6.6 3.6l3 .3L12 2zm-1.1 13.2l5-5-1.4-1.4-3.6 3.6-1.6-1.6-1.4 1.4 3 3z" />
                          </svg>

                        </span>

                      </div>

                      <span className="jp-review-meta">
                        {review.relation} · {review.date}
                      </span>

                    </div>

                  </footer>

                </article>

              ))}

            </div>

          </div>

          {/* Original Carousel Controls */}

          <div className="jp-reviews-controls">

            {/* Previous Button */}

            <button
              type="button"
              className="jp-reviews-arrow"
              onClick={handlePrev}
              aria-label="Previous review"
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>

            </button>

            {/* Pagination Dots */}

            <div
              className="jp-reviews-dots"
              role="tablist"
              aria-label="Review pages"
            >

              {Array.from({ length: totalDots }).map(
                (_, idx) => (

                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={safeIndex === idx}
                    aria-label={`Show reviews starting at card ${
                      idx + 1
                    }`}
                    className={`jp-reviews-dot ${
                      safeIndex === idx ? "is-active" : ""
                    }`}
                    onClick={() => setSlideIndex(idx)}
                  />

                )
              )}

            </div>

            {/* Next Button */}

            <button
              type="button"
              className="jp-reviews-arrow"
              onClick={handleNext}
              aria-label="Next review"
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>

            </button>

          </div>

        </div>

      </div>

    </section>
  );
}