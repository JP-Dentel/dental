"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import "./ParentsGuide.css";

interface ParentGuideItem {
  id: string;
  title: string;
  tip: string;
  quickTip: string;
  description: string;
  image: string;
  objectPosition?: string;
  accent: string;
  tint: string;
  borderTint: string;
  icon: "brush" | "visit" | "nutrition";
}

const PARENT_GUIDE: ParentGuideItem[] = [
  {
    id: "daily-oral-care",
    title: "Daily Oral Care",
    tip: "2 mins · Twice daily",
    quickTip: "",
    description:
      "Turn morning and bedtime brushing into a cheerful family routine using a gentle, child-friendly toothbrush.",
    image: "/assets/healthy-smiles/daily-oral-care.webp",
    accent: "#0e8e97",
    tint: "#e8f8f6",
    borderTint: "rgba(14, 142, 151, 0.34)",
    icon: "brush",
  },
  {
    id: "regular-checkups",
    title: "Regular Dental Checkups",
    tip: "Every 6 months",
    quickTip: "Preventive checkups catch early enamel spots painlessly",
    description:
      "Routine six-month visits help monitor tooth eruption early and keep children completely relaxed at the clinic.",
    image: "/assets/healthy-smiles/regular-dental-checkups.webp",
    accent: "#7030a0",
    tint: "#f4edff",
    borderTint: "rgba(112, 48, 160, 0.34)",
    icon: "visit",
  },
  {
    id: "healthy-food",
    title: "Healthy Food Habits",
    tip: "Smile-friendly nutrition",
    quickTip: "Crunchy fruits & water after snacks protect growing teeth",
    description:
      "Encourage fresh crisp fruits, plenty of water after snacks, and balanced meals to build cavity-resistant enamel.",
    image: "/assets/healthy-smiles/healthy-food-habits.webp",
    objectPosition: "center calc(50% - 30px)",
    accent: "#e8622c",
    tint: "#fff1e8",
    borderTint: "rgba(232, 98, 44, 0.34)",
    icon: "nutrition",
  },
];

function renderHabitIcon(type: ParentGuideItem["icon"]) {
  switch (type) {
    case "brush":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l1.6 3.7L17.5 8l-3.9 1.3L12 13l-1.6-3.7L6.5 8l3.9-1.3L12 3Z" />
          <path d="M5 17.5c2.2-1.8 4.4-1.8 6.6 0 2.2 1.8 4.4 1.8 7.4 0" />
          <circle
            cx="19"
            cy="14"
            r="1.4"
            fill="currentColor"
          />
        </svg>
      );

    case "visit":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 21s-7-4.4-7-10.2V6.3L12 3.5l7 2.8v4.5C19 16.6 12 21 12 21Z" />
          <path d="M9.5 11.8l1.8 1.8 3.6-3.8" />
        </svg>
      );

    case "nutrition":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 6.5c1.8-2.2 4.8-2 6 .5 1.3 2.8.1 8.5-3.2 12-1.2 1.2-2.2.8-2.8 0-.6.8-1.6 1.2-2.8 0C5.9 15.5 4.7 9.8 6 7c1.2-2.5 4.2-2.7 6-.5Z" />
          <path d="M12 6.5c0-2 1-3.5 3-4" />
        </svg>
      );
  }
}

export default function ParentsGuideInteractive({
  fontClassName,
}: {
  fontClassName: string;
}) {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = PARENT_GUIDE[activeStep];

  function navigateStep(direction: -1 | 1) {
    setActiveStep(
      (current) =>
        (current + direction + PARENT_GUIDE.length) %
        PARENT_GUIDE.length
    );
  }

  return (
    <section
      id="parents-guide"
      className={`jp-habits-section scroll-mt-24 ${fontClassName}`}
      aria-labelledby="parents-guide-title"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          navigateStep(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          navigateStep(1);
        }
      }}
    >
      <div
        className="jp-habits-bg-orb jp-habits-bg-orb--left"
        aria-hidden="true"
      />

      <div
        className="jp-habits-bg-orb jp-habits-bg-orb--right"
        aria-hidden="true"
      />

      <div className="jp-habits-inner">

        {/* Section Heading */}

        <Reveal variant="up">
          <header className="jp-habits-header">

            <h2
              id="parents-guide-title"
              className="jp-habits-title"
            >
              <span
                aria-hidden="true"
                className="mr-2"
              >
                ❤️
              </span>

              Simple Steps for a Lifetime of Healthy Smiles
            </h2>

            <p className="jp-habits-subtitle">
              Practical everyday habits that keep your child&apos;s
              teeth strong and every dental visit calm and
              stress-free.
            </p>

          </header>
        </Reveal>

        <div className="jp-habits-stage">

          {/* Left: Interactive Habit Cards */}

          <Reveal variant="left" delayMs={60}>
            <div
              className="jp-habits-deck"
              role="tablist"
              aria-label="Healthy smile habits"
            >
              {PARENT_GUIDE.map((item, index) => {
                const isActive = index === activeStep;

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`${item.id}-tab`}
                    aria-selected={isActive}
                    aria-controls="jp-habits-spotlight"
                    onClick={() => setActiveStep(index)}
                    className={`jp-habit-card ${
                      isActive ? "is-active" : ""
                    }`}
                    style={
                      {
                        "--habit-accent": item.accent,
                        "--habit-tint": item.tint,
                        "--habit-border": item.borderTint,
                      } as React.CSSProperties
                    }
                  >
                    <span
                      className="jp-habit-card-bar"
                      aria-hidden="true"
                    />

                    <div className="jp-habit-card-head">

                      <span className="jp-habit-icon-wrap">
                        {renderHabitIcon(item.icon)}
                      </span>

                      <div className="jp-habit-meta">

                        <div className="jp-habit-kicker-row">
                          <span className="jp-habit-chip">
                            {item.tip}
                          </span>
                        </div>

                        <h3 className="jp-habit-card-title">
                          {item.title}
                        </h3>

                      </div>

                      <span
                        className="jp-habit-state-arrow"
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </span>

                    </div>

                    <div className="jp-habit-body-grid">
                      <div className="jp-habit-body-inner">

                        <p className="jp-habit-desc">
                          {item.description}
                        </p>

                        {/* Display quick tip only when available */}

                        {item.quickTip.trim() !== "" && (
                          <div className="jp-habit-tip-banner">
                            <span aria-hidden="true">★</span>
                            <span>{item.quickTip}</span>
                          </div>
                        )}

                      </div>
                    </div>

                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: Image Only */}

          <Reveal variant="right" delayMs={120}>
            <div
              id="jp-habits-spotlight"
              role="tabpanel"
              aria-labelledby={`${currentStep.id}-tab`}
              className="jp-habits-showcase"
              style={
                {
                  "--stage-accent": currentStep.accent,
                  "--stage-tint": currentStep.tint,
                } as React.CSSProperties
              }
            >
              <div
                className="jp-habits-halo"
                aria-hidden="true"
              />

              <div className="jp-habits-frame">
                <Image
                  key={currentStep.id}
                  src={currentStep.image}
                  alt={currentStep.title}
                  fill
                  sizes="(max-width: 767px) 92vw, 460px"
                  className="jp-habits-photo object-cover"
                  style={{
                    objectPosition:
                      currentStep.objectPosition || "center",
                  }}
                />
              </div>

            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}