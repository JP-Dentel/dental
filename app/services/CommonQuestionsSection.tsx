"use client";

import React, { useState } from "react";
import "./common-questions.css";

export interface FaqItem {
  q: string;
  a: string;
}

interface CommonQuestionsSectionProps {
  faqs: FaqItem[];
  serviceTitle: string;
  isKidsCategory: boolean;
}

type AccentTone = "teal" | "olive" | "lavender";

const TONE_CYCLE: AccentTone[] = ["teal", "olive", "lavender"];

function getToneForIndex(index: number): AccentTone {
  return TONE_CYCLE[index % TONE_CYCLE.length];
}

/**
 * Lightweight inline dental icon for each question row and the answer panel.
 * Cycles through clean clinical motifs (shield, tooth, mirror, heart-tooth).
 */
function QuestionDentalIcon({ index }: { index: number }) {
  const variant = index % 4;

  if (variant === 0) {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3L5 6v5.5c0 4.5 3 8.5 7 9.5 4-1 7-5 7-9.5V6l-7-3z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12.2l1.8 1.8 3.5-3.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 5.2C8.5 2.8 5 4.8 5.5 9.2c.4 3.4 1.6 9.8 3.6 9.8 1.5 0 1.4-4.2 2.9-4.2s1.4 4.2 2.9 4.2c2 0 3.2-6.4 3.6-9.8.5-4.4-3-6.4-6.5-4z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="5.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M14.5 14.5L19.5 19.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-9.6A4.2 4.2 0 019.2 6c1.2 0 2.2.6 2.8 1.5A3.4 3.4 0 0114.8 6 4.2 4.2 0 0119 10.4C19 15.6 12 20 12 20z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CommonQuestionsSection({
  faqs,
  serviceTitle,
  isKidsCategory,
}: CommonQuestionsSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  const desktopIndex = activeIndex !== null ? activeIndex : 0;
  const activeFaq = faqs[desktopIndex] || faqs[0];
  const activeTone = getToneForIndex(desktopIndex);

  const handleQuestionClick = (index: number) => {
    // On mobile, allow collapsing the currently open item; on desktop, keep one selected
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setActiveIndex((prev) => (prev === index ? null : index));
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section
      className="jp-cq-section"
      aria-labelledby="jp-cq-heading"
    >
      <div className="jp-sd-container jp-cq-container">
        {/* Top Editorial Header */}
        <div className="jp-cq-header">
          <div className="jp-cq-header-copy">
            <h2 id="jp-cq-heading" className="jp-cq-title">
              Common Questions About {serviceTitle}
            </h2>
            <p className="jp-cq-desc">
              {isKidsCategory
                ? "Little questions, big reassurance — everything parents want to know about their child's care."
                : "Clear, honest answers about your treatment, comfort, and recovery at JP Dental Care."}
            </p>
          </div>
        </div>

        {/* Interactive Two-Column FAQ Layout */}
        <div className="jp-cq-grid">
          {/* Left Side: Questions List */}
          <div className="jp-cq-list-col">
            <h3 className="jp-cq-subhead">Common Questions</h3>

            <div className="jp-cq-list" role="list">
              {faqs.map((faq, index) => {
                const tone = getToneForIndex(index);
                const isSelected = activeIndex === index;
                const isDesktopSelected = desktopIndex === index;
                const answerId = `jp-cq-mobile-answer-${index}`;

                return (
                  <div
                    key={faq.q}
                    className={`jp-cq-item jp-cq-tone--${tone} ${
                      isSelected ? "is-open" : ""
                    } ${isDesktopSelected ? "is-active" : ""}`}
                    role="listitem"
                  >
                    <button
                      type="button"
                      className="jp-cq-btn"
                      onClick={() => handleQuestionClick(index)}
                      aria-expanded={isSelected}
                      aria-controls={answerId}
                    >
                      <span className="jp-cq-icon-circle" aria-hidden="true">
                        <QuestionDentalIcon index={index} />
                      </span>

                      <span className="jp-cq-q-text">
                        <span>{faq.q}</span>
                        <span className="jp-cq-underline" aria-hidden="true" />
                      </span>

                      {/* Desktop Chevron */}
                      <span className="jp-cq-chevron" aria-hidden="true">
                        <svg viewBox="0 0 20 20" fill="none">
                          <path
                            d="M7.5 5L12.5 10L7.5 15"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>

                      {/* Mobile Plus/Minus */}
                      <span className="jp-cq-plusminus" aria-hidden="true">
                        {isSelected ? "−" : "+"}
                      </span>
                    </button>

                    {/* Mobile Inline Accordion Answer */}
                    <div
                      id={answerId}
                      className={`jp-cq-mobile-answer ${
                        isSelected ? "is-expanded" : ""
                      }`}
                    >
                      <div className="jp-cq-mobile-answer-inner">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Dynamic Answer Panel (Desktop/Tablet) */}
          <div className="jp-cq-panel-col">
            <div
              key={desktopIndex}
              className={`jp-cq-panel jp-cq-panel--${activeTone}`}
              role="region"
              aria-live="polite"
              aria-label="Selected answer"
            >
              <div className="jp-cq-panel-icon" aria-hidden="true">
                <QuestionDentalIcon index={desktopIndex} />
              </div>

              <h4 className="jp-cq-panel-q">{activeFaq.q}</h4>
              <p className="jp-cq-panel-a">{activeFaq.a}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
