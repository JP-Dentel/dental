
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./about.css";

export const metadata: Metadata = {
  title: "About Us | JP Dental Care — Family & Pediatric Dentistry",
  description:
    "Discover JP Dental Care's story, mission, vision, and gentle pediatric & family dental care philosophy — caring for smiles across generations.",
};

interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

const CARE_APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "Warm Welcome & Comfort Check",
    description:
      "Every visit starts at your child's and family's pace, easing anxiety with friendly conversation before any checkup begins.",
  },
  {
    step: "02",
    title: "Gentle Diagnosis & Clear Plan",
    description:
      "We examine thoroughly and explain findings clearly to parents and patients with transparent options and zero surprises.",
  },
  {
    step: "03",
    title: "Painless, Precision Treatment",
    description:
      "Comfort-led techniques and gentle pacing ensure cleanings, fillings, and specialty procedures feel calm and predictable.",
  },
  {
    step: "04",
    title: "Preventive Habits for Life",
    description:
      "Practical home-care tips and timely follow-up visits empower children and adults to maintain confident, healthy smiles.",
  },
];

export default function AboutPage() {
  return (
    <main className="jp-about-page">
      {/* 1. About Hero */}
      <section
        id="about-hero"
        className="jp-about-hero"
        aria-labelledby="jp-about-hero-title"
      >
        <div className="jp-about-container">
          <div className="jp-about-hero-grid">
            <div className="jp-about-hero-copy">
              <nav className="jp-about-breadcrumb" aria-label="Breadcrumb">
                <Link href="/" className="jp-about-breadcrumb-link">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="jp-about-breadcrumb-current">About Us</span>
              </nav>

              <span className="jp-about-eyebrow">ABOUT JP DENTAL CARE</span>

              <h1 id="jp-about-hero-title" className="jp-about-hero-title">
                Caring for Smiles Across Generations
              </h1>

              <p className="jp-about-hero-desc">
                At JP Dental Care, we believe a dental visit should feel calm,
                reassuring, and genuinely personal. From a child&apos;s very
                first tooth checkup to lifelong preventive and restorative care
                for parents and grandparents, every smile is treated with
                patience and precision.
              </p>

              <div className="jp-about-hero-actions">
                <Link href="#appointment" className="jp-about-btn-primary">
                  Book Appointment
                </Link>
                <Link href="#our-story" className="jp-about-btn-secondary">
                  Read Our Story
                </Link>
              </div>

              <div className="jp-about-trust-row">
                <div className="jp-about-trust-pill">
                  <span className="jp-about-trust-dot" aria-hidden="true" />
                  <span>Family &amp; Pediatric Focus</span>
                </div>
                <div className="jp-about-trust-pill">
                  <span className="jp-about-trust-dot" aria-hidden="true" />
                  <span>Gentle Pain-Free Care</span>
                </div>
                <div className="jp-about-trust-pill">
                  <span className="jp-about-trust-dot" aria-hidden="true" />
                  <span>Hospital-Grade Sterilization</span>
                </div>
              </div>
            </div>

            <div className="jp-about-hero-media">
              <div className="jp-about-hero-frame">
                <Image
                  src="/assets/banner-1.jpg"
                  alt="JP Dental Care doctor standing beside modern dental chair"
                  width={1024}
                  height={408}
                  priority
                  quality={100}
                  sizes="(max-width: 960px) 100vw, 50vw"
                  className="jp-about-hero-img"
                />
              </div>

              <div className="jp-about-hero-badge">
                <Image
                  src="/assets/2.png"
                  alt="JP Dental Care emblem"
                  width={120}
                  height={94}
                  className="jp-about-hero-badge-logo"
                />
                <div className="jp-about-hero-badge-text">
                  <span className="jp-about-badge-title">JP Dental Care</span>
                  <span className="jp-about-badge-sub">
                    Warm, Child-Friendly Dentistry
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story */}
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
                  src="/assets/banner-2.jpg"
                  alt="JP Dental Care welcoming clinic reception and waiting lounge"
                  width={1024}
                  height={408}
                  quality={100}
                  sizes="(max-width: 960px) 100vw, 48vw"
                  className="jp-about-story-img"
                />
              </div>

              <div className="jp-about-story-float-card">
                <span className="jp-about-story-float-label">
                  Built for Comfort
                </span>
                <p className="jp-about-story-float-text">
                  Unhurried visits, kid-friendly guidance, and transparent care
                  in one welcoming clinic.
                </p>
              </div>
            </div>

            <div className="jp-about-story-copy">
              <span className="jp-about-section-eyebrow">OUR STORY</span>
              <h2 id="jp-our-story-title" className="jp-about-section-title">
                A Calm Dental Home Built on Trust &amp; Compassion
              </h2>
              <p className="jp-about-story-p">
                JP Dental Care was founded with a simple conviction: positive
                early dental experiences shape a lifetime of confident oral
                health. Too many children and adults grow up fearing the dental
                chair simply because they were rushed or left out of the
                conversation.
              </p>
              <p className="jp-about-story-p">
                Inspired by dedicated pediatric and preventive care standards,
                we created a soothing space where families feel heard from the
                moment they step through our reception doors. By pairing
                empathetic communication with modern clinical technology, we
                make every checkup, preventive visit, and treatment gentle and
                reassuring.
              </p>

              <ul className="jp-about-story-list">
                <li>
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
                  <span>
                    Dedicated pediatric &amp; family care under one roof
                  </span>
                </li>
                <li>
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
                  <span>
                    Honest treatment explanations with parent-first transparency
                  </span>
                </li>
                <li>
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
                  <span>
                    Calm environment thoughtfully paced for anxious little smiles
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section
        id="mission-vision"
        className="jp-about-mv"
        aria-labelledby="jp-mv-title"
      >
        <div className="jp-about-container">
          <header className="jp-about-section-header">
            <span className="jp-about-section-eyebrow">OUR PURPOSE</span>
            <h2 id="jp-mv-title" className="jp-about-section-title">
              Guided by Empathy &amp; Clinical Excellence
            </h2>
            <p className="jp-about-section-subtitle">
              Every treatment plan reflects our commitment to comfort, honesty,
              and lasting oral wellness for every member of your family.
            </p>
          </header>

          <div className="jp-about-mv-grid">
            <article className="jp-about-mv-card jp-about-mv-card--mission">
              <div className="jp-about-mv-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="4.5" />
                  <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                </svg>
              </div>
              <span className="jp-about-mv-tag">Our Mission</span>
              <h3 className="jp-about-mv-card-title">
                Gentle, Preventive-First Care for Every Age
              </h3>
              <p className="jp-about-mv-card-desc">
                To deliver compassionate, anxiety-free dentistry using modern
                clinical techniques—helping children grow up cavity-free and
                fearless while restoring strong, natural smiles for parents and
                seniors.
              </p>
            </article>

            <article className="jp-about-mv-card jp-about-mv-card--vision">
              <div className="jp-about-mv-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <span className="jp-about-mv-tag">Our Vision</span>
              <h3 className="jp-about-mv-card-title">
                A Lifetime of Confident, Healthy Family Smiles
              </h3>
              <p className="jp-about-mv-card-desc">
                To be the community&apos;s most trusted family and pediatric
                dental home—known for unhurried personal attention, transparent
                guidance, and joyful visits that span generations.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Our Dental Care Approach */}
      <section
        id="care-approach"
        className="jp-about-approach"
        aria-labelledby="jp-approach-title"
      >
        <div className="jp-about-container">
          <header className="jp-about-section-header">
            <span className="jp-about-section-eyebrow">
              OUR DENTAL CARE APPROACH
            </span>
            <h2 id="jp-approach-title" className="jp-about-section-title">
              Four Calm Steps to a Confident Smile
            </h2>
            <p className="jp-about-section-subtitle">
              A predictable, patient-paced journey designed so children and
              adults always know what to expect.
            </p>
          </header>

          <div className="jp-about-approach-grid">
            {CARE_APPROACH_STEPS.map((item) => (
              <article key={item.step} className="jp-about-step-card">
                <div className="jp-about-step-top">
                  <span className="jp-about-step-num">{item.step}</span>
                  <span className="jp-about-step-line" aria-hidden="true" />
                </div>
                <h3 className="jp-about-step-title">{item.title}</h3>
                <p className="jp-about-step-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Appointment CTA */}
      <section
        id="appointment"
        className="jp-about-cta-section"
        aria-labelledby="jp-about-cta-title"
      >
        <div className="jp-about-container">
          <div className="jp-about-cta-banner">
            <div className="jp-about-cta-glow" aria-hidden="true" />
            <div className="jp-about-cta-copy">
              <span className="jp-about-cta-eyebrow">BOOK YOUR VISIT</span>
              <h2 id="jp-about-cta-title" className="jp-about-cta-title">
                Ready for a Happier, Gentler Dental Experience?
              </h2>
              <p className="jp-about-cta-desc">
                Whether it&apos;s your child&apos;s first dental checkup or
                routine family preventive care, our team is ready to welcome you
                with unhurried warmth.
              </p>
            </div>

            <div className="jp-about-cta-actions">
              <Link href="/#services" className="jp-about-cta-btn-light">
                Explore Treatments
              </Link>
              <Link href="/" className="jp-about-cta-btn-outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
