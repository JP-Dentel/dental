
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import "./HeroBanner.css";

interface BannerSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

// Banner order: Reception banner first, Clinical Care banner second
const SLIDES: BannerSlide[] = [
  {
    id: "clinic",
    image: "/assets/banner-1.jpg",
    alt: "JP Dental Care welcoming reception and waiting lounge",
    eyebrow: "Caring for Smiles Across Generations",
    title: "Welcome to JP Dental Care",
    description:
      "Warm hospitality paired with modern dental technology — designed for comfort, trust, and lifelong oral health.",
    primaryLabel: "Book Appointment",
    primaryHref: "#appointment",
    secondaryLabel: "Meet Our Doctors",
    secondaryHref: "#doctors",
  },
  {
    id: "care",
    image: "/assets/banner-2.jpg",
    alt: "JP Dental Care dentist in modern clinical treatment room",
    eyebrow: "Family & Pediatric Dentistry",
    title: "Gentle Care for Every Bright Smile",
    description:
      "Comprehensive, painless dental treatments for children, parents, and seniors in a calm, hygienic clinical suite.",
    primaryLabel: "Book Appointment",
    primaryHref: "#appointment",
    secondaryLabel: "Explore Services",
    secondaryHref: "#services",
  },
];

export default function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Next banner
  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  // Previous banner
  const prevSlide = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + SLIDES.length) % SLIDES.length
    );
  }, []);

  // Automatic banner slider
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(nextSlide, 5500);

    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = SLIDES[currentIndex];

  return (
    <section
      id="home"
      className="jp-hero-section"
      aria-label="JP Dental Care Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="jp-hero-stage">

        {/* Banner Images */}
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`jp-hero-slide ${index === currentIndex ? "is-active" : ""
              }`}
            aria-hidden={index !== currentIndex}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              quality={100}
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              className="jp-hero-img"
            />
          </div>
        ))}

        {/* Background Overlay */}
        <div
          className="jp-hero-overlay"
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="jp-hero-content-wrap">
          <div
            className="jp-hero-content"
            key={activeSlide.id}
          >
            <span className="jp-hero-eyebrow">
              {activeSlide.eyebrow}
            </span>

            <h1 className="jp-hero-title">
              {activeSlide.title}
            </h1>

            <p className="jp-hero-desc">
              {activeSlide.description}
            </p>

            {/* Action Buttons */}
            <div className="jp-hero-actions">
              <Link
                href={activeSlide.primaryHref}
                className="jp-hero-btn-primary"
              >
                {activeSlide.primaryLabel}
              </Link>

              <Link
                href={activeSlide.secondaryHref}
                className="jp-hero-btn-secondary"
              >
                {activeSlide.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>

        {/* Previous Arrow */}
        <button
          type="button"
          className="jp-hero-arrow jp-hero-arrow-prev"
          onClick={prevSlide}
          aria-label="Previous banner"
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

        {/* Next Arrow */}
        <button
          type="button"
          className="jp-hero-arrow jp-hero-arrow-next"
          onClick={nextSlide}
          aria-label="Next banner"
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

        {/* Banner Indicator Dots */}
        <div
          className="jp-hero-dots"
          role="tablist"
          aria-label="Banner slides"
        >
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              className={`jp-hero-dot ${index === currentIndex ? "is-active" : ""
                }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
