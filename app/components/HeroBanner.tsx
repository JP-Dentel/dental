"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
import { openAppointmentModal } from "./AppointmentModal";
import "./HeroBanner.css";

interface BannerSlide {
  id: string;
  image: string;
  alt: string;
  leadTitle: string;
  accentTitle: string;
  description: string;
}

const SLIDES: BannerSlide[] = [
  {
    id: "care",
    image: "/assets/hero-doctor-suite.webp",
    alt: "Dr. J. Parthipann in the pediatric & family dental suite at JP Dental Care, Paramathi Velur, Namakkal",
    leadTitle: "Pediatric & Family Dentist in",
    accentTitle: "Paramathi Velur",
    description:
      "Gentle, pain-free dental care for children, parents, and seniors across Paramathi Velur and Namakkal — from kids check-ups to root canals, braces, aligners, and implants.",
  },
  {
    id: "clinic",
    image: "/assets/hero-clinic-reception.webp",
    alt: "JP Dental Care welcoming reception lounge in Paramathi Velur, Namakkal",
    leadTitle: "Family & Pediatric",
    accentTitle: "Dental Care",
    description: `Gentle, pain-free dentistry in ${CLINIC_INFO.city}, ${CLINIC_INFO.district} for children, parents, and seniors — combining modern clinical technology with calm, unhurried hospitality.`,
  },
];

