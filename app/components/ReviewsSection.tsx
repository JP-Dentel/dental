"use client";

import { useState, type CSSProperties } from "react";
import Reveal from "./Reveal";

/* Google Reviews Link */

const GOOGLE_REVIEW_URL =
  "https://www.google.com/maps/place/JP+Dental+Care/@11.1107436,78.0071006,17z/data=!4m18!1m9!3m8!1s0x3babd5991136ad13:0x17b24edccd9a891e!2sJP+Dental+Care!8m2!3d11.1107436!4d78.0071006!9m1!1b1!16s%2Fg%2F11z_w8409y!3m7!1s0x3babd5991136ad13:0x17b24edccd9a891e!8m2!3d11.1107436!4d78.0071006!9m1!1b1!16s%2Fg%2F11z_w8409y?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D";

/* Patient Review Interface */

interface PatientReview {
  id: string;
  name: string;
  initials: string;
  relation: string;
  treatment: string;
  rating: number;
  date: string;
  quote: string;
  avatarTone: "navy" | "teal" | "mint" | "violet";
}

/* Original Patient Reviews */

const REVIEWS: PatientReview[] = [
  {
    id: "rev-1",
    name: "Priya Karthikeyan",
    initials: "PK",
    relation: "Parent of 5-year-old",
    treatment: "Pediatric Checkup",
    rating: 5,
    date: "2 weeks ago",
    quote:
      "My daughter used to be terrified of dental clinics, but the doctor explained every step playfully and calmly. She walked out smiling and excited for her next checkup.",
    avatarTone: "teal",
  },
  {
    id: "rev-2",
    name: "Aravind Subramanian",
    initials: "AS",
    relation: "Family Patient",
    treatment: "Preventive Care",
    rating: 5,
    date: "1 month ago",
    quote:
      "Spotlessly clean clinic with zero wait time. They took the time to show us X-rays clearly and suggested only what was genuinely needed for our whole family.",
    avatarTone: "navy",
  },
  {
    id: "rev-3",
    name: "Meenakshi Sundaram",
    initials: "MS",
    relation: "Parent of 8-year-old",
    treatment: "Painless Filling",
    rating: 5,
    date: "1 month ago",
    quote:
      "Our son needed a cavity filling and did not feel a single pinch. The patience, gentle hand, and warm reassurance made all the difference for both of us.",
    avatarTone: "violet",
  },
  {
    id: "rev-4",
    name: "Vigneshwaran R.",
    initials: "VR",
    relation: "Adult Care",
    treatment: "Root Canal & Crown",
    rating: 5,
    date: "2 months ago",
    quote:
      "Had a completely pain-free root canal experience. Everything from diagnosis to aftercare instructions was transparent, polite, and reassuring.",
    avatarTone: "mint",
  },
  {
    id: "rev-5",
    name: "Divya Narayanan",
    initials: "DN",
    relation: "Parent of Twins",
    treatment: "Kids Preventive Sealants",
    rating: 5,
    date: "2 months ago",
    quote:
      "The clinic feels so welcoming for kids. Both of my twins sat comfortably for their preventive sealants and learned proper brushing habits without any fuss.",
    avatarTone: "teal",
  },
  {
    id: "rev-6",
    name: "Lakshmi Balasubramanian",
    initials: "LB",
    relation: "Senior Patient",
    treatment: "Dental Restoration",
    rating: 5,
    date: "3 months ago",
    quote:
      "Truly caring doctors who listen patiently to seniors. My restoration fits naturally and comfortably, and the follow-up care has been wonderful.",
    avatarTone: "navy",
  },
];

/* Star Rating Component */

