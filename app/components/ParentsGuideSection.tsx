"use client";

import React from "react";
import Reveal from "./Reveal";

interface ParentGuideItem {
  id: string;
  icon: "brush" | "calendar" | "nutrition";
  title: string;
  tip: string;
  description: string;
  accent: "green" | "navy" | "teal";
}

const PARENT_GUIDE: ParentGuideItem[] = [
  {
    id: "daily-oral-care",
    icon: "brush",
    title: "Daily Oral Care",
    tip: "2 mins twice a day",
    description:
      "Turn morning and bedtime brushing into a cheerful family routine using a soft pediatric toothbrush.",
    accent: "green",
  },
  {
    id: "regular-checkups",
    icon: "calendar",
    title: "Regular Dental Checkups",
    tip: "Every 6 months",
    description:
      "Routine six-month visits help monitor tooth eruption early and keep children completely comfortable at the clinic.",
    accent: "navy",
  },
  {
    id: "healthy-food",
    icon: "nutrition",
    title: "Healthy Food Habits",
    tip: "Smile-friendly nutrition",
    description:
      "Encourage crunchy fruits, water after snacks, and balanced meals to build strong, cavity-resistant enamel.",
    accent: "teal",
  },
];

export default function ParentsGuideSection() {
  return (
    <section
      id="parents-guide"
      className="parents-guide-section scroll-mt-24"
    >
      <div className="parents-guide-inner">
        <Reveal className="parents-guide-heading">
          <h2 className="jp-sec-title">
            <span aria-hidden="true" className="mr-2">
              🪥
            </span>
            Simple Steps for a Lifetime of Healthy Smiles
          </h2>
          <p className="jp-sec-subtitle">
            Practical everyday habits that keep your child&apos;s teeth strong
            and every dental visit stress-free.
          </p>
        </Reveal>

        {/* Open Borderless 3-Step Horizontal Flow with Full-Color Logo Icons */}
        <div className="pg-steps-grid">
          <div className="pg-steps-line" aria-hidden="true" />

          {PARENT_GUIDE.map((item, idx) => (
            <Reveal key={item.id} variant="up" delayMs={idx * 90}>
              <div className={`pg-step-open pg-step-open--${item.accent}`}>
                <div className="pg-step-medallion" aria-hidden="true">
                  {item.icon === "brush" && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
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
                      strokeWidth={2}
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
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 21s-7-4.5-7-10a4.5 4.5 0 0 1 7-3.6A4.5 4.5 0 0 1 19 11c0 5.5-7 10-7 10Z" />
                      <path d="M12 7V4" />
                    </svg>
                  )}
                </div>

                <h3 className="pg-step-title">{item.title}</h3>
                <p className="pg-step-desc">{item.description}</p>
                <span className="pg-step-caption">{item.tip}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
