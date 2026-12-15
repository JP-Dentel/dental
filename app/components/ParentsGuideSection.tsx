"use client";

import React from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import "./ParentsGuideSection.css";

interface ParentGuideItem {
  id: string;
  icon: "brush" | "calendar" | "nutrition";
  title: string;
  tip: string;
  description: string;
  image: string;
  alt: string;
  theme: "blue" | "mint" | "lime";
  sparkleSide?: "left" | "right";
}

const PARENT_GUIDE: ParentGuideItem[] = [
  {
    id: "daily-oral-care",
    icon: "brush",
    title: "Daily Oral Care",
    tip: "2 mins twice a day",
    description:
      "Turn morning and bedtime brushing into a cheerful family routine using a soft pediatric toothbrush.",
    image: "/images/healthy-smile/daily-oral-care.jpg",
    alt: "Happy child brushing teeth with a soft blue pediatric toothbrush",
    theme: "blue",
    sparkleSide: "left",
  },
  {
    id: "regular-checkups",
    icon: "calendar",
    title: "Regular Dental Checkups",
    tip: "Every 6 months",
    description:
      "Routine six-month visits help monitor tooth eruption early and keep children completely comfortable at the clinic.",
    image: "/images/healthy-smile/regular-dental-checkup.jpg",
    alt: "Smiling child getting a gentle dental checkup with a mouth mirror",
    theme: "mint",
  },
  {
    id: "healthy-food",
    icon: "nutrition",
    title: "Healthy Food Habits",
    tip: "Smile-friendly nutrition",
    description:
      "Encourage crunchy fruits, water after snacks, and balanced meals to build strong, cavity-resistant enamel.",
    image: "/images/healthy-smile/healthy-food-habits.jpg",
    alt: "Fresh apple, strawberries, blueberries, and glass of water",
    theme: "lime",
    sparkleSide: "right",
  },
];

function ToothOutlineIcon({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7.5 3.5C5.2 3.5 3.8 5.4 4 8c.2 2.4.9 4.3 1.4 7 .4 2.1.8 5.2 2.3 5.5 1.2.2 1.8-1.6 2.5-3.4.5-1.3 1-1.9 1.8-1.9s1.3.6 1.8 1.9c.7 1.8 1.3 3.6 2.5 3.4 1.5-.3 1.9-3.4 2.3-5.5.5-2.7 1.2-4.6 1.4-7 .2-2.6-1.2-4.5-3.5-4.5-1.6 0-2.8.8-4.5.8s-2.9-.8-4.5-.8z" />
      <path d="M9.5 7.5c.8.6 1.7.8 2.5.8s1.7-.2 2.5-.8" />
    </svg>
  );
}

export default function ParentsGuideSection() {
  return (
    <section
      id="parents-guide"
      className="pg-guide-wrapper scroll-mt-24"
      aria-labelledby="pg-guide-heading"
    >
      <div className="pg-guide-card">
        {/* Decorative Pastel Waves & Subtle Tooth Watermarks */}
        <div className="pg-bg-wave-tl" aria-hidden="true" />
        <div className="pg-bg-wave-br" aria-hidden="true" />
        <div className="pg-bg-wave-bl" aria-hidden="true" />
        <ToothOutlineIcon className="pg-bg-tooth pg-bg-tooth--left" />
        <ToothOutlineIcon className="pg-bg-tooth pg-bg-tooth--right" />

        <div className="pg-guide-inner">
          <Reveal className="pg-guide-header">
            <div className="pg-eyebrow-row">
              <span
                className="pg-eyebrow-line pg-eyebrow-line--left"
                aria-hidden="true"
              />
              <span className="pg-eyebrow-pill">HEALTHY SMILE GUIDE</span>
              <span
                className="pg-eyebrow-line pg-eyebrow-line--right"
                aria-hidden="true"
              />
            </div>

            <h2 id="pg-guide-heading" className="jp-sec-title">
              Simple Steps for a Lifetime of{" "}
              <span className="pg-title-accent">Healthy Smiles</span>
            </h2>

            <p className="jp-sec-subtitle">
              Practical everyday habits that keep your child&apos;s teeth strong
              and every dental visit stress-free.
            </p>
          </Reveal>

          {/* 3-Column Circular Image Cards */}
          <div className="pg-cards-grid">
            {PARENT_GUIDE.map((item, idx) => (
              <Reveal key={item.id} variant="up" delayMs={idx * 90}>
                <article className={`pg-card-item pg-card-item--${item.theme}`}>
                  <div className="pg-circle-stage">
                    {item.sparkleSide === "left" && (
                      <svg
                        className="pg-sparkle pg-sparkle--left"
                        viewBox="0 0 28 28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M20 22L12 16" />
                        <path d="M22 15L15 7" />
                        <path d="M14 23L5 22" />
                      </svg>
                    )}

                    {item.sparkleSide === "right" && (
                      <svg
                        className="pg-sparkle pg-sparkle--right"
                        viewBox="0 0 28 28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M8 22L16 16" />
                        <path d="M6 15L13 7" />
                        <path d="M14 23L23 22" />
                      </svg>
                    )}

                    <div className="pg-circle-frame">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 960px) 220px, 240px"
                        quality={95}
                        className="pg-circle-img"
                      />
                    </div>

                    <div className="pg-badge-icon" aria-hidden="true">
                      {item.icon === "brush" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 20l11.5-11.5" />
                          <path d="M13 6l4-4 3 3-4 4" />
                          <path d="M15.5 8.5l2 2" />
                        </svg>
                      )}
                      {item.icon === "calendar" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
                          <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
                          <path d="M8.5 14h2M13.5 14h2M8.5 17.5h2M13.5 17.5h2" />
                        </svg>
                      )}
                      {item.icon === "nutrition" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M12.3 6.2c.8-1.3 2.1-2.2 3.5-2.3.2 1.4-.5 2.8-1.4 3.7-.9.9-2.2 1.5-3.4 1.4-.2-1 .5-2.1 1.3-2.8zm-3.6 2.7c1.6 0 2.5.8 3.3.8.8 0 1.9-.8 3.4-.8 2.6 0 4.6 2.2 4.6 5.2 0 3.4-2.3 6.9-4.7 6.9-1.1 0-1.9-.6-3.3-.6s-2.2.6-3.3.6C6.3 21 4 17.5 4 14.1c0-3 2-5.2 4.7-5.2z" />
                        </svg>
                      )}
                    </div>
                  </div>

                  <h3 className="pg-step-title">{item.title}</h3>
                  <p className="pg-step-desc">{item.description}</p>

                  <span className="pg-tip-pill">
                    {item.icon === "brush" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.1}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    )}
                    {item.icon === "calendar" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
                        <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
                      </svg>
                    )}
                    {item.icon === "nutrition" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12.3 6.2c.8-1.3 2.1-2.2 3.5-2.3.2 1.4-.5 2.8-1.4 3.7-.9.9-2.2 1.5-3.4 1.4-.2-1 .5-2.1 1.3-2.8zm-3.6 2.7c1.6 0 2.5.8 3.3.8.8 0 1.9-.8 3.4-.8 2.6 0 4.6 2.2 4.6 5.2 0 3.4-2.3 6.9-4.7 6.9-1.1 0-1.9-.6-3.3-.6s-2.2.6-3.3.6C6.3 21 4 17.5 4 14.1c0-3 2-5.2 4.7-5.2z" />
                      </svg>
                    )}
                    <span>{item.tip}</span>
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