function StarRow({ rating }: { rating: number }) {
  return (
    <div
      className="jp-review-stars"
      aria-label={`${rating} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          className={`jp-review-star ${
            idx < rating ? "is-filled" : ""
          }`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z" />
        </svg>
      ))}
    </div>
  );
}

/* Main Reviews Section */

export default function ReviewsSection() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="review"
      className="jp-reviews-section"
      aria-labelledby="jp-reviews-heading"
    >
      <div className="jp-reviews-container">

        {/* =====================================
            SECTION HEADING
        ===================================== */}

        <div className="jp-reviews-top">

          <Reveal variant="left" className="jp-reviews-header">

            <h2
              id="jp-reviews-heading"
              className="jp-reviews-title"
            >
              <span
                aria-hidden="true"
                className="mr-2"
              >
                ⭐
              </span>

              Smiles &amp; Stories From Our Happy Families
            </h2>

            <p className="jp-reviews-subtitle">
              Hear why parents, children, and multi-generational
              families trust JP Dental Care for calm, gentle
              dentistry.
            </p>

          </Reveal>

          {/* Google Reviews Button */}

          <Reveal variant="right" delayMs={80}>
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="jp-reviews-summary-card"
            aria-label="Google Reviews for JP Dental Care (opens in a new tab)"
            style={{
              textDecoration: "none",
              color: "inherit",
              cursor: "pointer",
            }}
          >

            {/* Google Logo */}

            <div
              className="jp-reviews-google-badge"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                className="jp-reviews-google-icon"
              >
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />

                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />

                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />

                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            </div>

            <div className="jp-reviews-score-block">
              <span className="jp-reviews-score-caption">
                Google Reviews
              </span>
            </div>

          </a>
          </Reveal>

        </div>

        {/* =====================================
            INFINITE REVIEW CAROUSEL
        ===================================== */}

        <Reveal variant="up" delayMs={120}>
        <div className="jp-reviews-carousel">

          {/* Keyboard Accessible Pause Button */}

          <button
            type="button"
            className="jp-loop-toggle"
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? "Resume reviews" : "Pause reviews"}
          </button>

          {/* Review Viewport */}

          <div
            className="jp-reviews-viewport jp-loop-window"
            role="region"
            aria-label="Patient reviews"
            data-paused={paused}
            onClick={() => setPaused((value) => !value)}
            tabIndex={0}
          >

            {/* Infinite Scrolling Track */}

            <div
              className="jp-reviews-track"
              style={
                {
                  "--review-count": REVIEWS.length,
                } as CSSProperties
              }
            >

              {[...REVIEWS, ...REVIEWS].map(
                (review, index) => (

                  <article
                    key={`${review.id}-${index}`}
                    aria-hidden={index >= REVIEWS.length}
                    className={`jp-review-card tone-${
                      (index % REVIEWS.length) % 6
                    }`}
                  >

                    {/* Smile-Shaped Review Card */}

                    <div className="jp-smile">

                      {/* Rating and Treatment */}

                      <div className="jp-review-card-head">

                        <div className="jp-review-rating-wrap">

                          <StarRow rating={review.rating} />

                          <span className="jp-review-rating-text">
                            {review.rating.toFixed(1)}
                          </span>

                        </div>

                        <span className="jp-review-tag">
                          {review.treatment}
                        </span>

                      </div>

                      {/* Review Description */}

                      <div className="jp-review-quote-wrap">

                        {/* Decorative Quotation Mark */}

                        <svg
                          className="jp-review-quote-mark"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M9.5 6C5.9 6 3 8.9 3 12.5V19h6v-6H5.8c.4-2 2-3.5 4.2-3.8V6zm11 0C16.9 6 14 8.9 14 12.5V19h6v-6h-3.2c.4-2 2-3.5 4.2-3.8V6z" />
                        </svg>

                        <p className="jp-review-quote">
                          {review.quote}
                        </p>

                      </div>

                    </div>

                    {/* =====================================
                        FLOATING PATIENT AVATAR
                    ===================================== */}

                    <footer className="jp-review-footer">

                      <div
                        className={`jp-review-avatar jp-review-avatar--${review.avatarTone}`}
                        aria-hidden="true"
                      >
                        {review.initials}
                      </div>

                      {/* Patient Information */}

                      <div className="jp-review-author">

                        <div className="jp-review-name-row">

                          <h3 className="jp-review-name">
                            {review.name}
                          </h3>

                          {/* Verified Badge */}

                          <span
                            className="jp-review-verified"
                            title="Verified Patient"
                            aria-label="Verified Patient"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M12 2l2.4 1.9 3-.3 1.2 2.8 2.6 1.5-.6 3 .9 2.9-2 2.3.2 3-2.9.9-1.8 2.4-3-.5-3 .5-1.8-2.4-2.9-.9.2-3-2-2.3.9-2.9-.6-3 2.6-1.5L6.6 3.6l3 .3L12 2zm-1.1 13.2l5-5-1.4-1.4-3.6 3.6-1.6-1.6-1.4 1.4 3 3z" />
                            </svg>
                          </span>

                        </div>

                        {/* Patient Relation and Date */}

                        <span className="jp-review-meta">
                          {review.relation} · {review.date}
                        </span>

                      </div>

                    </footer>

                  </article>

                )
              )}

            </div>

          </div>

        </div>
        </Reveal>

      </div>

      {/* =====================================
          COMPLETE REVIEW SECTION CSS
      ===================================== */}

      <style>{`

        /* Main Section Background */

        #review.jp-reviews-section {
          width: 100%;
          background: linear-gradient(
            120deg,
            #F7FDFC,
            #EFFBFB
          );

          color: #101936;
          padding: clamp(36px, 3.8vw, 68px) 3.6%;
          scroll-margin-top: 105px;
          overflow: hidden;
        }

        #review *,
        #review {
          box-sizing: border-box;
        }

        #review .jp-reviews-container {
          width: 100%;
          max-width: 1550px;
          margin: auto;
        }

        /* =====================================
           SECTION HEADER
        ===================================== */

        #review .jp-reviews-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          margin: 0 1% 28px;
        }

        #review .jp-reviews-header {
          flex: 1 1 460px;
          max-width: 900px;
        }

        #review .jp-reviews-title,
        #review .jp-review-name {
          font-family:
            var(--font-heading, "Trebuchet MS"),
            sans-serif;

          font-weight: 800;
          line-height: 1.16;
          margin: 0;
          letter-spacing: -0.022em;
        }

        #review .jp-reviews-title {
          font-size: clamp(29px, 3.25vw, 54px);
          color: #111111;
        }

        #review .jp-reviews-subtitle {
          margin: 12px 0 0;
          font-size: clamp(16px, 1.28vw, 21px);
          color: #39435A;
          line-height: 1.55;
        }

        /* =====================================
           GOOGLE REVIEWS BUTTON
        ===================================== */

        #review .jp-reviews-summary-card {
          display: inline-flex;
          align-items: center;
          gap: 15px;

          padding: 15px 23px;

          border: 1px solid #E3EEEE;
          border-radius: 22px;

          background: #FFFFFF;

          box-shadow:
            0 10px 22px rgba(22, 71, 104, 0.05);

          font-size: clamp(15px, 1.1vw, 18px);
          font-weight: 600;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        #review .jp-reviews-summary-card:hover {
          transform: translateY(-3px);

          box-shadow:
            0 14px 28px rgba(22, 71, 104, 0.1);
        }

        #review .jp-reviews-google-badge {
          background: #F7F9FB;
          padding: 11px;
          border-radius: 14px;
        }

        #review .jp-reviews-google-icon {
          display: block;
          width: 29px;
          height: 29px;
        }

        /* =====================================
           INFINITE CAROUSEL
        ===================================== */

        #review .jp-reviews-carousel {
          position: relative;
          width: 100%;
        }

        #review .jp-loop-window {
          --gap: clamp(16px, 1.3vw, 24px);
          --visible: 3;
          --avatar: clamp(72px, 6vw, 100px);

          padding: 14px 0 8px;
          overflow: hidden;
        }

        #review .jp-reviews-track {
          display: flex;
          align-items: stretch;
          gap: var(--gap);

          will-change: transform;

          animation:
            jpPastelRoll 48s linear infinite;
        }

        /* =====================================
           REVIEW CARD STRUCTURE
        ===================================== */

        #review .jp-review-card {
          --paper: #E7F4FE;
          --edge: #13858F;
          --ink: #008A93;

          flex: 0 0 calc(
            (100% + var(--gap))
            / var(--visible)
            - var(--gap)
          );

          min-width: 0;

          display: flex;
          flex-direction: column;

          background: transparent;
        }

        /* Card 1 - Light Blue */

        #review .tone-0 {
          --paper: #E7F4FE;
          --edge: #13858F;
          --ink: #008A93;
        }

        /* Card 2 - Mint Green */

        #review .tone-1 {
          --paper: #E7F9F3;
          --edge: #008780;
          --ink: #102443;
        }

        /* Card 3 - Lavender */

        #review .tone-2 {
          --paper: #F2EEFF;
          --edge: #7456DC;
          --ink: #6850CF;
        }

        /* Card 4 - Peach */

        #review .tone-3 {
          --paper: #FFF0E8;
          --edge: #CC7047;
          --ink: #A74927;
        }

        /* Card 5 - Soft Yellow */

        #review .tone-4 {
          --paper: #FFF8DF;
          --edge: #BC8E32;
          --ink: #77601F;
        }

        /* Card 6 - Baby Pink */

        #review .tone-5 {
          --paper: #FDEEF4;
          --edge: #C25E87;
          --ink: #9A4169;
        }

        /* =====================================
           PREMIUM SMILE-SHAPED CARD
        ===================================== */

        #review .jp-smile {
          flex: 1;

          background:
            linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.32),
              transparent 70%
            ),
            var(--paper);

          border:
            1px solid rgba(25, 40, 66, 0.05);

          border-bottom:
            2px solid var(--edge);

          border-radius:
            28px 28px 50% 50%
            / 28px 28px 64px 64px;

          box-shadow:
            0 8px 16px rgba(16, 55, 74, 0.05);

          padding:
            clamp(18px, 1.86vw, 32px)
            clamp(17px, 1.9vw, 34px)
            calc(var(--avatar) * 0.85 + 18px);
        }

        /* =====================================
           STAR RATINGS
        ===================================== */

        #review .jp-review-card-head,
        #review .jp-review-rating-wrap,
        #review .jp-review-stars,
        #review .jp-review-name-row {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        #review .jp-review-card-head {
          flex-wrap: wrap;
          justify-content: space-between;
        }

        #review .jp-review-stars {
          gap: 2px;
        }

        #review .jp-review-star {
          width: clamp(16px, 1.5vw, 26px);
          height: auto;
          color: #D5DAE1;
        }

        #review .jp-review-star.is-filled {
          color: #F79B00;
        }

        #review .jp-review-rating-text {
          font-weight: 800;
          font-size: clamp(15px, 1.22vw, 21px);
          color: #101936;
        }

        /* =====================================
           TREATMENT BADGE
        ===================================== */

        #review .jp-review-tag {
          padding: 7px 13px;

          background: rgba(255, 255, 255, 0.95);

          color: #006E70;

          font-size: clamp(13px, 1vw, 17px);
          font-weight: 700;

          border-radius: 30px;

          box-shadow:
            0 3px 8px rgba(28, 41, 71, 0.03);
        }

        /* =====================================
           REVIEW QUOTATION
        ===================================== */

        #review .jp-review-quote-mark {
          display: block;

          width: 40px;
          height: 40px;

          margin: 12px 0 0;

          color: var(--edge);
          opacity: 0.27;
        }

        #review .jp-review-quote {
          margin: 0;

          font-size: clamp(16px, 1.29vw, 21px);
          font-weight: 400;

          line-height: 1.5;

          color: #101936;

          overflow-wrap: anywhere;
          text-align: left;
        }

        /* =====================================
           FLOATING AVATAR
        ===================================== */

        #review .jp-review-footer {
          text-align: center;
          position: relative;

          margin-top:
            calc(var(--avatar) * -0.7);
        }

        #review .jp-review-avatar {
          display: grid;
          place-items: center;

          margin: 0 auto 14px;

          width: var(--avatar);
          height: var(--avatar);

          border-radius: 50%;
          border: 6px solid #FFFFFF;

          box-shadow:
            0 6px 10px rgba(19, 49, 70, 0.14);

          color: #FFFFFF;
          background: var(--ink);

          font-size:
            calc(var(--avatar) * 0.3);

          font-weight: 700;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* Avatar Hover Animation */

        #review .jp-review-card:hover
        .jp-review-avatar {
          transform: translateY(-4px);

          box-shadow:
            0 10px 18px rgba(19, 49, 70, 0.18);
        }

        /* =====================================
           PATIENT INFORMATION
        ===================================== */

        #review .jp-review-name-row {
          justify-content: center;
        }

        #review .jp-review-name {
          font-size: clamp(19px, 1.53vw, 26px);
          color: #101936;
          overflow-wrap: anywhere;
        }

        #review .jp-review-verified {
          color: #008C91;
          width: 22px;
          flex: none;
        }

        #review .jp-review-verified svg {
          display: block;
          width: 100%;
        }

        #review .jp-review-meta {
          display: block;

          margin-top: 6px;

          line-height: 1.4;
          font-size: clamp(14px, 1.12vw, 19px);

          color: #485469;
        }

        /* =====================================
           CONTINUOUS RIGHT TO LEFT LOOP
        ===================================== */

        @keyframes jpPastelRoll {

          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(
              calc(
                (100% + var(--gap))
                / var(--visible)
                * var(--review-count)
                * -1
              )
            );
          }

        }

        /* =====================================
           PAUSE ON HOVER
        ===================================== */

        @media (hover: hover) {

          #review .jp-loop-window:hover
          .jp-reviews-track {
            animation-play-state: paused;
          }

        }

        /* Mobile Tap and Keyboard Pause */

        #review .jp-loop-window:is(
          :active,
          :focus-visible,
          [data-paused="true"]
        ) .jp-reviews-track {
          animation-play-state: paused;
        }

        #review .jp-loop-window:focus-visible {
          outline: 2px solid teal;
          outline-offset: 3px;
        }

        /* Keyboard Accessible Pause Control */

        #review .jp-loop-toggle {
          position: absolute;
          width: 1px;
          height: 1px;

          clip-path: inset(50%);
          overflow: hidden;
        }

        #review .jp-loop-toggle:focus-visible {
          z-index: 2;

          top: 0;
          left: 0;

          width: auto;
          height: auto;

          clip-path: none;

          padding: 8px 15px;

          background: white;
          color: #006E70;
        }

        /* =====================================
           TABLET RESPONSIVE DESIGN
        ===================================== */

        @media (max-width: 1023px) {

          #review .jp-loop-window {
            --visible: 2;
          }

          #review .jp-reviews-title {
            font-size: 34px;
          }

          #review .jp-review-quote {
            font-size: 16px;
          }

        }

        /* =====================================
           MOBILE RESPONSIVE DESIGN
        ===================================== */

        @media (max-width: 639px) {

          #review.jp-reviews-section {
            padding: 28px 4% 34px;
          }

          #review .jp-loop-window {
            --visible: 1.24;
            --avatar: 56px;
            --gap: 14px;
          }

          #review .jp-reviews-top {
            margin-bottom: 10px;
            gap: 14px;
          }

          #review .jp-reviews-title {
            font-size: 26px;
            line-height: 1.25;
          }

          #review .jp-reviews-subtitle {
            font-size: 13.5px;
            line-height: 1.55;
          }

          #review .jp-reviews-summary-card {
            padding: 8px 14px;
            border-radius: 16px;
            gap: 9px;
            font-size: 14px;
          }

          #review .jp-reviews-google-badge {
            padding: 6px;
          }

          #review .jp-reviews-google-icon {
            width: 22px;
            height: 22px;
          }

          #review .jp-smile {
            padding: 15px 15px 52px;

            border-radius:
              20px 20px 50% 50%
              / 20px 20px 36px 36px;
          }

          #review .jp-review-card-head {
            gap: 6px;
          }

          #review .jp-review-star {
            width: 14px;
          }

          #review .jp-review-rating-text {
            font-size: 13.5px;
          }

          #review .jp-review-tag {
            padding: 4px 9px;
            font-size: 11px;
          }

          #review .jp-review-quote-mark {
            width: 24px;
            height: 24px;
            margin-top: 8px;
          }

          #review .jp-review-quote {
            font-size: 13px;
            line-height: 1.48;
          }

          #review .jp-review-name {
            font-size: 16px;
          }

          #review .jp-review-meta {
            margin-top: 3px;
            font-size: 12px;
          }

          #review .jp-review-verified {
            width: 16px;
          }

          #review .jp-review-avatar {
            margin: 0 auto 8px;
            border-width: 4px;
          }

        }

        /* =====================================
           SMALL MOBILE DEVICES
        ===================================== */

        @media (max-width: 375px) {

          #review .jp-loop-window {
            --visible: 1.18;
            --avatar: 52px;
            --gap: 12px;
          }

          #review .jp-reviews-title {
            font-size: 24px;
          }

          #review .jp-smile {
            padding: 14px 14px 48px;
          }

          #review .jp-review-tag {
            font-size: 10.5px;
          }

          #review .jp-review-star {
            width: 13px;
          }

          #review .jp-review-quote {
            font-size: 12.5px;
          }

          #review .jp-review-name {
            font-size: 15px;
          }

        }

        /* =====================================
           REDUCED MOTION ACCESSIBILITY
        ===================================== */

        @media (prefers-reduced-motion: reduce) {

          #review .jp-loop-window {
            overflow-x: auto;
          }

          #review .jp-reviews-track {
            animation: none;
            transform: none;
            will-change: auto;
          }

          #review .jp-review-card[aria-hidden="true"] {
            display: none;
          }

          #review .jp-loop-toggle {
            display: none;
          }

          #review .jp-review-avatar,
          #review .jp-reviews-summary-card {
            transition: none;
          }

          #review .jp-review-card:hover
          .jp-review-avatar,

          #review .jp-reviews-summary-card:hover {
            transform: none;
          }

        }

      `}</style>

    </section>
  );
}