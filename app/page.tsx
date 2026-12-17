import Image from "next/image";
import Link from "next/link";
import HeroBanner from "./components/HeroBanner";
import TreatmentsSection from "./components/TreatmentsSection";
import DoctorSection from "./components/DoctorSection";
import BeforeAfterSection from "./components/BeforeAfterSection";
import ReviewsSection from "./components/ReviewsSection";
import ClinicGallery from "./components/ClinicGallery";
import ParentsGuideSection from "./components/ParentsGuideSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import BookNowPopup from "./components/BookNowPopup";
import Reveal from "./components/Reveal";
import { CLINIC_INFO } from "./data/clinic";

type WhyTrustIcon = "care" | "child" | "technology" | "smile";

interface WhyTrustPoint {
  icon: WhyTrustIcon;
  title: string;
  description: string;
  cardBgClass: string;
  titleColorClass: string;
  descColorClass: string;
  iconColorClass: string;
  curveColorClass: string;
}

const WHY_AND_TECH_POINTS: WhyTrustPoint[] = [
  {
    icon: "care",
    title: "Gentle, Comfort-Focused Care",
    description:
      "Unhurried appointments with calm communication so children and anxious adults feel completely relaxed.",
    cardBgClass: "bg-[#14213D]",
    titleColorClass: "text-white",
    descColorClass: "text-white/90",
    iconColorClass: "text-[#74E8C4]",
    curveColorClass: "text-white/[0.08]",
  },
  {
    icon: "child",
    title: "Dedicated Kids & Family Suites",
    description:
      "Warm pediatric consultation spaces and a welcoming lounge built for infants, children, and seniors.",
    cardBgClass: "bg-[#DDF5EB]",
    titleColorClass: "text-[#14213D]",
    descColorClass: "text-[#1C2947]/90",
    iconColorClass: "text-[#0D7A6F]",
    curveColorClass: "text-[#0D7A6F]/[0.12]",
  },
  {
    icon: "technology",
    title: "Modern Equipment & Sterilization",
    description:
      "Rotary endodontics, soft-tissue lasers, and hospital-grade sterilization protocols for precise care.",
    cardBgClass: "bg-[#FFECDC]",
    titleColorClass: "text-[#14213D]",
    descColorClass: "text-[#1C2947]/90",
    iconColorClass: "text-[#F45B20]",
    curveColorClass: "text-[#F45B20]/[0.12]",
  },
  {
    icon: "smile",
    title: "Transparent Treatment Guidance",
    description:
      "Clear explanation of diagnosis, options, and fees upfront before starting any dental procedure.",
    cardBgClass: "bg-[#E0E9FF]",
    titleColorClass: "text-[#14213D]",
    descColorClass: "text-[#1C2947]/90",
    iconColorClass: "text-[#1D4ED8]",
    curveColorClass: "text-[#1D4ED8]/[0.12]",
  },
];

