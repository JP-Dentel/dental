import Image from "next/image";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
import BookAppointmentButton from "../components/BookAppointmentButton";
import "./service-detail.css";

export interface ServiceStep {
  title: string;
  detail: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceDetailData {
  categoryLabel: string;
  title: string;
  subtitle?: string;
  intro: string;
  overview: string | string[];
  reassuranceNote?: string;
  homeCareTip?: string;
  whoTitle: string;
  whoIntro?: string;
  who: string[];
  steps: ServiceStep[];
  benefits?: string[];
  faqs?: ServiceFaq[];
  faqImage?: string;
  faqImageAlt?: string;
  image: string;
  imageAlt: string;
}

export function ServiceDetailFallback() {
  return (
    <main className="jp-sd-page">
      <section className="jp-sd-hero">
        <div className="jp-sd-container">
          <div className="h-4 w-48 animate-pulse rounded bg-[#1C2947]/10 mb-7" />

          <div className="jp-sd-hero-grid">
            <div className="space-y-4">
              <div className="h-6 w-40 animate-pulse rounded-full bg-[#eef5e4]" />

              <div className="h-10 w-3/4 animate-pulse rounded bg-[#1C2947]/10" />

              <div className="h-20 w-full animate-pulse rounded bg-[#1C2947]/5" />
            </div>

            <div className="jp-sd-hero-media animate-pulse" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ServiceDetailView({
  service,
}: {
  service: ServiceDetailData;
}) {
  // ==========================================
  // SERVICE IDENTIFICATION
  // ==========================================

  const isPediatric =
    service.title.toLowerCase().includes("pediatric") &&
    service.title.toLowerCase().includes("fluoride");

  const isKidsCategory = service.categoryLabel
    .toLowerCase()
    .includes("kids");

  const isAdultCategory = service.categoryLabel
    .toLowerCase()
    .includes("adult");

  const isKidsFillings =
    isKidsCategory &&
    service.title.toLowerCase().includes("filling");

  const isKidsSpaceMaintainer =
    isKidsCategory &&
    /space[\s-]+maintainer/i.test(service.title);

  const isKidsLaserRelease =
    isKidsCategory &&
    /tongue[\s-]*tie|lip[\s-]*tie/i.test(service.title);
  const isKidsSealants =
    isKidsCategory &&
    /sealant/i.test(service.title);

  const isKidsPulpectomy =
    isKidsCategory &&
    /pulpectomy|pulp therapy/i.test(service.title);

  const isKidsHabitCare =
    isKidsCategory &&
    /habit/i.test(service.title);

  const isKidsSedation =
    isKidsCategory &&
    /sedation|comfort care/i.test(service.title);

  // Adult Preventive Dental Care

  const isAdultPreventive =
    isAdultCategory &&
    /preventive/i.test(service.title);

  // Adult Root Canal Treatment

  const isAdultRootCanal =
    isAdultCategory &&
    /root[\s-]+canal/i.test(service.title);

  // Adult Orthodontics

  const isAdultOrthodontics =
    isAdultCategory &&
    /orthodontic|aligner|braces/i.test(service.title);

  // Adult Dental Implants

  const isAdultImplants =
    isAdultCategory &&
    /implant/i.test(service.title);

  // Adult Restorative Dentistry

  const isAdultRestorative =
    isAdultCategory &&
    /restorative|filling|bonding/i.test(service.title);

  // Adult Dental Crowns & Bridges

  const isAdultCrowns =
    isAdultCategory &&
    /crown|bridge/i.test(service.title);

  // Adult Cosmetic Dentistry

  const isAdultCosmetic =
    isAdultCategory &&
    /cosmetic|smile makeover|aesthetic/i.test(service.title);

  // Adult Dentures & Removable Prosthetics

  const isAdultDentures =
    isAdultCategory &&
    /denture|removable prosthetic/i.test(service.title);

  // ==========================================
  // NEW: KIDS FAQ IMAGES
  // ==========================================

  const kidsFaqImages = [
    "/assets/treatments/faq/kids-faq-1.webp",
    "/assets/treatments/faq/kids-faq-2.webp",
    "/assets/treatments/faq/kids-faq-3.webp",
    "/assets/treatments/faq/kids-faq-4.webp",
  ];

  // Image order: 1, 2, 3, 4, 1, 2, 3, 4

  const kidsFaqImageSrc = isPediatric
    ? kidsFaqImages[0]
    : isKidsSealants
      ? kidsFaqImages[1]
      : isKidsFillings
        ? kidsFaqImages[2]
        : isKidsPulpectomy
          ? kidsFaqImages[3]
          : isKidsSpaceMaintainer
            ? kidsFaqImages[0]
            : isKidsHabitCare
              ? kidsFaqImages[1]
              : isKidsLaserRelease
                ? kidsFaqImages[2]
                : isKidsSedation
                  ? kidsFaqImages[3]
                  : service.faqImage ??
                    "/assets/treatments/kids-faq.webp";

  // Select FAQ image for current service

  const faqImageSrc = isKidsCategory
    ? kidsFaqImageSrc
    : service.faqImage ?? service.image;

  const faqImageAlt = isKidsCategory
    ? `Pediatric dental care - ${service.title}`
    : service.faqImageAlt ?? service.imageAlt;

  // ==========================================
  // KIDS SERVICES
  // ==========================================

  // 01. Pediatric Check-ups & Fluoride Care

  const pediatricImages = [
    "/assets/treatments/gentle-dental-assessment.webp",
    "/assets/treatments/oral-hygiene-coaching.webp",
    "/assets/treatments/fluoride-protection.webp",
    "/assets/treatments/follow-up-roadmap.webp",
  ];

  // 02. Dental Fillings & Crowns

  const kidsFillingsImages = [
    "/assets/treatments/kids-gentle-evaluation.webp",
    "/assets/treatments/kids-parent-discussion.webp",
    "/assets/treatments/kids-comfort-restoration.webp",
    "/assets/treatments/kids-aftercare-guidance.webp",
  ];

  // 03. Space Maintainers

  const kidsSpaceMaintainerImages = [
    "/assets/treatments/kids-growth-space-check.webp",
    "/assets/treatments/kids-appliance-choice.webp",
    "/assets/treatments/kids-comfortable-fitting.webp",
    "/assets/treatments/kids-eruption-followup.webp",
  ];

  // 04. Tongue-Tie & Lip-Tie Laser Release

  const kidsLaserReleaseImages = [
    "/assets/treatments/kids-functional-evaluation.webp",
    "/assets/treatments/kids-transparent-discussion.webp",
    "/assets/treatments/kids-quick-laser-release.webp",
    "/assets/treatments/kids-aftercare-review.webp",
  ];

  // 05. Pit & Fissure Sealants

  const kidsSealantImages = [
    "/assets/treatments/kids-molar-examination.webp",
    "/assets/treatments/kids-gentle-cleaning.webp",
    "/assets/treatments/kids-sealant-application.webp",
    "/assets/treatments/kids-bite-review.webp",
  ];

  // 06. Pulpectomy

  const kidsPulpectomyImages = [
    "/assets/treatments/kids-clinical-xray-check.webp",
    "/assets/treatments/kids-parent-walkthrough.webp",
    "/assets/treatments/kids-gentle-pulp-care.webp",
    "/assets/treatments/kids-growth-monitoring.webp",
  ];

  // 07. Habit Care

  const kidsHabitCareImages = [
    "/assets/treatments/kids-habit-assessment.webp",
    "/assets/treatments/kids-positive-coaching.webp",
    "/assets/treatments/kids-gentle-appliance-fit.webp",
    "/assets/treatments/kids-progress-tracking.webp",
  ];

  // 08. Sedation Dentistry

  const kidsSedationImages = [
    "/assets/treatments/kids-pre-visit-planning.webp",
    "/assets/treatments/kids-sensory-calm-approach.webp",
    "/assets/treatments/kids-comfort-assessment.webp",
    "/assets/treatments/kids-supportive-followup.webp",
  ];

  // ==========================================
  // ADULT SERVICES
  // ==========================================

  // 01. Adult Preventive Dental Care

  const adultPreventiveImages = [
    "/assets/treatments/adult-comprehensive-exam.webp",
    "/assets/treatments/adult-ultrasonic-cleaning.webp",
    "/assets/treatments/adult-preventive-care-plan.webp",
  ];

  // 02. Adult Root Canal Treatment

  const adultRootCanalImages = [
    "/assets/treatments/adult-digital-diagnosis.webp",
    "/assets/treatments/adult-comfortable-cleaning.webp",
    "/assets/treatments/adult-sealing-crown-shield.webp",
  ];

  // 03. Adult Orthodontics

  const adultOrthodonticsImages = [
    "/assets/treatments/adult-smile-bite-evaluation.webp",
    "/assets/treatments/adult-customized-alignment-plan.webp",
    "/assets/treatments/adult-steady-progress-checks.webp",
  ];

  // 04. Adult Dental Implants

  const adultImplantImages = [
    "/assets/treatments/adult-implant-evaluation.webp",
    "/assets/treatments/adult-precision-placement-plan.webp",
    "/assets/treatments/adult-healing-final-crown.webp",
  ];

  // 05. Adult Restorative Dentistry

  const adultRestorativeImages = [
    "/assets/treatments/adult-tooth-evaluation.webp",
    "/assets/treatments/adult-shade-option-review.webp",
    "/assets/treatments/adult-precision-restoration.webp",
  ];

  // 06. Adult Dental Crowns & Bridges

  const adultCrownsImages = [
    "/assets/treatments/adult-assessment-shade-check.webp",
    "/assets/treatments/adult-precision-impressions.webp",
    "/assets/treatments/adult-custom-bonding.webp",
  ];

  // 07. Adult Cosmetic Dentistry

  const adultCosmeticImages = [
    "/assets/treatments/adult-aesthetic-consultation.webp",
    "/assets/treatments/adult-shade-shape-design.webp",
    "/assets/treatments/adult-refined-smile-finish.webp",
  ];

  // 08. Adult Dentures & Removable Prosthetics

  const adultDenturesImages = [
    "/assets/treatments/adult-arch-tissue-exam.webp",
    "/assets/treatments/adult-custom-impressions.webp",
    "/assets/treatments/adult-fitting-adjustments.webp",
  ];

  // ==========================================
  // SELECT CURRENT SERVICE IMAGES
  // ==========================================

  const treatmentImages = isPediatric
    ? pediatricImages
    : isKidsFillings
      ? kidsFillingsImages
      : isKidsSpaceMaintainer
        ? kidsSpaceMaintainerImages
        : isKidsLaserRelease
          ? kidsLaserReleaseImages
          : isKidsSealants
            ? kidsSealantImages
            : isKidsPulpectomy
              ? kidsPulpectomyImages
              : isKidsHabitCare
                ? kidsHabitCareImages
                : isKidsSedation
                  ? kidsSedationImages
                  : isAdultPreventive
                    ? adultPreventiveImages
                    : isAdultRootCanal
                      ? adultRootCanalImages
                      : isAdultOrthodontics
                        ? adultOrthodonticsImages
                        : isAdultImplants
                          ? adultImplantImages
                          : isAdultDentures
                            ? adultDenturesImages
                            : isAdultCosmetic
                              ? adultCosmeticImages
                              : isAdultCrowns
                                ? adultCrownsImages
                                : isAdultRestorative
                                  ? adultRestorativeImages
                                  : [];

  return (
    <main className="jp-sd-page">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="jp-sd-hero">
        <div className="jp-sd-container">

          <nav
            className="jp-sd-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>

            <span aria-hidden="true">/</span>

            <Link href="/#services">
              Specialized Care
            </Link>

            <span aria-hidden="true">/</span>

            <span className="jp-sd-crumb-current">
              {service.title}
            </span>
          </nav>

          <div className="jp-sd-hero-grid">

            <div className="jp-sd-hero-copy">

              <span className="jp-sd-cat-pill">
                {service.categoryLabel}
              </span>

              <h1>{service.title}</h1>

              {service.subtitle && (
                <p className="jp-sd-subtitle">
                  {service.subtitle}
                </p>
              )}

              <p className="jp-sd-intro">
                {service.intro}
              </p>

              <div className="jp-sd-hero-actions">

                <BookAppointmentButton
                  serviceName={service.title}
                  className="jp-sd-cta-primary"
                >
                  <span>Book Appointment</span>

                  <span aria-hidden="true">→</span>
                </BookAppointmentButton>

                <Link
                  href="/#services"
                  className="jp-sd-back-inline"
                >
                  <span aria-hidden="true">←</span>

                  <span>All Treatments</span>
                </Link>

              </div>
            </div>

            <div className="jp-sd-hero-media">

              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 540px"
                quality={95}
                priority
                className="jp-sd-hero-img"
              />

            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          UNDERSTANDING THIS TREATMENT
      ====================================== */}

      <section className="jp-sd-band jp-sd-band--white">

        <div className="jp-sd-container jp-sd-split-open">

          <div>

            <h2>Understanding This Treatment</h2>

            {(Array.isArray(service.overview)
              ? service.overview
              : [service.overview]
            ).map((paragraph, index) => (
              <p
                key={index}
                className="jp-sd-body-copy"
              >
                {paragraph}
              </p>
            ))}

            {service.reassuranceNote && (
              <p className="jp-sd-note">
                {service.reassuranceNote}
              </p>
            )}

            {service.homeCareTip && (
              <aside className="jp-sd-home-care-tip">
                <h3>
                  <span aria-hidden="true">💡</span>
                  Home Care Tip
                </h3>

                <p>{service.homeCareTip}</p>
              </aside>
            )}

          </div>

          <div>

            <h3>{service.whoTitle}</h3>

            {service.whoIntro && (
              <p className="jp-sd-who-intro">
                {service.whoIntro}
              </p>
            )}

            <ul className="jp-sd-hairline-list">

              {service.who.map((item) => (

                <li key={item}>

                  <span
                    className="jp-sd-check"
                    aria-hidden="true"
                  >
                    ✓
                  </span>

                  <span>{item}</span>

                </li>

              ))}

            </ul>

          </div>
        </div>
      </section>

      {/* =====================================
          WHAT TO EXPECT DURING YOUR VISIT
      ====================================== */}

      <section className="jp-sd-band jp-sd-band--mist">

        <div className="jp-sd-container">

          <div className="jp-sd-center-head">

            <h2>What to Expect During Your Visit</h2>

            <p>
              A calm, step-by-step experience explained
              clearly before care begins.
            </p>

          </div>

          <div
            className={`jp-sd-steps ${
              service.steps.length === 3
                ? "is-three"
                : "is-four"
            }`}
          >

            {service.steps.map((step, index) => (

              <div
                className="jp-sd-step"
                key={step.title}
              >

                <div className="jp-sd-step-num">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3>{step.title}</h3>

                <p>{step.detail}</p>

                {/* Dynamic Service Treatment Image */}

                {treatmentImages[index] && (

                  <div className="jp-pediatric-image">

                    <Image
                      src={treatmentImages[index]}
                      alt={step.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="jp-pediatric-photo"
                    />

                  </div>

                )}

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          CARE HIGHLIGHTS + COMMON QUESTIONS
      ====================================== */}

      {((service.benefits &&
        service.benefits.length > 0) ||
        (service.faqs &&
          service.faqs.length > 0)) && (

        <section className="jp-sd-band jp-sd-band--white">

          <div className="jp-sd-container jp-sd-extra-stack">

            {/* =====================================
                CARE HIGHLIGHTS
            ====================================== */}

            {service.benefits &&
              service.benefits.length > 0 && (

                <div className="jp-sd-benefits-wrap jp-kids-highlights">

                  <h2>Care Highlights</h2>

                  <div className="jp-sd-benefits-row">

                    {service.benefits.map(
                      (benefit, index) => (

                        <div
                          className="jp-sd-benefit-item"
                          key={benefit}
                        >

                          <span className="jp-sd-benefit-idx">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          {/* Card Illustration */}

                          <div
                            className="jp-kids-highlight-art"
                            aria-hidden="true"
                          >

                            <span className="jp-kids-sparkle sparkle-one">
                              ✦
                            </span>

                            <span className="jp-kids-sparkle sparkle-two">
                              ✧
                            </span>

                            <div className="jp-kids-tooth-circle">

                              <svg
                                viewBox="0 0 64 64"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >

                                {/* Tooth Shape */}

                                <path
                                  d="M32 12
                                     C18 1 6 10 9 25
                                     C11 36 15 55 23 55
                                     C29 55 26 39 32 39
                                     C38 39 35 55 41 55
                                     C49 55 53 36 55 25
                                     C58 10 46 1 32 12Z"
                                  fill="var(--highlight-bg)"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinejoin="round"
                                />

                                {/* Left Eye */}

                                <circle
                                  cx="24"
                                  cy="24"
                                  r="2"
                                  fill="currentColor"
                                />

                                {/* Right Eye */}

                                <circle
                                  cx="40"
                                  cy="24"
                                  r="2"
                                  fill="currentColor"
                                />

                                {/* Smile */}

                                <path
                                  d="M25 31 Q32 38 39 31"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                />

                              </svg>

                            </div>
                          </div>

                          <p>{benefit}</p>

                        </div>

                      )
                    )}

                  </div>
                </div>

              )}

            {/* =====================================
                COMMON QUESTIONS
            ====================================== */}

            {service.faqs &&
              service.faqs.length > 0 && (

                <div className="jp-sd-faq-wrap">

                  <h2>Common Questions</h2>

                  <div className="jp-faq-image-layout">

                    {/* Dynamic FAQ Image */}

                    <div className="jp-faq-kids-image">

                      <Image
                        src={faqImageSrc}
                        alt={faqImageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="jp-faq-kids-photo"
                      />

                    </div>

                    {/* FAQ Questions */}

                    <div className="jp-sd-faq-list">

                      {service.faqs.map((faq, index) => (

                        <details
                          className="jp-sd-faq"
                          key={faq.q}
                        >

                          <summary>

                            <span className="jp-sd-faq-q">

                              <span className="jp-sd-faq-idx">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <span>{faq.q}</span>

                            </span>

                            <span
                              className="jp-sd-faq-plus"
                              aria-hidden="true"
                            >
                              +
                            </span>

                          </summary>

                          <p className="jp-sd-faq-a">
                            {faq.a}
                          </p>

                        </details>

                      ))}

                    </div>
                  </div>
                </div>

              )}

          </div>
        </section>

      )}

      {/* =====================================
          BOOK CONSULTATION
      ====================================== */}

      <section className="jp-sd-band jp-sd-band--cta">

        <div className="jp-sd-container">

          <div className="jp-sd-cta-bar">

            <div>

              <h2>Ready to Discuss Your Care Plan?</h2>

              <p>
                Book a gentle consultation at{" "}
                {CLINIC_INFO.name}, {CLINIC_INFO.city} —
                our team guides every family at a
                comfortable pace.
              </p>

            </div>

            <BookAppointmentButton
              serviceName={service.title}
              className="jp-sd-cta-primary"
            >

              <span>Book Consultation</span>

              <span aria-hidden="true">→</span>

            </BookAppointmentButton>

          </div>
        </div>
      </section>

    </main>
  );
}