"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

/* Original FAQ Content */

const FAQ_ITEMS = [
  {
    topic: "First Visit",
    color: "#B5EAE2",
    question:
      "At what age should my child have their first pediatric dental visit?",
    answer:
      "We recommend scheduling your child's first dental check-up around their first birthday or within 6 months of the first baby tooth appearing. Early, gentle check-ups let children get comfortable with our friendly kid-focused team while preventing early childhood cavities.",
  },
  {
    topic: "Brave Smiles",
    color: "#E5DDF5",
    question:
      "How do you help anxious or nervous children feel calm during treatment?",
    answer:
      "Our clinic uses Tell-Show-Do behavior guidance, kid-friendly visuals, unhurried appointments, and warm numbing gels before any procedure so children feel relaxed, heard, and fear-free at every visit.",
  },
  {
    topic: "Baby Teeth",
    color: "#F8DCE4",
    question:
      "Are baby teeth really important if they will eventually fall out?",
    answer:
      "Yes! Healthy milk teeth guide permanent teeth into the right position, support clear speech, and help children chew nutritious foods properly. Treating baby teeth early prevents painful infections and future crowding.",
  },
  {
    topic: "Cavity Heroes",
    color: "#DCEBFA",
    question:
      "How can we protect our child's permanent molars from cavities?",
    answer:
      "Routine 6-month check-ups paired with painless Pit & Fissure Sealants and gentle fluoride varnish seal deep chewing grooves on growing molars, dramatically lowering cavity risk during school years.",
  },
  {
    topic: "Smile Growth",
    color: "#F7C9CC",
    question:
      "Do you offer gentle laser tongue-tie release and early bite guidance for kids?",
    answer:
      "Yes! JP Dental Care provides gentle pediatric laser tongue-tie & lip-tie evaluation, painless baby tooth pulp care (pulpectomy), space maintainers, and habit-breaking appliances to guide healthy jaw and smile growth.",
  },
];

/* Destination Positions */

const POSITIONS = [
  { x: 70, y: 105 },
  { x: 225, y: 55 },
  { x: 380, y: 105 },
  { x: 535, y: 55 },
  { x: 690, y: 105 },
];

const ROAD_PATH =
  "M70 105C140 105 155 55 225 55S310 105 380 105S465 55 535 55S620 105 690 105";

/* Reusable Smiling Tooth */

