"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

interface ParentGuideItem {
  id: string;
  icon: "brush" | "calendar" | "nutrition";
  title: string;
  tip: string;
  description: string;
  image: string;
  imageAlt: string;
  pill: string;
  caption: string;
}

const PARENT_GUIDE: ParentGuideItem[] = [
  {
    id: "daily-oral-care",
    icon: "brush",
    title: "Daily Oral Care",
    tip: "2 mins twice a day",
    description:
      "Turn morning and bedtime brushing into a cheerful family routine using a soft pediatric toothbrush.",
    image: "/assets/parents-guide.jpg",
    imageAlt: "Smiling mother and child brushing teeth together",
    pill: "Daily Routine",
    caption: "Healthy habits start with cheerful daily routines at home.",
  },
  {
    id: "regular-checkups",
    icon: "calendar",
    title: "Regular Dental Checkups",
    tip: "Every 6 months",
    description:
      "Routine six-month visits help monitor tooth eruption early and keep children completely comfortable at the clinic.",
    image: "/assets/mission-care.jpg",
    imageAlt: "Friendly pediatric dentist smiling with a happy child in the dental chair",
    pill: "Preventive Visits",
    caption: "Gentle six-month checkups keep little smiles confident and cavity-free.",
  },
  {
    id: "healthy-food",
    icon: "nutrition",
    title: "Healthy Food Habits",
    tip: "Smile-friendly nutrition",
    description:
      "Encourage crunchy fruits, water after snacks, and balanced meals to build strong, cavity-resistant enamel.",
    image: "/assets/parents-guide-food.jpg",
    imageAlt: "Smiling child enjoying fresh crunchy fruits and water for healthy teeth",
    pill: "Healthy Nutrition",
    caption: "Crisp fruits and plenty of water naturally protect growing teeth.",
  },
];

export default function ParentsGuideSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = PARENT_GUIDE[activeIndex];

  return (
    <section
      id="parents-guide"
      className="parents-guide-section scroll-mt-24"
    >
      <div className="parents-guide-inner">
        <Reveal className="parents-guide-heading">
          <span className="jp-sec-eyebrow">GUIDANCE FOR PARENTS</span>
          <h2 className="jp-sec-title">
            Simple Steps for a Lifetime of Healthy Smiles
          </h2>
          <p className="jp-sec-subtitle">
            Practical everyday habits that keep your child&apos;s teeth strong
            and every dental visit stress-free.
          </p>
        </Reveal>

        <div className="parents-guide-body">
          {/* Left — Dynamic Photo Card Switching with Right Selection */}
          <Reveal variant="left" delayMs={80}>
            <div className="parents-guide-media-card">
              <Image
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.imageAlt}
                width={900}
                height={900}
                quality={95}
                sizes="(max-width: 900px) 100vw, 45vw"
                className="parents-guide-photo-img jp-pg-img-swap"
              />
              <div className="parents-guide-media-scrim">
                <span className="parents-guide-media-pill">
                  {activeItem.pill}
                </span>
                <p className="parents-guide-media-caption">
                  {activeItem.caption}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right — Interactive Cards (Click to switch left photo) */}
          <div
            className="parents-guide-list"
            role="tablist"
            aria-label="Guidance for Parents Topics"
          >
            {PARENT_GUIDE.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Reveal key={item.id} variant="right" delayMs={idx * 95}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`parents-guide-card ${isActive ? "is-active" : ""}`}
                  >
                    <div className="parents-guide-icon-box" aria-hidden="true">
                      {item.icon === "brush" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.85}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
                          <path d="M5 19l4-4" />
                        </svg>
                      )}
                      {item.icon === "calendar" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.85}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
                          <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
                          <path d="M9 14l2 2 4-4" />
                        </svg>
                      )}
                      {item.icon === "nutrition" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.85}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 21s-7-4.5-7-10a4.5 4.5 0 0 1 7-3.6A4.5 4.5 0 0 1 19 11c0 5.5-7 10-7 10Z" />
                          <path d="M12 7V4" />
                        </svg>
                      )}
                    </div>

                    <div className="parents-guide-content">
                      <h3 className="parents-guide-label">{item.title}</h3>
                      <p className="parents-guide-desc">{item.description}</p>
                      <span className="parents-guide-tip">
                        <span aria-hidden="true">•</span>
                        <span>{item.tip}</span>
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
