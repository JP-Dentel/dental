import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_SERVICES, getServiceBySlug } from "../../data/services";
import "./service-detail.css";

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | JP Dental Care",
    };
  }

  return {
    title: `${service.title} | JP Dental Care`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = ALL_SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug
  );

  return (
    <main className="jp-svc-page">
      {/* Hero Banner */}
      <section className={`jp-svc-hero jp-svc-hero--${service.theme}`}>
        <div className="jp-svc-container">
          <Link href="/#services" className="jp-svc-back">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
            <span>Back to All Treatments</span>
          </Link>

          <div className="jp-svc-hero-grid">
            <div className="jp-svc-hero-copy">
              <span className="jp-svc-badge">{service.categoryLabel}</span>
              <h1 className="jp-svc-title">{service.title}</h1>
              <p className="jp-svc-overview">{service.overview}</p>

              <div className="jp-svc-actions">
                <Link href="/#contact-us" className="jp-svc-btn-primary">
                  Book Consultation
                </Link>
                <Link href="/#doctors" className="jp-svc-btn-secondary">
                  Meet Our Specialist
                </Link>
              </div>
            </div>

            <div className="jp-svc-hero-visual">
              <Image
                src={service.image}
                alt={service.alt}
                width={service.imageWidth}
                height={service.imageHeight}
                quality={100}
                preload
                className="jp-svc-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Included Specialities Breakdown */}
      <section className="jp-svc-section jp-svc-section--white">
        <div className="jp-svc-container">
          <div className="jp-svc-section-head">
            <span className="jp-svc-eyebrow">INCLUDED SPECIALITIES</span>
            <h2 className="jp-svc-h2">What This Care Covers</h2>
          </div>

          <div className="jp-svc-spec-grid">
            {service.specialities.map((spec, idx) => (
              <article key={spec.name} className="jp-svc-spec-card">
                <span className="jp-svc-spec-num">0{idx + 1}</span>
                <h3 className="jp-svc-spec-title">{spec.name}</h3>
                <p className="jp-svc-spec-desc">{spec.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Care Process & Benefits */}
      <section className="jp-svc-section jp-svc-section--mist">
        <div className="jp-svc-container">
          <div className="jp-svc-details-grid">
            <div className="jp-svc-card-panel">
              <span className="jp-svc-eyebrow">STEP-BY-STEP PROCESS</span>
              <h2 className="jp-svc-h2-sm">How We Care for Your Smile</h2>

              <div className="jp-svc-steps">
                {service.careSteps.map((step, i) => (
                  <div key={step.title} className="jp-svc-step">
                    <span className="jp-svc-step-num">0{i + 1}</span>
                    <div>
                      <h3 className="jp-svc-step-title">{step.title}</h3>
                      <p className="jp-svc-step-desc">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="jp-svc-side-stack">
              <div className="jp-svc-card-panel">
                <span className="jp-svc-eyebrow">WHO IT HELPS</span>
                <h2 className="jp-svc-h2-sm">Recommended For</h2>
                <ul className="jp-svc-checklist">
                  {service.whoItHelps.map((item) => (
                    <li key={item}>
                      <span className="jp-svc-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="jp-svc-card-panel jp-svc-card-panel--navy">
                <span className="jp-svc-eyebrow jp-svc-eyebrow--light">
                  KEY BENEFITS
                </span>
                <h2 className="jp-svc-h2-sm jp-svc-h2-sm--light">
                  Why Patients Choose This Care
                </h2>
                <ul className="jp-svc-checklist jp-svc-checklist--light">
                  {service.benefits.map((item) => (
                    <li key={item}>
                      <span
                        className="jp-svc-check jp-svc-check--light"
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
          </div>
        </div>
      </section>

      {/* Related Treatments */}
      <section className="jp-svc-section jp-svc-section--white">
        <div className="jp-svc-container">
          <div className="jp-svc-section-head">
            <span className="jp-svc-eyebrow">EXPLORE MORE</span>
            <h2 className="jp-svc-h2">More in {service.categoryLabel}</h2>
          </div>

          <div className="jp-svc-related-grid">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="jp-svc-related-card"
              >
                <div>
                  <h3 className="jp-svc-related-title">{rel.title}</h3>
                  <p className="jp-svc-related-desc">{rel.shortDesc}</p>
                </div>
                <span className="jp-svc-related-go" aria-hidden="true">
                  View Details →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