function renderWhyTrustIcon(icon: WhyTrustIcon) {
  switch (icon) {
    case "care":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-11 w-11"
          aria-hidden="true"
        >
          <path d="M26 22.5c-3.8-2.6-6.5-5.3-6.5-8.2a3.8 3.8 0 0 1 6.5-2.6 3.8 3.8 0 0 1 6.5 2.6c0 2.9-2.7 5.6-6.5 8.2Z" />
          <path d="M7 33v7h5l13-1.5c2.2-.3 4.2-1.2 5.9-2.6l8-6.4a2.3 2.3 0 0 0-3-3.5l-6.4 4.8" />
          <path d="M7 33l6.5-5.2c1.8-1.4 4.2-1.9 6.4-1.3l6.6 1.8a2.2 2.2 0 0 1-1.1 4.2l-5.9-1.1" />
        </svg>
      );
    case "child":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-11 w-11"
          aria-hidden="true"
        >
          <circle cx="15" cy="14" r="4.5" />
          <path d="M6.5 31v-2.5a7.5 7.5 0 0 1 11.8-6.1" />
          <circle cx="33" cy="14" r="4.5" />
          <path d="M29.7 22.4a7.5 7.5 0 0 1 11.8 6.1V31" />
          <circle cx="24" cy="24" r="4" />
          <path d="M16.5 39v-2a7.5 7.5 0 0 1 15 0v2" />
        </svg>
      );
    case "technology":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-11 w-11"
          aria-hidden="true"
        >
          <path d="M18 14.5c3.4-2.2 8.2-1.2 9.4 3.2 1.2 4.3 0 10.2-1.8 15.3-1 2.9-2.2 5-3.8 5-1.7 0-2.2-4-3.8-4s-2.1 4-3.8 4c-1.6 0-2.8-2.1-3.8-5-1.8-5.1-3-11-1.8-15.3 1.2-4.4 6-5.4 9.4-3.2Z" />
          <path d="M35 8l1 3.2 3.2 1-3.2 1-1 3.2-1-3.2-3.2-1 3.2-1L35 8Z" />
          <path d="M41.5 18l.7 2.2 2.2.7-2.2.7-.7 2.2-.7-2.2-2.2-.7 2.2-.7.7-2.2Z" />
        </svg>
      );
    case "smile":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-11 w-11"
          aria-hidden="true"
        >
          <path d="M20 11c-6.6 0-12 4.3-12 9.5 0 2.7 1.4 5.1 3.7 6.8l-1.4 4.7 5.2-2.4c1.4.4 2.9.6 4.5.6 6.6 0 12-4.3 12-9.5S26.6 11 20 11Z" />
          <path d="M31.6 18.2c4.8 1.2 8.4 4.7 8.4 8.8 0 2.2-1.1 4.2-2.9 5.6l1.1 3.9-4.3-2c-1.1.3-2.3.5-3.6.5-4.3 0-8-2.1-9.6-5.1" />
          <circle cx="15" cy="20.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="20" cy="20.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="25" cy="20.5" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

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

      {/* 2. Meet Our Doctor (Clean White Background) */}
      <DoctorSection />

      {/* 3. Explore Our Dental Clinic (Centered Placeholders + Full-Width Scroll) */}
      <ClinicGallery />

      {/* 4. Specialized Care for Every Smile (Kids & Adult Tabs + Popular Treatment Links) */}
      <TreatmentsSection />

      {/* 5. Interactive Before & After Smile Gallery */}
      <BeforeAfterSection />

      {/* 6. Simple Steps for a Lifetime of Healthy Smiles */}
      <ParentsGuideSection />

      {/* 7. Why Families Trust JP Dental Care */}
      <section
        id="why-us"
        className="w-full scroll-mt-24 bg-[#EDF6FC] px-5 py-14 md:py-16"
      >
        <div className="mx-auto w-full max-w-[1180px]">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="jp-sec-title">
              <span aria-hidden="true" className="mr-2">
                💚
              </span>
              <span className="text-[#1C2947]">Why Families Trust</span>{" "}
              <span className="text-[#000000]">{CLINIC_INFO.name}</span>
            </h2>
            <p className="jp-sec-subtitle mx-auto max-w-3xl">
              Modern clinical equipment paired with gentle, family-centered care
              in a clean, reassuring environment.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-[38%_minmax(0,1fr)_minmax(0,1fr)] lg:auto-rows-fr">
            {/* Featured Modern Equipment Suite Card (Left Column, Spans 2 Rows on Desktop) */}
            <Reveal
              variant="left"
              className="h-full sm:col-span-2 lg:col-span-1 lg:row-span-2"
            >
              <div className="group relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#14213D] sm:min-h-[380px] lg:min-h-0">
                <Image
                  src="/assets/clinic-4.jpg"
                  alt="Modern sterilized dental treatment suite at JP Dental Care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(20, 33, 61, 0) 44%, rgba(20, 33, 61, 0.72) 70%, rgba(20, 33, 61, 0.96) 100%)",
                  }}
                />

                <div className="relative z-10 flex flex-col items-start p-6 sm:p-7">
                  <h3 className="max-w-[280px] font-heading text-[22px] font-bold leading-[1.2] text-white sm:text-[24px]">
                    Modern Dental Equipment &amp; Hygiene
                  </h3>

                  <Link
                    href="/#contact-us"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F45B20] px-5 py-2.5 text-[14px] font-bold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#df4d15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <span>Schedule a Clinic Visit</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path d="M4.5 11.5 11.5 4.5" />
                      <path d="M5.5 4.5h6v6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* 4 Key Feature Cards (2x2 Grid on Right Side) */}
            {WHY_AND_TECH_POINTS.map((item, idx) => (
              <Reveal key={item.icon} delayMs={idx * 70} className="h-full">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] p-6 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${item.cardBgClass}`}
                >
                  {/* Top-Right Decorative Smile Curve */}
                  <svg
                    viewBox="0 0 180 110"
                    fill="none"
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-2 -right-2 h-[104px] w-[168px] ${item.curveColorClass}`}
                  >
                    <path
                      d="M14 8C44 92 132 92 172 12"
                      stroke="currentColor"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div
                    className={`relative z-10 inline-flex w-fit origin-left transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${item.iconColorClass}`}
                  >
                    {renderWhyTrustIcon(item.icon)}
                  </div>

                  <h3
                    className={`relative z-10 mt-5 font-heading text-[20px] font-semibold leading-[1.25] sm:text-[21px] ${item.titleColorClass}`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`relative z-10 mt-2.5 text-[15px] leading-[1.58] ${item.descColorClass}`}
                  >
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Google Verified Patient Reviews */}
      <ReviewsSection />

      {/* 9. FAQ Section */}
      <FAQSection />

      {/* 10. Contact + Map + Quick Appointment Form + Footer */}
      <ContactSection />

      {/* Appointment Popup */}
      <BookNowPopup />
    </main>
  );
}
