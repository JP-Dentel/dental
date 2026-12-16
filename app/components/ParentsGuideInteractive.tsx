"use client";

import { useState } from "react";
import Image from "next/image";

interface ParentGuideItem {
  id: string;
  title: string;
  shortTitle: string;
  tip: string;
  description: string;
  background: string;
  image: string;
}

const PARENT_GUIDE: ParentGuideItem[] = [
  {
    id: "daily-oral-care",
    title: "Daily Oral Care",
    shortTitle: "Brush.",
    tip: "2 mins twice a day",
    description:
      "Turn morning and bedtime brushing into a cheerful family routine using a soft pediatric toothbrush.",
    background: "#B5EAE2",
    image: "/assets/healthy-smiles/daily-oral-care.webp",
  },
  {
    id: "regular-checkups",
    title: "Regular Dental Checkups",
    shortTitle: "Visit.",
    tip: "Every 6 months",
    description:
      "Routine six-month visits help monitor tooth eruption early and keep children completely comfortable at the clinic.",
    background: "#E5DDF5",
    image: "/assets/healthy-smiles/regular-dental-checkups.webp",
  },
  {
    id: "healthy-food",
    title: "Healthy Food Habits",
    shortTitle: "Nourish.",
    tip: "Smile-friendly nutrition",
    description:
      "Encourage crunchy fruits, water after snacks, and balanced meals to build strong, cavity-resistant enamel.",
    background: "#DCEBFA",
    image: "/assets/healthy-smiles/healthy-food-habits.webp",
  },
];

export default function ParentsGuideInteractive({
  fontClassName,
}: {
  fontClassName: string;
}) {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = PARENT_GUIDE[activeStep];

  const stepNumber = String(activeStep + 1).padStart(2, "0");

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
      className={`parents-guide-section scroll-mt-24 ${fontClassName}`}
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
      <div className="parents-guide-inner">

        {/* Corrected Section Heading */}

        <header className="parents-guide-heading">
          <h2 id="parents-guide-title">

            <span
              aria-hidden="true"
              style={{ marginRight: "12px" }}
            >
              🦷
            </span>

            Simple Steps for a Lifetime of{" "}

            <span
              style={{
                color: "#000000",
                fontStyle: "normal",
              }}
            >
              Healthy Smiles
            </span>

          </h2>

          <p>
            Practical everyday habits that keep your child&apos;s
            teeth strong and every dental visit stress-free.
          </p>
        </header>

        <div className="pg-experience">

          {/* Left Side Image */}

          <div className="pg-visual-column">

            <div
              className="pg-arch"
              style={{
                backgroundColor: currentStep.background,
              }}
              aria-live="polite"
            >
              <Image
                key={currentStep.id}
                src={currentStep.image}
                alt={currentStep.title}
                width={350}
                height={350}
                className="pg-illustration-float pg-step-image"
              />
            </div>

            {/* Step Title */}

            <h3
              className="pg-visual-title"
              key={currentStep.id}
            >
              {stepNumber}. {currentStep.shortTitle}
            </h3>

            {/* Navigation Buttons */}

            <div className="pg-controls">

              <button
                className="pg-nav-button"
                type="button"
                aria-label="Previous healthy smile step"
                onClick={() => navigateStep(-1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                className="pg-nav-button"
                type="button"
                aria-label="Next healthy smile step"
                onClick={() => navigateStep(1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>

            </div>
          </div>

          {/* Right Side Accordion */}

          <div
            className="pg-accordion"
            aria-label="Healthy smile habits"
          >
            {PARENT_GUIDE.map((item, index) => {
              const isActive = index === activeStep;

              const number = String(index + 1).padStart(
                2,
                "0"
              );

              return (
                <article
                  className="pg-accordion-item"
                  key={item.id}
                >

                  <h3 className="pg-accordion-heading">

                    <button
                      id={`${item.id}-button`}
                      className="pg-accordion-trigger"
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => setActiveStep(index)}
                    >

                      <span className="pg-accordion-number">
                        {number}
                      </span>

                      <span>{item.title}</span>

                      <span
                        className="pg-accordion-indicator"
                        aria-hidden="true"
                      >
                        {isActive ? "−" : "+"}
                      </span>

                    </button>

                  </h3>

                  {isActive && (
                    <div
                      id={`${item.id}-panel`}
                      className="pg-accordion-panel"
                      role="region"
                      aria-labelledby={`${item.id}-button`}
                    >

                      <p
                        className="pg-description"
                        key={item.id}
                      >
                        {item.description}
                      </p>

                      <p className="pg-highlight">
                        <span
                          className="pg-highlight-dot"
                          aria-hidden="true"
                        />

                        {item.tip}
                      </p>

                    </div>
                  )}

                </article>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}