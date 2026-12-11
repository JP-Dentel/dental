"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import "./BeforeAfterSection.css";

interface SmileCase {
  id: string;
  tag: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  duration: string;
}

const SMILE_CASES: SmileCase[] = [
  {
    id: "case-whitening-gap",
    tag: "Cosmetic & Composite",
    title: "Gap Closure & Smile Brightening",
    description:
      "Conservative tooth-colored composite bonding paired with enamel-safe brightening for a natural, balanced smile.",
    beforeImage: "/assets/before-after/case1-before.jpg",
    afterImage: "/assets/before-after/case1-after.jpg",
    duration: "Single-Visit Aesthetic Care",
  },
  {
    id: "case-aligners",
    tag: "Orthodontics & Aligners",
    title: "Clear Aligner Smile Alignment",
    description:
      "Gentle removable clear aligner therapy to correct mild crowding and align front teeth without metal brackets.",
    beforeImage: "/assets/before-after/case2-before.jpg",
    afterImage: "/assets/before-after/case2-after.jpg",
    duration: "Precision Aligner Guided",
  },
];

function SmileComparisonCard({ item }: { item: SmileCase }) {
  const [position, setPosition] = useState(50);

  return (
    <article className="jp-ba-card">
      <div className="jp-ba-stage">
        {/* After Image (Full Base) */}
        <Image
          src={item.afterImage}
          alt={`${item.title} — After treatment`}
          fill
          sizes="(max-width: 900px) 95vw, 46vw"
          className="jp-ba-img"
        />

        {/* Before Image (Clipped by Slider Percentage) */}
        <div
          className="jp-ba-before-layer"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.beforeImage}
            alt={`${item.title} — Before treatment`}
            fill
            sizes="(max-width: 900px) 95vw, 46vw"
            className="jp-ba-img"
          />
        </div>

        {/* Labels */}
        <span className="jp-ba-pill jp-ba-pill--before">Before</span>
        <span className="jp-ba-pill jp-ba-pill--after">After</span>

        {/* Divider Line & Handle */}
        <div
          className="jp-ba-divider"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="jp-ba-handle">
            <span>↔</span>
          </div>
        </div>

        {/* Accessible Range Slider Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
          className="jp-ba-range"
        />
      </div>

      <div className="jp-ba-body">
        <div className="jp-ba-meta-row">
          <span className="jp-ba-tag">{item.tag}</span>
          <span className="jp-ba-duration">{item.duration}</span>
        </div>

        <h3 className="jp-ba-title">{item.title}</h3>
        <p className="jp-ba-desc">{item.description}</p>

        <div className="jp-ba-quick-btns">
          <button
            type="button"
            className={`jp-ba-preset ${position >= 85 ? "is-active" : ""}`}
            onClick={() => setPosition(92)}
          >
            View Before
          </button>
          <button
            type="button"
            className={`jp-ba-preset ${position > 20 && position < 80 ? "is-active" : ""}`}
            onClick={() => setPosition(50)}
          >
            50 / 50
          </button>
          <button
            type="button"
            className={`jp-ba-preset ${position <= 15 ? "is-active" : ""}`}
            onClick={() => setPosition(8)}
          >
            View After
          </button>
        </div>
      </div>
    </article>
  );
}

export default function BeforeAfterSection() {
  return (
    <section
      id="smile-gallery"
      className="jp-ba-section scroll-mt-24"
      aria-labelledby="jp-ba-heading"
    >
      <div className="jp-ba-container">
        <Reveal className="jp-ba-header">
          <span className="jp-sec-eyebrow">SMILE TRANSFORMATIONS</span>
          <h2 id="jp-ba-heading" className="jp-sec-title">
            Before &amp; After Smile Gallery
          </h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Drag the slider across each smile preview to see how gentle,
            conservative dentistry restores confidence and harmony.
          </p>
        </Reveal>

        <div className="jp-ba-grid">
          {SMILE_CASES.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 100}>
              <SmileComparisonCard item={item} />
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={160} className="jp-ba-footer">
          <p className="jp-ba-note">
            Clinical outcomes vary per individual. Book an examination for a
            personalized smile assessment.
          </p>
          <Link href="/#contact-us" className="jp-ba-cta">
            Book Smile Assessment →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
