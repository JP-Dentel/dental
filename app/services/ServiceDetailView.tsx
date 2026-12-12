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
  overview: string;
  reassuranceNote: string;
  whoTitle: string;
  whoIntro?: string;
  who: string[];
  steps: ServiceStep[];
  benefits?: string[];
  faqs?: ServiceFaq[];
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
  return (
    <main className="jp-sd-page">
      {/* Subtle Top Breadcrumb + Clean Split Hero */}
      <section className="jp-sd-hero">
        <div className="jp-sd-container">
          <nav className="jp-sd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#services">Specialized Care</Link>
            <span aria-hidden="true">/</span>
            <span className="jp-sd-crumb-current">{service.title}</span>
          </nav>

          <div className="jp-sd-hero-grid">
            <div className="jp-sd-hero-copy">
              <span className="jp-sd-cat-pill">{service.categoryLabel}</span>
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

                <Link href="/#services" className="jp-sd-back-inline">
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

      {/* Open Hairline Clinical Overview & Patient Suitability */}
      <section className="jp-sd-band jp-sd-band--white">
        <div className="jp-sd-container jp-sd-split-open">
          <div>
            <h2>Understanding This Treatment</h2>
            <p className="jp-sd-body-copy">{service.overview}</p>
            <p className="jp-sd-note">{service.reassuranceNote}</p>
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
      </section>

      {/* Open Borderless Step-by-Step Visit Guide */}
      <section className="jp-sd-band jp-sd-band--mist">
        <div className="jp-sd-container">
          <div className="jp-sd-center-head">
            <h2>What to Expect During Your Visit</h2>
            <p>
              A calm, step-by-step experience explained clearly before care
              begins.
            </p>
          </div>

          <div
            className={`jp-sd-steps ${
              service.steps.length === 3 ? "is-three" : "is-four"
            }`}
          >
            <div className="jp-sd-steps-line" aria-hidden="true" />
            {service.steps.map((step, index) => (
              <div className="jp-sd-step" key={step.title}>
                <div className="jp-sd-step-num">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Care Highlights + Hairline FAQs */}
      {((service.benefits && service.benefits.length > 0) ||
        (service.faqs && service.faqs.length > 0)) && (
        <section className="jp-sd-band jp-sd-band--white">
          <div className="jp-sd-container jp-sd-extra-stack">
            {service.benefits && service.benefits.length > 0 && (
              <div className="jp-sd-benefits-wrap">
                <h2>Care Highlights</h2>
                <div className="jp-sd-benefits-row">
                  {service.benefits.map((benefit, index) => (
                    <div className="jp-sd-benefit-item" key={benefit}>
                      <span className="jp-sd-benefit-idx">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p>{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.faqs && service.faqs.length > 0 && (
              <div className="jp-sd-faq-wrap">
                <h2>Common Questions</h2>
                <div className="jp-sd-faq-list">
                  {service.faqs.map((faq, index) => (
                    <details className="jp-sd-faq" key={faq.q}>
                      <summary>
                        <span className="jp-sd-faq-q">
                          <span className="jp-sd-faq-idx">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{faq.q}</span>
                        </span>
                        <span className="jp-sd-faq-plus" aria-hidden="true">
                          +
                        </span>
                      </summary>
                      <p className="jp-sd-faq-a">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Clean Brand Navy Closing Callout */}
      <section className="jp-sd-band jp-sd-band--cta">
        <div className="jp-sd-container">
          <div className="jp-sd-cta-bar">
            <div>
              <h2>Ready to Discuss Your Care Plan?</h2>
              <p>
                Book a gentle consultation at {CLINIC_INFO.name},{" "}
                {CLINIC_INFO.city} — our team guides every family at a comfortable
                pace.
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
