"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import "./TreatmentsSection.css";

interface TreatmentCard {
  id: "preventive" | "restorative" | "cosmetic" | "replacement";
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  href: string;
}

const TREATMENTS: TreatmentCard[] = [
  {
    id: "preventive",
    title: "Preventive Care",
    description:
      "Check-ups, cleaning and early treatment to keep your teeth and gums healthy.",
    image: "/assets/treatments/preventive-care.png",
    imageWidth: 744,
    imageHeight: 788,
    alt: "Polished stainless steel dental mouth mirror and explorer probe",
    href: "#appointment",
  },
  {
    id: "restorative",
    title: "Restorative Care",
    description:
      "Tooth-colored fillings, crowns and bridges to restore function and smile.",
    image: "/assets/treatments/restorative-care.png",
    imageWidth: 737,
    imageHeight: 758,
    alt: "Healthy pearlescent white 3D molar tooth",
    href: "#appointment",
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description:
      "Teeth whitening, veneers and smile makeovers for a natural, confident look.",
    image: "/assets/treatments/cosmetic-dentistry.png",
    imageWidth: 900,
    imageHeight: 612,
    alt: "Crystal-clear orthodontic aligner and teeth whitening tray",
    href: "#appointment",
  },
  {
    id: "replacement",
    title: "Tooth Replacement",
    description:
      "Dental implants and modern dentures to restore your bite and comfort.",
    image: "/assets/treatments/tooth-replacement.png",
    imageWidth: 655,
    imageHeight: 860,
    alt: "Modern titanium dental implant with white ceramic crown",
    href: "#appointment",
  },
];

export default function TreatmentsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="jp-treatments-section"
      aria-labelledby="jp-treatments-heading"
    >
      <div className="jp-treatments-container">
        <header className="jp-treatments-header">
          <span className="jp-treatments-eyebrow">OUR TREATMENTS</span>
          <h2 id="jp-treatments-heading" className="jp-treatments-title">
            Complete Dental Care, All in One Place
          </h2>
          <p className="jp-treatments-subtitle">
            From preventive care to advanced treatments, we keep your smile
            healthy, comfortable and confident.
          </p>
        </header>

        <div className="jp-treatments-grid">
          {TREATMENTS.map((card, index) => (
            <Link
              key={card.id}
              href={card.href}
              style={{ "--card-index": index } as React.CSSProperties}
              className={`jp-treatment-card jp-treatment-card--${card.id}`}
              aria-label={`${card.title} — ${card.description}`}
            >
              <div className="jp-treatment-body">
                <div className="jp-treatment-copy">
                  <h3 className="jp-treatment-card-title">{card.title}</h3>
                  <p className="jp-treatment-card-desc">{card.description}</p>
                </div>

                <span className="jp-treatment-arrow" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>

              <div
                className={`jp-treatment-media jp-treatment-media--${card.id}`}
                aria-hidden="true"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={card.imageWidth}
                  height={card.imageHeight}
                  quality={100}
                  sizes="(max-width: 900px) 46vw, 24vw"
                  className="jp-treatment-img"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
