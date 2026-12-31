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

export interface RelatedServiceLink {
  title: string;
  href: string;
  summary: string;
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
  relatedServices = [],
}: {
  service: ServiceDetailData;
  relatedServices?: RelatedServiceLink[];
}) {
  const isKidsCategory = service.categoryLabel.toLowerCase().includes("kids");
  const categoryPath = isKidsCategory ? "/services/kids" : "/services/adult";
  const pagePath = service.slug
    ? `${categoryPath}/${service.slug}`
    : categoryPath;
  const canonicalUrl = `${CLINIC_INFO.siteUrl}${pagePath}`;
  const whatsappServiceHref = `${CLINIC_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hi ${CLINIC_INFO.name}, I would like to enquire about ${service.title} at your ${CLINIC_INFO.city} clinic.`
  )}`;

  const overviewText = Array.isArray(service.overview)
    ? service.overview.join(" ")
    : service.overview;

  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "MedicalProcedure",
      "@id": `${canonicalUrl}#procedure`,
      name: `${service.title} in ${CLINIC_INFO.city}, ${CLINIC_INFO.district}`,
      description: `${service.intro} ${overviewText}`.trim(),
      url: canonicalUrl,
      image: `${CLINIC_INFO.siteUrl}${service.image}`,
      howPerformed: service.steps
        .map((step, i) => `${i + 1}. ${step.title}: ${step.detail}`)
        .join(" "),
      provider: {
        "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
      },
    },
    {
      "@type": "Dentist",
      "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
      name: CLINIC_INFO.name,
      url: CLINIC_INFO.siteUrl,
      telephone: "+917810018012",
      email: CLINIC_INFO.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: CLINIC_INFO.streetAddress,
        addressLocality: CLINIC_INFO.locality,
        addressRegion: CLINIC_INFO.state,
        postalCode: CLINIC_INFO.postalCode,
        addressCountry: CLINIC_INFO.country,
      },
      areaServed: [
        { "@type": "City", name: CLINIC_INFO.city },
        { "@type": "AdministrativeArea", name: CLINIC_INFO.district },
        { "@type": "State", name: CLINIC_INFO.state },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${CLINIC_INFO.siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${CLINIC_INFO.siteUrl}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: service.categoryLabel,
          item: `${CLINIC_INFO.siteUrl}${categoryPath}`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: service.title,
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (service.faqs && service.faqs.length > 0) {
    schemaGraph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
  }

  return (
    <main className="jp-sd-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": schemaGraph,
          }),
        }}
      />

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="jp-sd-hero">
        <div className="jp-sd-container">
          <nav className="jp-sd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <Link href={categoryPath}>{service.categoryLabel}</Link>
            <span aria-hidden="true">/</span>
            <span className="jp-sd-crumb-current">{service.title}</span>
          </nav>

          <div className="jp-sd-hero-grid">
            <div className="jp-sd-hero-copy">
              <span className="jp-sd-cat-pill">
                {service.categoryLabel} • {CLINIC_INFO.city},{" "}
                {CLINIC_INFO.district}
              </span>

              <h1>{service.title}</h1>

              {service.subtitle && (
                <p className="jp-sd-subtitle">{service.subtitle}</p>
              )}

              <p className="jp-sd-intro">{service.intro}</p>

              <div className="jp-sd-hero-actions">
                <BookAppointmentButton
                  serviceName={service.title}
                  className="jp-sd-cta-primary"
                >
                  <span>Book Appointment</span>
                  <span aria-hidden="true">→</span>
                </BookAppointmentButton>

                <a
                  href={whatsappServiceHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#edfcf2] px-5 py-2.5 text-[14px] font-bold text-[#146c38] transition hover:bg-[#25D366] hover:text-white"
                >
                  <span>WhatsApp Enquiry</span>
                </a>

                <Link href={categoryPath} className="jp-sd-back-inline">
                  <span aria-hidden="true">←</span>
                  <span>
                    All {isKidsCategory ? "Kids" : "Adult"} Treatments
                  </span>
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
            <h2>Understanding {service.title}</h2>

            {(Array.isArray(service.overview)
              ? service.overview
              : [service.overview]
            ).map((paragraph, index) => (
              <p key={index} className="jp-sd-body-copy">
                {paragraph}
              </p>
            ))}

            {service.reassuranceNote && (
              <p className="jp-sd-note">{service.reassuranceNote}</p>
            )}
          </div>

          <div>
            <h3>{service.whoTitle}</h3>

            {service.whoIntro && (
              <p className="jp-sd-who-intro">{service.whoIntro}</p>
            )}

            <ul className="jp-sd-hairline-list">
              {service.who.map((item) => (
                <li key={item}>
                  <span className="jp-sd-check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Key Benefits */}
        {service.benefits && service.benefits.length > 0 && (
          <div className="jp-sd-container mt-10">
            <div className="rounded-3xl border border-[#0e8e97]/15 bg-[#f4fafb] p-6 sm:p-8">
              <h3 className="font-heading text-[21px] font-semibold text-[#14213D]">
                Key Benefits of {service.title}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-[#2f3b52]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef5e4] text-[12px] font-bold text-[#648430]"
                    >
                      ✓
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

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
              A calm, step-by-step experience at {CLINIC_INFO.name} in{" "}
              {CLINIC_INFO.city}, {CLINIC_INFO.district} explained clearly
              before care begins.
            </p>
          </div>

          <div
            className={`jp-expect-grid ${
              service.steps.length === 3 ? "is-three" : "is-four"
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
          E-E-A-T DOCTOR & CLINIC TRUST STRIP
      ====================================== */}

      <section
        className="w-full bg-white pb-6 pt-2"
        aria-label="Clinical specialist and clinic location"
      >
        <div className="jp-sd-container">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#1C2947]/10 bg-[#f8fbfc] px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#14213D] font-heading text-[14px] font-bold text-white">
                JP
              </div>
              <div>
                <p className="text-[14.5px] font-bold text-[#14213D]">
                  Clinical Care by {CLINIC_INFO.doctor.name} (
                  {CLINIC_INFO.doctor.qualification})
                </p>
                <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#4b5563]">
                  {CLINIC_INFO.address} · Serving {CLINIC_INFO.city}, Velur
                  &amp; {CLINIC_INFO.district} · {CLINIC_INFO.timings}
                </p>
              </div>
            </div>
            <Link
              href="/about"
              className="shrink-0 text-[13.5px] font-bold text-[#0e8e97] hover:text-[#14213D]"
            >
              About Our Clinic →
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
          RELATED TREATMENTS (TOPICAL CLUSTER)
      ====================================== */}

      {relatedServices.length > 0 && (
        <section
          className="w-full bg-white py-8"
          aria-labelledby="jp-related-treatments-title"
        >
          <div className="jp-sd-container">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <h2
                id="jp-related-treatments-title"
                className="font-heading text-[22px] font-semibold text-[#14213D]"
              >
                Related {isKidsCategory ? "Kids" : "Adult"} Dental Treatments
              </h2>
              <Link
                href="/services"
                className="text-[13.5px] font-bold text-[#0e8e97] hover:text-[#14213D]"
              >
                View All Services →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[#1C2947]/10 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0e8e97]/40 hover:shadow-[0_10px_24px_rgba(28,41,71,0.07)]"
                >
                  <div>
                    <h3 className="font-heading text-[17px] font-semibold text-[#14213D] group-hover:text-[#648430]">
                      {rel.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4b5563]">
                      {rel.summary}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-[#0e8e97]">
                    Learn More →
                  </span>
                </Link>
              ))}
            </div>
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
              <h2>Ready to Discuss {service.title}?</h2>

              <p>
                Book a gentle consultation at {CLINIC_INFO.name} in{" "}
                {CLINIC_INFO.city}, {CLINIC_INFO.district} ({CLINIC_INFO.address}
                ) &mdash; our team guides every family at a comfortable pace.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <BookAppointmentButton
                serviceName={service.title}
                className="jp-sd-cta-primary"
              >
                <span>Book Consultation</span>
                <span aria-hidden="true">→</span>
              </BookAppointmentButton>

              <a
                href={whatsappServiceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-5 py-3 text-[14px] font-bold text-white transition hover:bg-[#1ebe5d]"
              >
                WhatsApp
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center rounded-full border border-[#1C2947]/20 bg-white px-5 py-3 text-[14px] font-bold text-[#14213D] transition hover:border-[#0e8e97] hover:text-[#0e8e97]"
              >
                Call {CLINIC_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
