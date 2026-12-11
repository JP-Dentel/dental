import Image from "next/image";
import Link from "next/link";
import HeroBanner from "./components/HeroBanner";
import TreatmentsSection from "./components/TreatmentsSection";
import DoctorSection from "./components/DoctorSection";
import BeforeAfterSection from "./components/BeforeAfterSection";
import ReviewsSection from "./components/ReviewsSection";
import ClinicGallery from "./components/ClinicGallery";
import ParentsGuideSection from "./components/ParentsGuideSection";
import PricingAndBlogSection from "./components/PricingAndBlogSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import BookNowPopup from "./components/BookNowPopup";
import Reveal from "./components/Reveal";
import { CLINIC_INFO } from "./data/clinic";

const WHY_AND_TECH_POINTS = [
  {
    icon: "care",
    title: "Gentle, Comfort-Focused Care",
    description:
      "Unhurried appointments with calm communication so children and anxious adults feel completely relaxed.",
  },
  {
    icon: "child",
    title: "Dedicated Kids & Family Suites",
    description:
      "Warm pediatric consultation spaces and a welcoming lounge built for infants, children, and seniors.",
  },
  {
    icon: "technology",
    title: "Modern Equipment & Sterilization",
    description:
      "Rotary endodontics, soft-tissue lasers, and hospital-grade sterilization protocols for precise care.",
  },
  {
    icon: "smile",
    title: "Transparent Treatment Guidance",
    description:
      "Clear explanation of diagnosis, options, and fees upfront before starting any dental procedure.",
  },
];

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC_INFO.name,
  description:
    "Family and Pediatric Dental Clinic in Paramathi Velur offering preventive dentistry, painless root canal treatment, braces, aligners, and dental implants.",
  address: {
    "@type": "PostalAddress",
    addressLocality: CLINIC_INFO.city,
    addressRegion: CLINIC_INFO.state,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.110743589059243,
    longitude: 78.00452567504671,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    ratingCount: "6",
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "At what age should my child have their first pediatric dental visit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We recommend scheduling your child's first dental check-up around their first birthday or within 6 months of the first baby tooth appearing. Early, gentle check-ups let children get comfortable with our friendly kid-focused team while preventing early childhood cavities.",
      },
    },
    {
      "@type": "Question",
      name: "How do you help anxious or nervous children feel calm during treatment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our clinic uses Tell-Show-Do behavior guidance, kid-friendly visuals, unhurried appointments, and warm numbing gels before any procedure so children feel relaxed, heard, and fear-free at every visit.",
      },
    },
    {
      "@type": "Question",
      name: "Are baby teeth really important if they will eventually fall out?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Healthy milk teeth guide permanent teeth into the right position, support clear speech, and help children chew nutritious foods properly. Treating baby teeth early prevents painful infections and future crowding.",
      },
    },
    {
      "@type": "Question",
      name: "How can we protect our child's permanent molars from cavities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Routine 6-month check-ups paired with painless Pit & Fissure Sealants and gentle fluoride varnish seal deep chewing grooves on growing molars, dramatically lowering cavity risk during school years.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer gentle laser tongue-tie release and early bite guidance for kids?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! JP Dental Care provides gentle pediatric laser tongue-tie & lip-tie evaluation, painless baby tooth pulp care (pulpectomy), space maintainers, and habit-breaking appliances to guide healthy jaw and smile growth.",
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col">
      {/* Structured SEO Data (Dentist LocalBusiness + FAQPage) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA),
        }}
      />

      {/* 1. Split Hero Section */}
      <HeroBanner />

      {/* 2. Specialized Care for Every Smile (Kids & Adult Tabs + Popular Treatment Links) */}
      <TreatmentsSection />

      {/* 3. Meet Our Doctor (Vision/Mission linked to /about) */}
      <DoctorSection />

      {/* 4. Interactive Before & After Smile Gallery */}
      <BeforeAfterSection />

      {/* 5. Merged Why Choose Us & Modern Technology */}
      <section
        id="why-us"
        className="w-full scroll-mt-24 bg-[#f4f9fb] px-5 py-16"
      >
        <div className="mx-auto w-full max-w-[1180px]">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="jp-sec-eyebrow">WHY CHOOSE US &amp; TECHNOLOGY</span>
            <h2 className="jp-sec-title">
              Why Families Trust {CLINIC_INFO.name}
            </h2>
            <p className="jp-sec-subtitle">
              Modern clinical equipment paired with gentle, family-centered care
              in a clean, reassuring environment.
            </p>
          </Reveal>

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            {/* 4 Key Pillars */}
            <div className="grid gap-5 sm:grid-cols-2">
              {WHY_AND_TECH_POINTS.map((item, idx) => (
                <Reveal key={item.icon} delayMs={idx * 80}>
                  <article className="group flex h-full flex-col rounded-[22px] border border-[#1C2947]/8 bg-white p-6 shadow-[0_8px_24px_rgba(28,41,71,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#648430]/35 hover:shadow-[0_14px_30px_rgba(28,41,71,0.1)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef5e4] text-[#648430] transition-all duration-300 group-hover:bg-[#1C2947] group-hover:text-white">
                      {item.icon === "care" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-6 w-6"
                          aria-hidden="true"
                        >
                          <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
                          <path d="m8.5 12 2.2 2.2 4.8-4.8" />
                        </svg>
                      )}
                      {item.icon === "child" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-6 w-6"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="8" r="5" />
                          <path d="M9.5 9h.01M14.5 9h.01" />
                          <path d="M9.5 12c1.5 1.5 3.5 1.5 5 0" />
                          <path d="M5 21v-2a7 7 0 0 1 14 0v2Z" />
                        </svg>
                      )}
                      {item.icon === "technology" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-6 w-6"
                          aria-hidden="true"
                        >
                          <rect x="3" y="4" width="18" height="13" rx="2" />
                          <path d="M8 21h8M12 17v4" />
                          <path d="M7 10h2l1.5 3 2.5-6 1.5 3H17" />
                        </svg>
                      )}
                      {item.icon === "smile" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-6 w-6"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <path d="M8 14s1.5 3 4 3 4-3 4-3" />
                          <path d="M9 9h.01M15 9h.01" />
                        </svg>
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-6 text-[#4b5563]">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Featured Modern Equipment Suite Photo */}
            <Reveal variant="right" delayMs={120}>
              <div className="group relative overflow-hidden rounded-[26px] border border-[#1C2947]/10 bg-white shadow-[0_14px_34px_rgba(28,41,71,0.08)]">
                <div className="relative aspect-[4/3.6] overflow-hidden bg-[#e8f5f7]">
                  <Image
                    src="/assets/clinic-4.jpg"
                    alt="Modern sterilized dental treatment suite at JP Dental Care"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#648430]">
                    STERILE CLINICAL SUITE
                  </span>
                  <h3 className="mt-1.5 text-xl font-extrabold text-[#111111]">
                    Modern Dental Equipment &amp; Hygiene
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#4b5563]">
                    Designed to deliver accurate, calm, and infection-controlled
                    dental care for children and adults.
                  </p>
                  <Link
                    href="/#contact-us"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1C2947] hover:text-[#e8622c]"
                  >
                    <span>Schedule a Clinic Visit</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Google Verified Patient Reviews */}
      <ReviewsSection />

      {/* 7. Clinic Tour Photo Slider */}
      <ClinicGallery />

      {/* 8. Interactive 3-Step Dental Care Tips */}
      <ParentsGuideSection />

      {/* 9. Transparent Pricing, EMI & 3 Dental Health Blog Articles */}
      <PricingAndBlogSection />

      {/* 10. FAQ Section */}
      <FAQSection />

      {/* 11. Contact + Map + Quick Appointment Form + Footer */}
      <ContactSection />

      {/* Appointment Popup */}
      <BookNowPopup />
    </main>
  );
}
