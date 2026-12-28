import Image from "next/image";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
import BookAppointmentButton from "../components/BookAppointmentButton";
import Reveal from "../components/Reveal";
import SiteFooter from "../components/SiteFooter";
import SectionWave from "../components/SectionWave";
import DentalStepIllustration from "./DentalStepIllustration";
import { getStagePalette } from "./illustrations/shared";
import "./service-detail.css";
import CommonQuestionsSection from "./CommonQuestionsSection";

export interface ServiceStep {
  title: string;
  detail: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceDetailData {
  slug?: string;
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

  return (
    <main className="jp-sd-page">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="jp-sd-hero">
        <div className="jp-sd-container">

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

            <div
              className="jp-sd-hero-media"
              style={
                service.image.includes("kids-6-habit-care") ||
                service.image.includes("kids-3-fillings")
                  ? { aspectRatio: "auto", background: "transparent" }
                  : undefined
              }
            >
              {service.image.includes("kids-6-habit-care") ||
              service.image.includes("kids-3-fillings") ? (
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
              ) : (
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 540px"
                  quality={95}
                  priority
                  className="jp-sd-hero-img"
                />
              )}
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

        {service.homeCareTip && (
          <div className="jp-sd-container">
            <aside className="jp-sd-home-care-tip">
              <h3>
                <span aria-hidden="true">💡</span>
                Home Care Tip
              </h3>

              <p>{service.homeCareTip}</p>
            </aside>
          </div>
        )}
      </section>

      {/* =====================================
          WHAT TO EXPECT DURING YOUR VISIT
      ====================================== */}

      <SectionWave topBg="#ffffff" bottomBg="#f5fbfb" />

      <section className="jp-sd-band jp-sd-band--expect">
        <div className="jp-sd-container">
          <div className="jp-sd-center-head jp-expect-head">
            <h2>What to Expect During Your Visit</h2>
            <p>
              A calm, step-by-step experience explained
              clearly before care begins.
            </p>
          </div>

          <div
            className={`jp-expect-grid ${
              service.steps.length === 3
                ? "is-three"
                : "is-four"
            }`}
          >
            {service.steps.map((step, index) => (
              <Reveal
                key={step.title}
                delayMs={index * 90}
                className="jp-expect-reveal"
              >
                <div className="jp-expect-item">
                  <DentalStepIllustration
                    slug={service.slug}
                    serviceTitle={service.title}
                    stepIndex={index}
                  />

                  <span
                    className="jp-expect-dot"
                    style={{
                      backgroundColor: getStagePalette(index).accent,
                    }}
                    aria-hidden="true"
                  />

                  <h3>{step.title}</h3>

                  <p>{step.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          COMMON QUESTIONS
      ====================================== */}

      {service.faqs && service.faqs.length > 0 && (
        <>
          <SectionWave topBg="#f5fbfb" bottomBg="#F5F9F6" flip />
          <CommonQuestionsSection
            faqs={service.faqs}
            serviceTitle={service.title}
            isKidsCategory={isKidsCategory}
          />
          <SectionWave topBg="#F5F9F6" bottomBg="#ffffff" />
        </>
      )}

      {(!service.faqs || service.faqs.length === 0) && (
        <SectionWave topBg="#f5fbfb" bottomBg="#ffffff" flip />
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

      <SiteFooter />

    </main>
  );
}