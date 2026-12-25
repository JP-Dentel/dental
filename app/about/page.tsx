import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookAppointmentButton from "../components/BookAppointmentButton";
import SectionWave from "../components/SectionWave";
import SiteFooter from "../components/SiteFooter";
import "./about.css";

export const metadata: Metadata = {
  title: "About Us | JP Dental Care — Family & Pediatric Dentistry",
  description:
    "Discover JP Dental Care's story, mission, vision, and gentle pediatric & family dental care philosophy — caring for smiles across generations.",
};

function ToothIcon() {
  return (
    <svg
      viewBox="0 0 500 440"
      fill="none"
      stroke="currentColor"
      strokeWidth="28"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M250 58
           C214 28 160 18 112 24
           C50 32 24 84 30 144
           C35 186 56 218 72 264
           C88 312 96 382 118 408
           C138 430 168 416 184 374
           C198 338 214 278 250 278
           C286 278 302 338 316 374
           C332 416 362 430 382 408
           C404 382 412 312 428 264
           C444 218 465 186 470 144
           C476 84 450 32 388 24
           C340 18 286 28 250 58Z"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <span className="jp-about-check" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </span>
  );
}

export default function AboutPage() {
  return (
    <>
      <main className="jp-about-page">

        {/* =====================================
            1. ABOUT HERO
        ===================================== */}

        <section
          id="about-hero"
          className="jp-about-hero"
          aria-labelledby="jp-about-hero-title"
        >
          <div className="jp-about-container">
            <div className="jp-about-hero-grid">

              <div className="jp-about-hero-copy">

                <span className="jp-about-eyebrow">
                  ABOUT JP DENTAL CARE
                </span>

                <h1
                  id="jp-about-hero-title"
                  className="jp-about-hero-title"
                >
                  ✨ Creating Healthy Smiles Together
                </h1>

                <p className="jp-about-hero-desc">
                  At JP Dental Care, we believe a dental visit
                  should feel calm, reassuring, and genuinely
                  personal. From a child&apos;s very first tooth
                  checkup to lifelong preventive and restorative
                  care for parents and grandparents, every smile
                  is treated with patience and precision.
                </p>

                <div className="jp-about-trust-row">

                  <div className="jp-about-trust-pill">
                    <span
                      className="jp-about-trust-dot"
                      aria-hidden="true"
                    />
                    <span>Family &amp; Pediatric Focus</span>
                  </div>

                  <div className="jp-about-trust-pill">
                    <span
                      className="jp-about-trust-dot"
                      aria-hidden="true"
                    />
                    <span>Gentle Pain-Free Care</span>
                  </div>

                  <div className="jp-about-trust-pill">
                    <span
                      className="jp-about-trust-dot"
                      aria-hidden="true"
                    />
                    <span>Hospital-Grade Sterilization</span>
                  </div>

                </div>
              </div>

              {/* HERO IMAGE */}

              <div className="jp-about-hero-media">

                <div className="jp-about-hero-frame">
                  <Image
                    src="/assets/clinic-reception-wide.webp"
                    alt="JP Dental Care doctor standing beside modern dental chair"
                    width={1024}
                    height={408}
                    priority
                    quality={100}
                    sizes="(max-width: 960px) 100vw, 50vw"
                    className="jp-about-hero-img"
                  />
                </div>

              </div>

            </div>
          </div>

          {/* Playful Splash Wave Bottom Edge */}
          <div className="jp-about-hero-wave" aria-hidden="true">
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 54C75 28 138 78 215 92C308 108 386 44 484 54C578 64 646 98 738 82C830 66 894 26 988 38C1074 49 1138 96 1236 86C1324 77 1386 38 1440 52V120H0V54Z"
                fill="#ffffff"
              />
              <ellipse cx="145" cy="40" rx="22" ry="11" fill="#ffffff" />
              <circle cx="520" cy="42" r="9" fill="#ffffff" />
              <ellipse cx="892" cy="70" rx="18" ry="8" fill="#ffffff" />
              <circle cx="1292" cy="42" r="10" fill="#ffffff" />
            </svg>
          </div>
        </section>

        {/* =====================================
            2. OUR STORY
        ===================================== */}

        <section
          id="our-story"
          className="jp-about-story"
          aria-labelledby="jp-our-story-title"
        >
          <div className="jp-about-container">
            <div className="jp-about-story-grid">

              <div className="jp-about-story-media">

                <div className="jp-about-story-frame">

                  <Image
                    src="/assets/about/our-story.webp"
                    alt="JP Dental Care doctor standing beside a dental chair"
                    width={1043}
                    height={535}
                    quality={100}
                    sizes="(max-width: 960px) 100vw, 48vw"
                    className="jp-about-story-img"
                    style={{
                      width: "100%",
                      objectFit: "cover",
                      objectPosition: "right center",
                    }}
                  />

                </div>

                <div className="jp-about-story-float-card">

                  <span className="jp-about-story-float-label">
                    Built for Comfort
                  </span>

                  <p className="jp-about-story-float-text">
                    Unhurried visits, kid-friendly guidance,
                    and transparent care in one welcoming clinic.
                  </p>

                </div>
              </div>

              <div className="jp-about-story-copy">

                <span className="jp-about-section-eyebrow">
                  OUR STORY
                </span>

                <h2
                  id="jp-our-story-title"
                  className="jp-about-section-title"
                >
                  A Calm Dental Home Built on Trust &amp; Compassion
                </h2>

                <p
                  className="jp-about-story-p"
                  style={{
                    textAlign: "justify",
                    textJustify: "inter-word",
                  }}
                >
                  JP Dental Care was founded with a simple
                  conviction: positive early dental experiences
                  shape a lifetime of confident oral health.
                  Too many children and adults grow up fearing
                  the dental chair simply because they were
                  rushed or left out of the conversation.
                </p>

                <p
                  className="jp-about-story-p"
                  style={{
                    textAlign: "justify",
                    textJustify: "inter-word",
                  }}
                >
                  Inspired by dedicated pediatric and preventive
                  care standards, we created a soothing space
                  where families feel heard from the moment
                  they step through our reception doors.
                  By pairing empathetic communication with
                  modern clinical technology, we make every
                  checkup, preventive visit, and treatment
                  gentle and reassuring.
                </p>

                <ul className="jp-about-story-list">

                  <li>
                    <CheckIcon />
                    <span>
                      Dedicated pediatric &amp; family care
                      under one roof
                    </span>
                  </li>

                  <li>
                    <CheckIcon />
                    <span>
                      Honest treatment explanations with
                      parent-first transparency
                    </span>
                  </li>

                  <li>
                    <CheckIcon />
                    <span>
                      Calm environment thoughtfully paced
                      for anxious little smiles
                    </span>
                  </li>

                </ul>
              </div>

            </div>
          </div>
        </section>

        <SectionWave topBg="#ffffff" bottomBg="#eef7f7" />

        {/* =====================================
            3. PREMIUM MISSION & VISION
        ===================================== */}

        <section
          id="mission-vision"
          className="jp-purpose"
          aria-labelledby="jp-mv-title"
        >

          <div
            className="jp-purpose-wave-top"
            aria-hidden="true"
          />

          <div
            className="jp-purpose-wave-bottom"
            aria-hidden="true"
          />

          <div className="jp-about-container jp-purpose-container">

            {/* SECTION HEADING */}

            <header className="jp-about-section-header jp-purpose-header">

              <span className="jp-about-section-eyebrow">
                OUR PURPOSE
              </span>

              <h2
                id="jp-mv-title"
                className="jp-about-section-title"
              >
                Guided by Empathy &amp; Clinical Excellence
              </h2>

              <p className="jp-about-section-subtitle">
                Every treatment plan reflects our commitment
                to comfort, honesty, and lasting oral wellness
                for every member of your family.
              </p>

            </header>

            {/* =====================================
                OUR MISSION
            ===================================== */}

            <article className="jp-purpose-row jp-purpose-mission">

              <div className="jp-purpose-media">

                <svg
                  viewBox="-14 -14 528 468"
                  className="jp-purpose-image"
                  role="img"
                  aria-label="Dentist providing gentle dental care to a child"
                >

                  <defs>

                    <path
                      id="jp-mission-tooth-shape"
                      d="M250 58
                         C214 28 160 18 112 24
                         C50 32 24 84 30 144
                         C35 186 56 218 72 264
                         C88 312 96 382 118 408
                         C138 430 168 416 184 374
                         C198 338 214 278 250 278
                         C286 278 302 338 316 374
                         C332 416 362 430 382 408
                         C404 382 412 312 428 264
                         C444 218 465 186 470 144
                         C476 84 450 32 388 24
                         C340 18 286 28 250 58Z"
                    />

                    <clipPath id="jp-mission-mask">
                      <use href="#jp-mission-tooth-shape" />
                    </clipPath>

                    <linearGradient
                      id="jp-mission-gradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >

                      <stop
                        offset="0%"
                        stopColor="#92B8A0"
                      />

                      <stop
                        offset="50%"
                        stopColor="#0E8E97"
                      />

                      <stop
                        offset="100%"
                        stopColor="#74903B"
                      />

                    </linearGradient>

                  </defs>

                  {/* MISSION IMAGE INSIDE NATURAL TOOTH */}

                  <image
                    href="/assets/about/mission.webp"
                    x="0"
                    y="0"
                    width="500"
                    height="440"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#jp-mission-mask)"
                  />

                  {/* OUTER GRADIENT TOOTH BORDER */}

                  <use
                    href="#jp-mission-tooth-shape"
                    fill="none"
                    stroke="url(#jp-mission-gradient)"
                    strokeWidth="16"
                    strokeLinejoin="round"
                  />

                  {/* INNER CRISP WHITE ENAMEL OUTLINE */}

                  <use
                    href="#jp-mission-tooth-shape"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />

                </svg>

              </div>

              {/* MISSION CONTENT */}

              <div className="jp-purpose-copy">

                <div className="jp-purpose-label">
                  <ToothIcon />
                  <span>Our Mission</span>
                </div>

                <h3>
                  Gentle, Preventive-First Care for Every Age
                </h3>

                <p>
                  To deliver compassionate, anxiety-free
                  dentistry using modern clinical techniques—helping
                  children grow up cavity-free and fearless
                  while restoring strong, natural smiles for
                  parents and seniors.
                </p>

              </div>

            </article>

            {/* =====================================
                HEART WAVE DIVIDER
            ===================================== */}

            <div
              className="jp-purpose-divider"
              aria-hidden="true"
            >

              <svg
                viewBox="0 0 1200 110"
                preserveAspectRatio="none"
              >

                <defs>

                  <linearGradient id="jp-purpose-line">

                    <stop
                      offset="0%"
                      stopColor="#92B8A0"
                      stopOpacity="0.2"
                    />

                    <stop
                      offset="50%"
                      stopColor="#0E8E97"
                    />

                    <stop
                      offset="100%"
                      stopColor="#92B8A0"
                      stopOpacity="0.2"
                    />

                  </linearGradient>

                </defs>

                <path
                  d="M0 25
                     C200 25 320 120 570 58
                     M630 58
                     C850 0 1000 0 1200 55"
                  fill="none"
                  stroke="url(#jp-purpose-line)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />

              </svg>

              <div className="jp-purpose-heart">

                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >

                  <path
                    d="M24 41
                       C20 37 5 26 5 16
                       C5 5 18 3 24 13
                       C30 3 43 5 43 16
                       C43 26 28 37 24 41Z"
                  />

                </svg>

              </div>

            </div>

            {/* =====================================
                OUR VISION
            ===================================== */}

            <article className="jp-purpose-row jp-purpose-vision">

              {/* VISION CONTENT */}

              <div className="jp-purpose-copy">

                <div className="jp-purpose-label">
                  <ToothIcon />
                  <span>Our Vision</span>
                </div>

                <h3>
                  A Lifetime of Confident, Healthy Family Smiles
                </h3>

                <p>
                  To be the community&apos;s most trusted
                  family and pediatric dental home—known for
                  unhurried personal attention, transparent
                  guidance, and joyful visits that span
                  generations.
                </p>

              </div>

              {/* WIDE TOOTH VISION IMAGE */}

              <div className="jp-purpose-media">

                <svg
                  viewBox="-14 -14 528 468"
                  className="jp-purpose-image"
                  role="img"
                  aria-label="Family discussing dental care with their dentist"
                >

                  <defs>

                    <path
                      id="jp-vision-tooth-shape"
                      d="M250 58
                         C214 28 160 18 112 24
                         C50 32 24 84 30 144
                         C35 186 56 218 72 264
                         C88 312 96 382 118 408
                         C138 430 168 416 184 374
                         C198 338 214 278 250 278
                         C286 278 302 338 316 374
                         C332 416 362 430 382 408
                         C404 382 412 312 428 264
                         C444 218 465 186 470 144
                         C476 84 450 32 388 24
                         C340 18 286 28 250 58Z"
                    />

                    <clipPath id="jp-vision-mask">

                      <use href="#jp-vision-tooth-shape" />

                    </clipPath>

                    <linearGradient
                      id="jp-vision-gradient"
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >

                      <stop
                        offset="0%"
                        stopColor="#0E8E97"
                      />

                      <stop
                        offset="55%"
                        stopColor="#92B8A0"
                      />

                      <stop
                        offset="100%"
                        stopColor="#9D7BB4"
                      />

                    </linearGradient>

                  </defs>

                  {/* VISION IMAGE INSIDE NATURAL TOOTH */}

                  <image
                    href="/assets/about/vision.webp"
                    x="0"
                    y="0"
                    width="500"
                    height="440"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#jp-vision-mask)"
                  />

                  {/* OUTER GRADIENT BORDER */}

                  <use
                    href="#jp-vision-tooth-shape"
                    fill="none"
                    stroke="url(#jp-vision-gradient)"
                    strokeWidth="16"
                    strokeLinejoin="round"
                  />

                  {/* INNER WHITE BORDER */}

                  <use
                    href="#jp-vision-tooth-shape"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />

                </svg>

              </div>

            </article>

          </div>
        </section>

        <SectionWave topBg="#eef7f7" bottomBg="#ffffff" flip />

        {/* =====================================
            4. APPOINTMENT CTA
        ===================================== */}

        <section
          id="appointment"
          className="jp-about-cta-section"
          aria-labelledby="jp-about-cta-title"
        >

          <div className="jp-about-container">

            <div className="jp-about-cta-banner">

              <div
                className="jp-about-cta-glow"
                aria-hidden="true"
              />

              <div className="jp-about-cta-copy">

                <span className="jp-about-cta-eyebrow">
                  BOOK YOUR VISIT
                </span>

                <h2
                  id="jp-about-cta-title"
                  className="jp-about-cta-title"
                >
                  Ready for a Happier, Gentler Dental Experience?
                </h2>

                <p className="jp-about-cta-desc">
                  Whether it&apos;s your child&apos;s first
                  dental checkup or routine family preventive
                  care, our team is ready to welcome you
                  with unhurried warmth.
                </p>

              </div>

              <div className="jp-about-cta-actions">

                {/* EXPLORE TREATMENTS BUTTON */}

                <Link
                  href="/#services"
                  className="jp-about-cta-btn-light"
                >
                  Explore Treatments
                </Link>

                {/* BOOK APPOINTMENT BUTTON */}

                <BookAppointmentButton
                  className="jp-about-cta-btn-outline"
                >
                  Book Appointment
                </BookAppointmentButton>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* =====================================
          5. FOOTER SECTION
      ===================================== */}

      <SiteFooter />

    </>
  );
}