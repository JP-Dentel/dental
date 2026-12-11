"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_SERVICES, type ServiceCategory } from "../data/services";
import "./TreatmentsSection.css";

const TABS: { id: ServiceCategory; label: string }[] = [
  { id: "kids", label: "Kids & Speciality Care" },
  { id: "adult", label: "Adult & Family" },
];

export default function TreatmentsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<ServiceCategory>("adult");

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
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleCards = ALL_SERVICES.filter(
    (service) => service.category === activeTab
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="jp-treatments-section scroll-mt-20"
      aria-labelledby="jp-treatments-heading"
    >
      <div className="jp-treatments-container">
        <header className="jp-treatments-header">
          <span className="jp-treatments-eyebrow">OUR TREATMENTS</span>
          <h2 id="jp-treatments-heading" className="jp-treatments-title">
            Specialized Care for Every Smile
          </h2>
          <p className="jp-treatments-subtitle">
            Discover personalized dental care for every stage of life.
          </p>

          {/* Kids & Speciality Care / Adult & Family Segmented Toggle */}
          <div
            className="jp-treatments-tabs"
            role="tablist"
            aria-label="Treatment Categories"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`jp-treatments-tab ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="jp-treatments-grid" key={activeTab}>
          {visibleCards.map((card, index) => (
            <Link
              key={card.slug}
              href={`/services?service=${encodeURIComponent(card.title)}`}
              style={{ "--card-index": index } as React.CSSProperties}
              className={`jp-treatment-card jp-treatment-card--${card.theme}`}
              aria-label={`${card.title}: ${card.specialities.map((s) => s.name).join(" and ")}. View service details`}
            >
              <div className="jp-treatment-body">
                <div className="jp-treatment-copy">
                  <h3 className="jp-treatment-card-title">{card.title}</h3>

                  <ul className="jp-treatment-list">
                    {card.specialities.map((item) => (
                      <li key={item.name} className="jp-treatment-list-item">
                        <span className="jp-treatment-dot" aria-hidden="true" />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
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
                className={`jp-treatment-media jp-treatment-media--${card.theme} ${card.category === "kids" ? "jp-treatment-media--kids" : ""}`}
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

        {/* Dedicated Quick Links for Top Treatments */}
        <div className="jp-treatments-quicklinks">
          <span className="jp-treatments-ql-label">Popular Treatments:</span>
          <Link
            href={`/services?service=${encodeURIComponent(
              "Kids & Pediatric Dentistry"
            )}`}
            className="jp-treatments-ql-pill"
          >
            Kids &amp; Pediatric Care
          </Link>
          <Link
            href={`/services?service=${encodeURIComponent(
              "Root Canal Treatment"
            )}`}
            className="jp-treatments-ql-pill"
          >
            Root Canal Treatment
          </Link>
          <Link
            href={`/services?service=${encodeURIComponent(
              "Orthodontics & Aligners"
            )}`}
            className="jp-treatments-ql-pill"
          >
            Braces &amp; Clear Aligners
          </Link>
          <Link
            href={`/services?service=${encodeURIComponent("Dental Implants")}`}
            className="jp-treatments-ql-pill"
          >
            Dental Implants
          </Link>
        </div>
      </div>
    </section>
  );
}