export default function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const toyRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toyOffsetsRef = useRef<{ x: number; y: number; rot: number }[]>([]);
  const rafRef = useRef<number | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const updateHeroHeight = () => {
      const topOffset = hero.getBoundingClientRect().top + window.scrollY;
      hero.style.setProperty("--hero-top-offset", `${Math.max(0, topOffset)}px`);
    };

    updateHeroHeight();
    window.addEventListener("resize", updateHeroHeight);
    window.addEventListener("load", updateHeroHeight);

    const header = document.querySelector("header");
    const observer = new ResizeObserver(updateHeroHeight);
    if (header) observer.observe(header);

    return () => {
      window.removeEventListener("resize", updateHeroHeight);
      window.removeEventListener("load", updateHeroHeight);
      observer.disconnect();
    };
  }, []);

  const updateToyRepulsion = useCallback(() => {
    rafRef.current = null;
    const hero = heroRef.current;
    const pointer = pointerPosRef.current;
    if (!hero || !pointer) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heroRect = hero.getBoundingClientRect();
    const radius = 150;

    toyRefs.current.forEach((toy, idx) => {
      if (!toy) return;
      const rect = toy.getBoundingClientRect();
      const prev = toyOffsetsRef.current[idx] || { x: 0, y: 0, rot: 0 };

      // Base resting center before current dodge offset
      const restCx = rect.left + rect.width / 2 - prev.x;
      const restCy = rect.top + rect.height / 2 - prev.y;

      const curCx = rect.left + rect.width / 2;
      const curCy = rect.top + rect.height / 2;

      const dx = curCx - pointer.x;
      const dy = curCy - pointer.y;
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        const safeDist = Math.max(dist, 12);
        const ux = dx / safeDist;
        const uy = dy / safeDist;
        const force = (radius - safeDist) * 0.85 + 34;

        let nextX = prev.x + ux * force;
        let nextY = prev.y + uy * force;

        // Clamp within the hero section boundaries with comfortable inner margin
        const pad = 18;
        const minX = heroRect.left + pad + rect.width / 2 - restCx;
        const maxX = heroRect.right - pad - rect.width / 2 - restCx;
        const minY = heroRect.top + pad + rect.height / 2 - restCy;
        const maxY = heroRect.bottom - pad - rect.height / 2 - restCy;

        nextX = Math.max(minX, Math.min(maxX, nextX));
        nextY = Math.max(minY, Math.min(maxY, nextY));

        const nextRot = ((ux * 22 + uy * 12) % 32);

        toyOffsetsRef.current[idx] = { x: nextX, y: nextY, rot: nextRot };
        toy.style.setProperty("translate", `${nextX.toFixed(1)}px ${nextY.toFixed(1)}px`);
        toy.style.setProperty("rotate", `${nextRot.toFixed(1)}deg`);
        toy.style.setProperty("scale", "1.14");
      }
    });
  }, []);

  const handleHeroPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      pointerPosRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updateToyRepulsion);
      }
    },
    [updateToyRepulsion]
  );

  const handleHeroPointerLeave = useCallback(() => {
    pointerPosRef.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    toyRefs.current.forEach((toy, idx) => {
      if (!toy) return;
      toyOffsetsRef.current[idx] = { x: 0, y: 0, rot: 0 };
      toy.style.setProperty("translate", "0px 0px");
      toy.style.setProperty("rotate", "0deg");
      toy.style.setProperty("scale", "1");
    });
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 3000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = SLIDES[currentIndex];

  return (
    <section
      ref={heroRef}
      id="home"
      className="jp-hero-section"
      aria-label="JP Dental Care Highlights"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
    >
      {/* Subtle Pastel Corner Shapes */}
      <div className="jp-hero-blob jp-hero-blob--top" aria-hidden="true" />
      <div className="jp-hero-blob jp-hero-blob--bottom" aria-hidden="true" />

      {/* Subtle Transparent Hospital Play-Zone Backdrop + Kids Play Toy Accents */}
      <div className="jp-hero-bg-ref" aria-hidden="true">
        <Image
          src="/assets/clinic-kids-play-zone.webp"
          alt=""
          fill
          sizes="100vw"
          className="jp-hero-bg-ref-img"
        />

        {/* Toy 1: Pastel Stacking Blocks (top-left) */}
        <svg
          ref={(el) => { toyRefs.current[0] = el; }}
          className="jp-hero-toy jp-hero-toy--blocks"
          viewBox="0 0 56 56"
          fill="none"
        >
          <rect x="6" y="28" width="20" height="20" rx="5" fill="#84cc16" fillOpacity="0.22" stroke="#648430" strokeWidth="1.8" />
          <rect x="28" y="28" width="20" height="20" rx="5" fill="#fb923c" fillOpacity="0.22" stroke="#ee6c13" strokeWidth="1.8" />
          <rect x="17" y="8" width="20" height="20" rx="5" transform="rotate(-6 17 8)" fill="#a855f7" fillOpacity="0.18" stroke="#7030a0" strokeWidth="1.8" />
        </svg>

        {/* Toy 2: Toy Spinning Pinwheel (top-center) */}
        <svg
          ref={(el) => { toyRefs.current[1] = el; }}
          className="jp-hero-toy jp-hero-toy--pinwheel"
          viewBox="0 0 52 52"
          fill="none"
        >
          <path d="M26 24V48" stroke="#648430" strokeWidth="2" strokeLinecap="round" />
          <path d="M26 24C18 24 14 16 20 11C24 15 26 19 26 24Z" fill="#38bdf8" fillOpacity="0.26" stroke="#0284c7" strokeWidth="1.6" />
          <path d="M26 24C26 16 34 12 39 18C35 22 31 24 26 24Z" fill="#fb923c" fillOpacity="0.26" stroke="#ee6c13" strokeWidth="1.6" />
          <path d="M26 24C34 24 38 32 32 37C28 33 26 29 26 24Z" fill="#84cc16" fillOpacity="0.26" stroke="#648430" strokeWidth="1.6" />
          <path d="M26 24C26 32 18 36 13 30C17 26 21 24 26 24Z" fill="#a855f7" fillOpacity="0.24" stroke="#7030a0" strokeWidth="1.6" />
          <circle cx="26" cy="24" r="2.6" fill="#ee6c13" />
        </svg>

        {/* Toy 3: Play Ball (bottom-center) */}
        <svg
          ref={(el) => { toyRefs.current[2] = el; }}
          className="jp-hero-toy jp-hero-toy--ball"
          viewBox="0 0 48 48"
          fill="none"
        >
          <circle cx="24" cy="24" r="18" fill="#38bdf8" fillOpacity="0.18" stroke="#0284c7" strokeWidth="1.8" />
          <path d="M11 14C19 21 19 27 11 34" stroke="#ee6c13" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M37 14C29 21 29 27 37 34" stroke="#648430" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="24" r="3" fill="#a855f7" fillOpacity="0.45" />
        </svg>

        {/* Toy 4: Toy Balloon + Star (bottom-left) */}
        <svg
          ref={(el) => { toyRefs.current[3] = el; }}
          className="jp-hero-toy jp-hero-toy--balloon"
          viewBox="0 0 48 56"
          fill="none"
        >
          <ellipse cx="22" cy="19" rx="12" ry="15" transform="rotate(-8 22 19)" fill="#a855f7" fillOpacity="0.18" stroke="#7030a0" strokeWidth="1.8" />
          <path d="M24 34C22 40 27 44 24 50" stroke="#7030a0" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M38 14L39.8 18.2L44 20L39.8 21.8L38 26L36.2 21.8L32 20L36.2 18.2L38 14Z" fill="#ee6c13" fillOpacity="0.45" />
        </svg>

        {/* Toy 5: Soft Candy Ring (top-right) */}
        <svg
          ref={(el) => { toyRefs.current[4] = el; }}
          className="jp-hero-toy jp-hero-toy--ring"
          viewBox="0 0 44 44"
          fill="none"
        >
          <circle cx="22" cy="22" r="13" stroke="#ee6c13" strokeWidth="5" strokeOpacity="0.22" />
          <circle cx="22" cy="22" r="13" stroke="#ee6c13" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>

        {/* Toy 6: Playful Smile Star (bottom-right) */}
        <svg
          ref={(el) => { toyRefs.current[5] = el; }}
          className="jp-hero-toy jp-hero-toy--star"
          viewBox="0 0 48 48"
          fill="none"
        >
          <path
            d="M24 6L28.8 16.2L40 17.8L31.8 25.6L33.8 36.8L24 31.4L14.2 36.8L16.2 25.6L8 17.8L19.2 16.2L24 6Z"
            fill="#84cc16"
            fillOpacity="0.2"
            stroke="#648430"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="jp-hero-container">
        <div className="jp-hero-grid">
          {/* Left Column: Brand Pill, Two-Tone Heading, Copy, Dual CTAs & Trust Strip */}
          <div className="jp-hero-copy">
            <div className="jp-hero-eyebrow-pill">
              <Image
                src="/assets/jp-dental-logo.webp"
                alt=""
                width={26}
                height={26}
                loading="eager"
                className="jp-hero-eyebrow-logo"
                aria-hidden="true"
              />
              <span>
                {CLINIC_INFO.name} • {CLINIC_INFO.city}, {CLINIC_INFO.district}
              </span>
            </div>

            <div key={activeSlide.id} className="jp-hero-text-fade">
              <h1 className="jp-hero-title">
                <span className="jp-hero-title-main">{activeSlide.leadTitle} </span>
                <span className="jp-hero-title-accent">
                  {activeSlide.accentTitle}
                </span>
                <svg
                  className="jp-hero-smile-accent"
                  viewBox="0 0 38 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 5C12 15 26 15 34 5"
                    stroke="#e8622c"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                  />
                  <circle cx="11" cy="3" r="1.8" fill="#e8622c" />
                  <circle cx="27" cy="3" r="1.8" fill="#e8622c" />
                </svg>
              </h1>

              <p className="jp-hero-desc">{activeSlide.description}</p>
            </div>

            {/* Primary & WhatsApp Pill CTAs */}
            <div className="jp-hero-actions">
              <button
                type="button"
                onClick={() => openAppointmentModal()}
                className="jp-hero-btn-primary"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="jp-hero-btn-icon"
                  aria-hidden="true"
                >
                  <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
                  <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
                </svg>
                <span>Book Appointment</span>
              </button>

              <Link
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="jp-hero-btn-secondary"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="jp-hero-btn-icon"
                  aria-hidden="true"
                >
                  <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9a8.4 8.4 0 1 1 16.1-3.9Z" />
                </svg>
                <span>WhatsApp</span>
              </Link>
            </div>

            {/* 3-Column Trust Metrics Bar */}
            <div className="jp-hero-stats" aria-label="Clinic Highlights">
              <div className="jp-hero-stat">
                <strong className="jp-hero-stat-val jp-hero-stat-val--green">
                  ★ {CLINIC_INFO.rating}
                </strong>
                <span className="jp-hero-stat-label">
                  {CLINIC_INFO.reviewSource}
                </span>
              </div>

              <div className="jp-hero-stat-divider" aria-hidden="true" />

              <div className="jp-hero-stat">
                <strong className="jp-hero-stat-val jp-hero-stat-val--violet">
                  16+
                </strong>
                <span className="jp-hero-stat-label">Kids &amp; Adult Care</span>
              </div>

              <div className="jp-hero-stat-divider" aria-hidden="true" />

              <div className="jp-hero-stat">
                <strong className="jp-hero-stat-val jp-hero-stat-val--orange">
                  {CLINIC_INFO.timingsShort}
                </strong>
                <span className="jp-hero-stat-label">Mon – Sat Timings</span>
              </div>
            </div>
          </div>

          {/* Right Column: Leaf-Shaped Organic Clinic Photo Frame */}
          <div className="jp-hero-visual">
            <svg
              className="jp-hero-frame-sparks"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
            >
              <path d="M12 24L4 17" stroke="#ee6c13" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M23 14L20 4" stroke="#648430" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M10 34L2 34" stroke="#7030a0" strokeWidth="3.4" strokeLinecap="round" />
            </svg>
            <div className="jp-hero-frame-backdrop" aria-hidden="true" />

            <div
              className="jp-hero-frame"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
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
                    sizes="(max-width: 767px) 100vw, 48vw"
                    quality={100}
                    preload={index === 0}
                    loading={index === 0 ? undefined : "eager"}
                    className="jp-hero-img"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Playful Splash Wave Bottom Edge */}
      <div className="jp-hero-wave" aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 54C75 28 138 78 215 92C308 108 386 44 484 54C578 64 646 98 738 82C830 66 894 26 988 38C1074 49 1138 96 1236 86C1324 77 1386 38 1440 52V120H0V54Z"
            fill="#ffffff"
          />
          <ellipse cx="145" cy="40" rx="22" ry="11" fill="#ffffff" />
          <circle cx="520" cy="42" r="9" fill="#ffffff" />
          <ellipse cx="892" cy="70" rx="18" ry="8" fill="#ffffff" />
          <circle cx="1292" cy="42" r="10" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
