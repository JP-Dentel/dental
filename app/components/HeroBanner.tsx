"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import Image from "next/image";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
import { openAppointmentModal } from "./AppointmentModal";
import "./HeroBanner.css";

interface BannerSlide {
  id: string;
  image: string;
  mobileImage: string;
  alt: string;
  title: string;
  description: string;
}

const SLIDES: BannerSlide[] = [
  {
    id: "care",
    image: "/assets/banner-2-bg.jpg",
    mobileImage: "/assets/banner-2-mobile.jpg",
    alt: "Sandal-coloured background for JP Dental Care hero",
    title: "Gentle Care for Every Bright Smile",
    description:
      "Comprehensive, painless dental treatments for children, parents, and seniors in a calm, hygienic clinical suite.",
  },
  {
    id: "clinic",
    image: "/assets/banner-1.webp",
    mobileImage: "/assets/banner-1-mobile.webp",
    alt: "JP Dental Care welcoming reception and waiting lounge",
    title: "Family & Pediatric Dental Care",
    description: `Gentle, pain-free dentistry in ${CLINIC_INFO.city} for children, parents, and seniors — combining modern clinical technology with calm, unhurried hospitality.`,
  },
];

export default function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroRef = useRef<HTMLElement>(null);

  /* Automatic Desktop Height Calculation */

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const updateHeroHeight = () => {
      const topOffset =
        hero.getBoundingClientRect().top + window.scrollY;

      hero.style.setProperty(
        "--hero-top-offset",
        `${Math.max(0, topOffset)}px`
      );
    };

    updateHeroHeight();

    window.addEventListener("resize", updateHeroHeight);
    window.addEventListener("load", updateHeroHeight);

    const header = document.querySelector("header");

    const observer = new ResizeObserver(updateHeroHeight);

    if (header) {
      observer.observe(header);
    }

    return () => {
      window.removeEventListener("resize", updateHeroHeight);
      window.removeEventListener("load", updateHeroHeight);
      observer.disconnect();
    };
  }, []);

  /* Next Slide */

  const nextSlide = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev + 1) % SLIDES.length
    );
  }, []);

  /* Previous Slide */

  const prevSlide = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + SLIDES.length) % SLIDES.length
    );
  }, []);

  /* Automatic Sliding */

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(nextSlide, 5500);

    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = SLIDES[currentIndex];

  return (
    <section
      ref={heroRef}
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
            className={`jp-hero-slide ${
              index === currentIndex ? "is-active" : ""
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
              className="jp-hero-img jp-hero-img-desktop"
            />
            <Image
              src={slide.mobileImage}
              alt={slide.alt}
              fill
              sizes="100vw"
              quality={100}
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              className="jp-hero-img jp-hero-img-mobile"
            />
          </div>
        ))}

        {/* Warm Gradient Overlay (hidden on split Hero 2) */}

        {activeSlide.id !== "care" && (
          <div
            className="jp-hero-overlay"
            aria-hidden="true"
          />
        )}

        {/* Hero 2 Full-Bleed Right-Side Doctor Photograph */}
        {activeSlide.id === "care" && (
          <div className="jp-hero-care-photo-wrap" aria-hidden="true">
            <Image
              src="/assets/banner-2-doctor.jpg"
              alt="Dr. Raviprakash in the modern pediatric dental treatment suite at JP Dental Care"
              fill
              sizes="(max-width: 768px) 100vw, 62vw"
              quality={100}
              className="jp-hero-care-photo"
            />
            <div className="jp-hero-care-blend" />
          </div>
        )}

        {/* Hero Content */}

        <div className="jp-hero-content-wrap">
          <div
            className="jp-hero-content"
            key={activeSlide.id}
          >
            {/* Brand Badge */}
            <div className="jp-hero-brand-badge">
              <Image
                src="/assets/jp-dental-logo-hero.png"
                alt="JP Dental Care logo"
                width={64}
                height={52}
                className="jp-hero-brand-logo"
              />
              <div className="jp-hero-brand-text">
                <span className="jp-hero-brand-name">JP Dental Care</span>
                <span className="jp-hero-brand-sub">
                  FAMILY &amp; PEDIATRIC DENTISTRY
                </span>
                <span className="jp-hero-brand-tagline">
                  Gentle Care for Growing Smiles
                </span>
              </div>
            </div>

            {/* Heading */}

            <h1 className="jp-hero-title">
              <span className="jp-hero-title-navy">
                {activeSlide.title.split(" ").slice(0, -2).join(" ")}{" "}
              </span>
              <span className="jp-hero-title-teal">
                {activeSlide.title.split(" ").slice(-2).join(" ")}
              </span>
              <svg
                className="jp-hero-smile-accent"
                viewBox="0 0 36 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 3C11 12 25 12 33 3"
                  stroke="#F45B20"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </h1>

            {/* Description */}

            <p className="jp-hero-desc">
              {activeSlide.description}
            </p>

            {/* Appointment and WhatsApp Buttons */}

            <div className="jp-hero-actions">
              <button
                type="button"
                onClick={() => openAppointmentModal()}
                className="jp-hero-btn-primary"
              >
                <span>Book Appointment</span>
              </button>

              <Link
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="jp-hero-btn-secondary"
              >
                <span>WhatsApp</span>
              </Link>
            </div>

            {/* Highlights */}

            <div className="jp-hero-trust-strip">
              <span className="jp-hero-trust-item">
                <span
                  className="jp-hero-trust-dot"
                  aria-hidden="true"
                />
                Kids &amp; Adult Specialists
              </span>

              <span className="jp-hero-trust-item">
                <span
                  className="jp-hero-trust-dot"
                  aria-hidden="true"
                />
                Sterile Modern Suites
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Sandal Wave */}
        <div className="jp-hero-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none">
            <path
              d="M0 44C260 12 520 68 780 38C1040 8 1260 48 1440 24V72H0V44Z"
              fill="#FBEADB"
              fillOpacity="0.65"
            />
          </svg>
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
      </div>
    </section>
  );
}