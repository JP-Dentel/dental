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
  isPhoto?: boolean;
  objectPosition?: string;
}

const PARENT_GUIDE: ParentGuideItem[] = [
  {
    id: "daily-oral-care",
    title: "Daily Oral Care",
    shortTitle: "Brush.",
    tip: "2 mins twice a day",
    description:
      "Turn morning and bedtime brushing into a cheerful family routine using a soft pediatric toothbrush.",
    background: "transparent",
    image: "/assets/healthy-smiles/daily-oral-care-photo.webp",
    isPhoto: true,
  },
  {
    id: "regular-checkups",
    title: "Regular Dental Checkups",
    shortTitle: "Visit.",
    tip: "Every 6 months",
    description:
      "Routine six-month visits help monitor tooth eruption early and keep children completely comfortable at the clinic.",
    background: "transparent",
    image: "/assets/healthy-smiles/regular-checkups-photo.webp",
    isPhoto: true,
  },
  {
    id: "healthy-food",
    title: "Healthy Food Habits",
    shortTitle: "Nourish.",
    tip: "Smile-friendly nutrition",
    description:
      "Encourage crunchy fruits, water after snacks, and balanced meals to build strong, cavity-resistant enamel.",
    background: "transparent",
    image: "/assets/healthy-smiles/healthy-food-habits-photo.webp",
    isPhoto: true,
    objectPosition: "48% center",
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
      style={{
        paddingTop: "28px",
        paddingBottom: "22px",
        marginTop: 0,
        marginBottom: 0,
        scrollMarginTop: "110px",
      }}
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

        {/* Section Heading */}
        <header
          className="parents-guide-heading"
          style={{
            width: "100%",
            maxWidth: "100%",
            marginTop: 0,
            marginBottom: "18px",
            paddingBottom: 0,
            textAlign: "center",
          }}
        >
          <h2
            id="parents-guide-title"
            style={{
              marginTop: 0,
              marginBottom: 0,
              lineHeight: 1.3,
              fontStyle: "normal",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                marginRight: "12px",
              }}
            >
              ❤️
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

          {/* Section Description */}
          <p
            style={{
              width: "100%",
              maxWidth: "1100px",
              margin: "10px auto 0",
              padding: 0,
              textAlign: "center",
              lineHeight: 1.6,
              textWrap: "balance",
            }}
          >
            Practical everyday habits that keep your child&apos;s
            teeth strong and every dental visit stress-free.
          </p>
        </header>

        {/* Main Layout */}
        <div
          className="pg-experience"
          style={{
            marginTop: 0,
            marginBottom: 0,
            paddingTop: 0,
            paddingBottom: 0,
            alignItems: "start",
          }}
        >

          {/* Left Side Image */}
          <div
            className="pg-visual-column"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: 0,
              marginTop: 0,
              marginBottom: 0,
              paddingTop: 0,
              paddingBottom: 0,
              minHeight: 0,
            }}
          >
            {/* Arch Shaped Image */}
            <div
              className={`pg-arch${
                currentStep.isPhoto ? " pg-arch--photo" : ""
              }`}
              style={{
                position: "relative",
                backgroundColor: currentStep.background,
                marginTop: 0,
                marginBottom: 0,
                overflow: "hidden",
              }}
            >
              {currentStep.isPhoto ? (
                <Image
                  key={currentStep.id}
                  src={currentStep.image}
                  alt={currentStep.title}
                  fill
                  sizes="(max-width: 680px) 100vw, 440px"
                  className="pg-step-photo object-cover"
                  style={{
                    objectPosition:
                      currentStep.objectPosition || "center",
                  }}
                  priority
                />
              ) : (
                <Image
                  key={currentStep.id}
                  src={currentStep.image}
                  alt={currentStep.title}
                  width={350}
                  height={350}
                  className="pg-illustration-float pg-step-image"
                />
              )}
            </div>

            {/* Centered Step Title Without Arrows */}
            <h3
              className="pg-visual-title"
              aria-live="polite"
              aria-atomic="true"
              style={{
                display: "block",
                position: "static",
                width: "100%",
                textAlign: "center",
                margin: "8px 0 0",
                padding: 0,
                fontSize: "clamp(20px, 1.8vw, 28px)",
                fontWeight: 700,
                lineHeight: 1.2,
                color: "#1C2947",
              }}
            >
              {stepNumber}. {currentStep.shortTitle}
            </h3>
          </div>

          {/* Right Side Accordion */}
          <div
            className="pg-accordion"
            role="group"
            aria-label="Healthy smile habits"
            style={{
              marginTop: 0,
              marginBottom: 0,
              paddingTop: 0,
              paddingBottom: 0,
            }}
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
                  {/* Accordion Heading */}
                  <h3 className="pg-accordion-heading">
                    <button
                      id={`${item.id}-button`}
                      className="pg-accordion-trigger"
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => setActiveStep(index)}
                    >
                      {/* Step Number */}
                      <span className="pg-accordion-number">
                        {number}
                      </span>

                      {/* Step Name */}
                      <span>{item.title}</span>

                      {/* Plus and Minus Indicator */}
                      <span
                        className="pg-accordion-indicator"
                        aria-hidden="true"
                      >
                        {isActive ? "−" : "+"}
                      </span>
                    </button>
                  </h3>

                  {/* Accordion Description */}
                  <div
                    id={`${item.id}-panel`}
                    className="pg-accordion-panel"
                    role="region"
                    aria-labelledby={`${item.id}-button`}
                    hidden={!isActive}
                    style={
                      !isActive
                        ? { display: "none" }
                        : undefined
                    }
                  >
                    <p className="pg-description">
                      {item.description}
                    </p>

                    {/* Highlighted Tip */}
                    <p className="pg-highlight">
                      <span
                        className="pg-highlight-dot"
                        aria-hidden="true"
                      />

                      {item.tip}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}