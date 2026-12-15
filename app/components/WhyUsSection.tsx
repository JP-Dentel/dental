"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import "./WhyUsSection.css";

const WHY_US_FEATURES = [
  {
    id: "gentle-care",
    title: "Gentle, Comfort-Focused Care",
    description:
      "Unhurried appointments with calm communication so children and anxious adults feel completely relaxed.",
  },
  {
    id: "kids-family-suites",
    title: "Dedicated Kids & Family Suites",
    description:
      "Warm pediatric consultation spaces and a welcoming lounge built for infants, children, and seniors.",
  },
  {
    id: "modern-equipment",
    title: "Modern Equipment & Sterilization",
    description:
      "Rotary endodontics, soft-tissue lasers, and hospital-grade sterilization protocols for precise care.",
  },
  {
    id: "transparent-guidance",
    title: "Transparent Treatment Guidance",
    description:
      "Clear explanation of diagnosis, options, and fees upfront before starting any dental procedure.",
  },
];

export default function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="jp-why-section"
      aria-labelledby="jp-why-heading"
    >
      <div className="jp-why-container">
        <div className="jp-why-grid">
          {/* Left Side: Heading + Checklist Timeline */}
          <div className="jp-why-left">
            <Reveal variant="up">
              <h2 id="jp-why-heading" className="jp-why-heading">
                WHY JP DENTAL CARE
              </h2>
            </Reveal>

            <ol className="jp-why-timeline">
              {WHY_US_FEATURES.map((item, idx) => (
                <li key={item.id} className="jp-why-item">
                  <Reveal variant="up" delayMs={idx * 75}>
                    <div className="jp-why-item-row">
                      <span className="jp-why-check-circle" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </span>

                      <div className="jp-why-item-copy">
                        <h3 className="jp-why-item-title">{item.title}</h3>
                        <p className="jp-why-item-desc">{item.description}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Side: Circular Magnifying-Glass Photo Frame */}
          <Reveal variant="right" delayMs={110} className="jp-why-right">
            <div className="jp-magnifier-wrap">
              {/* Angled Metallic Handle */}
              <div className="jp-magnifier-handle" aria-hidden="true">
                <span className="jp-magnifier-neck" />
                <span className="jp-magnifier-grip" />
              </div>

              {/* Metallic Bezel Ring + Lens */}
              <div className="jp-magnifier-ring">
                <div className="jp-magnifier-bezel-inner">
                  <div className="jp-magnifier-lens">
                    <Image
                      src="/assets/clinic-4.jpg"
                      alt="Modern sterilized dental treatment suite at JP Dental Care"
                      fill
                      sizes="(max-width: 767px) 84vw, (max-width: 1024px) 44vw, 440px"
                      quality={95}
                      className="jp-magnifier-photo"
                    />
                    <span className="jp-magnifier-glare" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