function Tooth() {
  return (
    <g>
      <path
        d="M32 14C12 2 4 17 10 35L17 51Q24 63 26 45Q32 30 38 45Q40 63 47 51L54 35C60 17 52 2 32 14Z"
        fill="#FFFFFF"
        stroke="#77929B"
        strokeWidth="1.4"
      />

      <circle cx="23" cy="27" r="2.5" fill="#202B49" />
      <circle cx="41" cy="27" r="2.5" fill="#202B49" />

      <ellipse
        cx="17"
        cy="34"
        rx="4"
        ry="2.3"
        fill="#F3B8C5"
      />

      <ellipse
        cx="47"
        cy="34"
        rx="4"
        ry="2.3"
        fill="#F3B8C5"
      />

      <path
        d="M25 35Q32 43 39 35"
        fill="none"
        stroke="#202B49"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/* Five Dental Illustrations */

function DentalIllustration({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">

      {/* 01 - First Visit */}

      {index === 0 && (
        <>
          <Tooth />

          <circle
            cx="49"
            cy="47"
            r="11"
            fill="#0E8E97"
          />

          <path
            d="M43 47l4 4 8-9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {/* 02 - Brave Smiles */}

      {index === 1 && (
        <>
          <Tooth />

          <path
            d="M32 55C8 39 19 28 32 39C45 28 56 39 32 55Z"
            fill="#9D7BB4"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </>
      )}

      {/* 03 - Baby Teeth */}

      {index === 2 && (
        <>
          <g transform="translate(0 15) scale(.65)">
            <Tooth />
          </g>

          <g transform="translate(29 2) scale(.55)">
            <Tooth />
          </g>

          <path
            d="M49 43q0 8 8 8q-8 0-8 8q0-8-8-8q8 0 8-8"
            fill="#C37C9D"
          />
        </>
      )}

      {/* 04 - Cavity Heroes */}

      {index === 3 && (
        <>
          <path
            d="M32 3L57 14V33Q54 50 32 61Q10 50 7 33V14Z"
            fill="#77A8CF"
          />

          <g transform="translate(13 10) scale(.6)">
            <Tooth />
          </g>
        </>
      )}

      {/* 05 - Smile Growth */}

      {index === 4 && (
        <>
          <g transform="translate(1 25) scale(.48)">
            <Tooth />
          </g>

          <g transform="translate(23 12) scale(.69)">
            <Tooth />
          </g>

          <path
            d="M10 23Q18 7 31 8M23 2L32 8L25 16"
            fill="none"
            stroke="#D65B6B"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M54 2q0 6 6 6q-6 0-6 6q0-6-6-6q6 0 6-6"
            fill="#D65B6B"
          />
        </>
      )}
    </svg>
  );
}

/* Main FAQ Component */

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const pathRef = useRef<SVGPathElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const progressRef = useRef(0);

  const currentItem = FAQ_ITEMS[activeIndex];

  /* Previous and Next Navigation */

  function navigate(direction: number) {
    setActiveIndex(
      (current) =>
        (current + direction + FAQ_ITEMS.length) %
        FAQ_ITEMS.length
    );
  }

  /* Smooth Movement Along the Curved Road */

  useEffect(() => {
    const path = pathRef.current;
    const ring = ringRef.current;

    if (!path || !ring) return;

    const start = progressRef.current;
    const target = activeIndex / (FAQ_ITEMS.length - 1);

    const totalLength = path.getTotalLength();
    const startTime = performance.now();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = reducedMotion ? 0 : 650;

    let animationFrame = 0;

    function animate(now: number) {
      const progress =
        duration === 0
          ? 1
          : Math.min((now - startTime) / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 3);

      const position =
        start + (target - start) * eased;

      progressRef.current = position;

      const point = path!.getPointAtLength(
        totalLength * position
      );

      ring!.setAttribute("cx", String(point.x));
      ring!.setAttribute("cy", String(point.y));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    }

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [activeIndex]);

  return (
    <section
      id="faq"
      className="jp-kids-faq"
      aria-labelledby="faq-title"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          navigate(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          navigate(1);
        }
      }}
    >
      <div className="jp-faq-container">

        {/* Original Website Heading Font */}

        <Reveal className="jp-faq-heading">

          <h2 id="faq-title" className="jp-sec-title">
            <span
              aria-hidden="true"
              className="jp-faq-heading-emoji"
            >
              🦷
            </span>{" "}
            Kids &amp; Pediatric Dental FAQs
          </h2>

          <p className="jp-sec-subtitle">
            Everything parents need to know about gentle,
            fear-free pediatric dental care, cavity
            prevention, and healthy growing smiles for your
            little ones.
          </p>

        </Reveal>

        {/* Curved Adventure Path */}

        <Reveal delayMs={100}>
          <div className="jp-faq-journey">

            <svg
              className="jp-faq-road"
              viewBox="0 0 760 195"
              aria-hidden="true"
            >
              {/* Mint Green Road */}

              <path
                ref={pathRef}
                d={ROAD_PATH}
                fill="none"
                stroke="#CFE9DF"
                strokeWidth="22"
                strokeLinecap="round"
              />

              {/* White Dashed Line */}

              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="6 8"
              />

              {/* Moving Selection Indicator */}

              <circle
                ref={ringRef}
                cx="70"
                cy="105"
                r="44"
                fill="none"
                stroke="#0E8E97"
                strokeWidth="1.7"
                strokeDasharray="4 4"
                className="jp-faq-selection-ring"
              />

            </svg>

            {/* Clickable Dental Destinations */}

            {FAQ_ITEMS.map((item, index) => (
              <button
                key={item.topic}
                type="button"
                className={`jp-faq-station ${
                  activeIndex === index
                    ? "jp-faq-station-active"
                    : ""
                }`}
                style={{
                  left: `${POSITIONS[index].x / 760 * 100}%`,
                  top: `${POSITIONS[index].y / 195 * 100}%`,
                }}
                aria-label={`Stop ${index + 1}: ${item.topic}`}
                aria-pressed={activeIndex === index}
                aria-controls="jp-faq-answer-panel"
                onClick={() => setActiveIndex(index)}
              >
                <span
                  className="jp-faq-station-image"
                  style={{
                    backgroundColor: item.color,
                  }}
                >
                  <DentalIllustration index={index} />
                </span>

                <span className="jp-faq-station-number">
                  {index + 1}
                </span>

                <span className="jp-faq-station-label">
                  {item.topic}
                </span>

              </button>
            ))}

          </div>
        </Reveal>

        {/* Dynamic Question and Answer */}

        <div
          id="jp-faq-answer-panel"
          className="jp-faq-answer-area"
          aria-live="polite"
        >

          {/* Changing Bottom Illustration */}

          <div
            key={`mascot-${activeIndex}`}
            className="jp-faq-mascot"
            style={{
              backgroundColor: currentItem.color,
            }}
          >
            <DentalIllustration index={activeIndex} />
          </div>

          {/* Original Question and Answer */}

          <div
            key={`answer-${activeIndex}`}
            className="jp-faq-answer-content"
          >
            <p className="jp-faq-stop-label">
              STOP {activeIndex + 1} —{" "}
              {currentItem.topic.toUpperCase()}
            </p>

            {/* Updated Question Heading Font */}

            <h3 className="jp-sec-title jp-faq-question">
              {currentItem.question}
            </h3>

            <p className="jp-faq-answer">
              {currentItem.answer}
            </p>

          </div>
        </div>

        {/* Navigation Buttons */}

        <div className="jp-faq-navigation">

          <button
            className="jp-faq-arrow"
            type="button"
            aria-label="Previous question"
            onClick={() => navigate(-1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>

          <span>Little Smile Adventure</span>

          <button
            className="jp-faq-arrow"
            type="button"
            aria-label="Next question"
            onClick={() => navigate(1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

        </div>
      </div>

      {/* Component-Specific CSS */}

      <style>{`

        /* Main Section */

        #faq.jp-kids-faq {
          width: 100%;
          background: #FFFFFF;
          color: #202B49;
          font-family: inherit;
          padding: 28px 5%;
          scroll-margin-top: 100px;
          border: none;
          box-shadow: none;
          box-sizing: border-box;
        }

        #faq.jp-kids-faq *,
        #faq.jp-kids-faq *::before,
        #faq.jp-kids-faq *::after {
          box-sizing: border-box;
        }

        #faq .jp-faq-container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
        }

        #faq button {
          font-family: inherit;
        }

        /* Main Heading - Original Website Typography */

        #faq .jp-faq-heading {
          text-align: center;
          margin-bottom: 16px;
        }

        #faq .jp-faq-heading h2 {
          margin: 0 0 12px;
          text-align: center;
        }

        /* Heading Emoji */

        #faq .jp-faq-heading-emoji {
          display: inline-block;
          margin-inline-end: 0.15em;
          vertical-align: -0.05em;
        }

        #faq .jp-faq-heading p {
          max-width: 850px;
          margin: 0 auto;
          font-size: 15px;
          line-height: 1.8;
          color: #526477;
        }

        /* Adventure Road */

        #faq .jp-faq-journey {
          position: relative;
          width: 100%;
          max-width: 1100px;
          aspect-ratio: 760 / 195;
          margin: 20px auto 12px;
          background: transparent;
          border: none;
          box-shadow: none;
        }

        #faq .jp-faq-road {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          background: transparent;
        }

        #faq .jp-faq-selection-ring {
          pointer-events: none;
        }

        /* Interactive Dental Illustrations */

        #faq .jp-faq-station {
          position: absolute;
          width: 9.5%;
          aspect-ratio: 1;
          padding: 0;
          transform: translate(-50%, -50%);
          background: transparent;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          z-index: 2;
          transition: scale 0.3s ease;
        }

        #faq .jp-faq-station:hover {
          scale: 1.08;
        }

        #faq .jp-faq-station:focus-visible {
          outline: 2px solid #0E8E97;
          outline-offset: 5px;
        }

        #faq .jp-faq-station-image {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid #FFFFFF;
          padding: 5px;
          border-radius: 50%;
          transition: transform 0.3s ease;
        }

        #faq .jp-faq-station-image svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        #faq .jp-faq-station-active
        .jp-faq-station-image {
          transform: scale(1.04);
        }

        /* Destination Number */

        #faq .jp-faq-station-number {
          position: absolute;
          right: -5%;
          top: -4%;
          width: 28%;
          aspect-ratio: 1;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: #FFFFFF;
          background: #202B49;
          font-size: 12px;
          font-weight: 600;
        }

        /* Destination Label */

        #faq .jp-faq-station-label {
          position: absolute;
          top: 122%;
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          font-size: 15px;
          font-weight: 600;
          color: #202B49;
          transition: color 0.3s ease;
        }

        #faq .jp-faq-station-active
        .jp-faq-station-label {
          color: #0E8E97;
        }

        /* Bottom Question and Answer Layout */

        #faq .jp-faq-answer-area {
          display: grid;
          grid-template-columns: 150px minmax(0, 1fr);
          align-items: center;
          gap: 30px;
          min-height: 195px;
          padding: 22px 15px 15px;
          background: transparent;
          border-top: 1px solid #CFE9DF;
        }

        /* Dynamic Bottom Image */

        #faq .jp-faq-mascot {
          width: 140px;
          height: 140px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          padding: 20px;
          animation:
            jpFaqMascotFloat 3.5s ease-in-out infinite;
        }

        #faq .jp-faq-mascot svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        /* Question and Answer */

        #faq .jp-faq-answer-content {
          animation: jpFaqAnswerReveal 0.4s ease both;
        }

        #faq .jp-faq-stop-label {
          color: #0E8E97;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
          margin: 0 0 10px;
        }

        /* UPDATED: SAME FONT AS MAIN HEADING */

        #faq .jp-faq-question {
          font-size: clamp(18px, 1.8vw, 24px);
          line-height: 1.5;
          margin: 0 0 12px;
          text-align: left;
        }

        /* Original Answer Font */

        #faq .jp-faq-answer {
          color: #526477;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.8;
          margin: 0;
        }

        /* Navigation */

        #faq .jp-faq-navigation {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 10px;
        }

        #faq .jp-faq-navigation span {
          color: #526477;
          font-size: 13px;
          font-weight: 500;
        }

        #faq .jp-faq-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border: 1px solid #B8D8D4;
          border-radius: 50%;
          background: #FFFFFF;
          color: #202B49;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        #faq .jp-faq-arrow svg {
          width: 20px;
          height: 20px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        #faq .jp-faq-arrow:hover {
          background: #0E8E97;
          color: #FFFFFF;
          border-color: #0E8E97;
        }

        #faq .jp-faq-arrow:focus-visible {
          outline: 2px solid #0E8E97;
          outline-offset: 4px;
        }

        /* Animations */

        @keyframes jpFaqMascotFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes jpFaqAnswerReveal {
          from {
            opacity: 0;
            transform: translateY(6px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Desktop - Single Screen Layout */

        @media (min-width: 1024px) {

          #faq.jp-kids-faq {
            min-height: calc(100dvh - 100px);
            display: flex;
            align-items: center;
          }

          #faq .jp-faq-container {
            width: 100%;
          }
        }

        /* Compact Laptop Layout */

        @media (min-width: 1024px)
        and (max-height: 800px) {

          #faq.jp-kids-faq {
            padding-top: 16px;
            padding-bottom: 16px;
          }

          #faq .jp-faq-journey {
            max-width: 900px;
            margin-top: 12px;
          }

          #faq .jp-faq-answer-area {
            min-height: 175px;
            padding-top: 16px;
          }

          #faq .jp-faq-mascot {
            width: 115px;
            height: 115px;
          }
        }

        /* Tablet Responsive */

        @media (max-width: 768px) {

          #faq.jp-kids-faq {
            padding: 25px 4%;
          }

          #faq .jp-faq-heading p {
            font-size: 13px;
          }

          #faq .jp-faq-station-label {
            font-size: 11px;
          }

          #faq .jp-faq-station-number {
            font-size: 9px;
          }

          #faq .jp-faq-answer-area {
            grid-template-columns: 100px minmax(0, 1fr);
            gap: 18px;
          }

          #faq .jp-faq-mascot {
            width: 95px;
            height: 95px;
            padding: 12px;
          }

          #faq .jp-faq-answer {
            font-size: 14px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 480px) {

          #faq .jp-faq-journey {
            margin: 18px auto 15px;
          }

          #faq .jp-faq-station-image {
            padding: 1px;
            border-width: 2px;
          }

          #faq .jp-faq-station-label {
            font-size: 9px;
            white-space: normal;
            min-width: 52px;
            text-align: center;
          }

          #faq .jp-faq-station-number {
            font-size: 8px;
          }

          #faq .jp-faq-answer-area {
            grid-template-columns: 75px minmax(0, 1fr);
            gap: 12px;
            padding-left: 0;
            padding-right: 0;
          }

          #faq .jp-faq-mascot {
            width: 70px;
            height: 70px;
            padding: 8px;
          }

          #faq .jp-faq-question {
            font-size: 16px;
          }

          #faq .jp-faq-answer {
            font-size: 13px;
          }

          #faq .jp-faq-stop-label {
            font-size: 10px;
          }

          #faq .jp-faq-navigation span {
            font-size: 11px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {

          #faq .jp-faq-mascot,
          #faq .jp-faq-answer-content {
            animation: none;
          }

          #faq .jp-faq-station,
          #faq .jp-faq-station-image,
          #faq .jp-faq-arrow {
            transition: none;
          }
        }

      `}</style>
    </section>
  );
}