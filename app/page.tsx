import type { Metadata } from "next";
import HeroBanner from "./components/HeroBanner";
import TreatmentsSection from "./components/TreatmentsSection";
import DoctorSection from "./components/DoctorSection";
import BeforeAfterSection from "./components/BeforeAfterSection";
import BlogsSection from "./components/BlogsSection";
import ReviewsSection from "./components/ReviewsSection";
import ClinicGallery from "./components/ClinicGallery";
import ParentsGuideSection from "./components/ParentsGuideSection";
import FAQSection from "./components/FAQSection";
import NoCavityClub from "./components/NoCavityClub";
import ContactSection from "./components/ContactSection";
import EquipmentShowcaseCard from "./components/EquipmentShowcaseCard";
import BookNowPopup from "./components/BookNowPopup";
import Reveal from "./components/Reveal";
import SectionWave from "./components/SectionWave";
import { CLINIC_INFO } from "./data/clinic";
import { fetchSanityPostsSafe } from "./lib/sanity";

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
    curveColorClass: "text-white/8",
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
    curveColorClass: "text-[#0D7A6F]/12",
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
    curveColorClass: "text-[#F45B20]/12",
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
    curveColorClass: "text-[#1D4ED8]/12",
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

export const metadata: Metadata = {
  title:
    "JP Dental Care | Pediatric & Family Dentist in Paramathi Velur, Namakkal",
  description:
    "Trusted pediatric and family dental clinic in Paramathi Velur, Namakkal. Gentle kids dentistry, sealants, painless root canal, braces, aligners & dental implants by Dr. J. Parthipann, MDS.",
  alternates: {
    canonical: "https://jpdentalcare.in/",
  },
};

const SITE_SCHEMA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dentist",
      "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
      name: CLINIC_INFO.name,
      url: CLINIC_INFO.siteUrl,
      description:
        "Family and Pediatric Dental Clinic in Paramathi Velur, Namakkal offering preventive dentistry, painless root canal treatment, braces, aligners, tongue-tie assessment, and dental implants.",
      telephone: "+917810018012",
      email: CLINIC_INFO.email,
      image: `${CLINIC_INFO.siteUrl}/assets/hero-clinic-reception.webp`,
      logo: `${CLINIC_INFO.siteUrl}/assets/jp-dental-logo.webp`,
      medicalSpecialty: ["Pediatric", "Dentistry"],
      address: {
        "@type": "PostalAddress",
        streetAddress: CLINIC_INFO.streetAddress,
        addressLocality: CLINIC_INFO.locality,
        addressRegion: CLINIC_INFO.state,
        postalCode: CLINIC_INFO.postalCode,
        addressCountry: CLINIC_INFO.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.110743589059243,
        longitude: 78.00452567504671,
      },
      hasMap: CLINIC_INFO.googleProfileUrl,
      areaServed: [
        { "@type": "City", name: CLINIC_INFO.city },
        { "@type": "AdministrativeArea", name: CLINIC_INFO.district },
        { "@type": "State", name: CLINIC_INFO.state },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:30",
          closes: "20:30",
        },
      ],
      sameAs: [
        CLINIC_INFO.social.instagram,
        CLINIC_INFO.social.youtube,
        CLINIC_INFO.social.facebook,
        CLINIC_INFO.googleProfileUrl,
      ],
      founder: {
        "@id": `${CLINIC_INFO.siteUrl}/#doctor`,
      },
      availableService: [
        {
          "@type": "MedicalProcedure",
          name: "Pediatric Check-ups & Fluoride Care",
          url: `${CLINIC_INFO.siteUrl}/services/kids/pediatric-checkups-fluoride-care`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Pit & Fissure Sealants",
          url: `${CLINIC_INFO.siteUrl}/services/kids/pit-and-fissure-sealants`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Pediatric Fillings & Crowns",
          url: `${CLINIC_INFO.siteUrl}/services/kids/pediatric-fillings-and-crowns`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Pulp Therapy for Baby Teeth",
          url: `${CLINIC_INFO.siteUrl}/services/kids/baby-tooth-pulp-therapy`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Space Maintainers & Growth Guidance",
          url: `${CLINIC_INFO.siteUrl}/services/kids/space-maintainers-growth-guidance`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Oral Habit Guidance & Appliances",
          url: `${CLINIC_INFO.siteUrl}/services/kids/habit-breaking-appliances`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Tongue-Tie Assessment & Release",
          url: `${CLINIC_INFO.siteUrl}/services/kids/laser-tongue-lip-tie-release`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Behaviour Support, Sedation & Special Care Dentistry",
          url: `${CLINIC_INFO.siteUrl}/services/kids/sedation-special-needs-dentistry`,
        },
        {
          "@type": "MedicalProcedure",
          name: "General & Preventive Dentistry",
          url: `${CLINIC_INFO.siteUrl}/services/adult/general-and-preventive-dentistry`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Restorative Dentistry",
          url: `${CLINIC_INFO.siteUrl}/services/adult/restorative-dentistry`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Root Canal Treatment",
          url: `${CLINIC_INFO.siteUrl}/services/adult/root-canal-treatment`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Crowns & Bridges",
          url: `${CLINIC_INFO.siteUrl}/services/adult/crowns-and-bridges`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Orthodontics & Aligners",
          url: `${CLINIC_INFO.siteUrl}/services/adult/orthodontics-and-aligners`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Smile Makeover & Cosmetic Dentistry",
          url: `${CLINIC_INFO.siteUrl}/services/adult/smile-makeover-and-cosmetic-dentistry`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Dental Implants",
          url: `${CLINIC_INFO.siteUrl}/services/adult/dental-implants`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Dentures & Removable Prosthodontics",
          url: `${CLINIC_INFO.siteUrl}/services/adult/dentures-and-removable-prosthodontics`,
        },
      ],
    },
    {
      "@type": "Person",
      "@id": `${CLINIC_INFO.siteUrl}/#doctor`,
      name: CLINIC_INFO.doctor.name,
      jobTitle: "Pediatric and Preventive Dentist (MDS)",
      worksFor: {
        "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
      },
      image: `${CLINIC_INFO.siteUrl}/assets/hero-doctor-suite.webp`,
    },
    {
      "@type": "WebSite",
      "@id": `${CLINIC_INFO.siteUrl}/#website`,
      name: CLINIC_INFO.name,
      url: CLINIC_INFO.siteUrl,
      publisher: {
        "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": `${CLINIC_INFO.siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "At what age should my child have their first pediatric dental visit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A child's first dental visit should be when the first tooth appears, and no later than the first birthday. Early dental visits help monitor tooth development, assess cavity risk and guide parents on healthy oral care habits.",
          },
        },
        {
          "@type": "Question",
          name: "How do you help anxious or nervous children feel calm during treatment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We use familiarisation visits, child-friendly behaviour guidance and a calm, individualised approach. Additional support, including sedation, may be discussed after medical assessment when appropriate.",
          },
        },
        {
          "@type": "Question",
          name: "Are baby teeth really important if they will eventually fall out?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Healthy baby teeth support chewing, speech and appearance, and hold space for permanent teeth. Timely dental care can help restore damaged teeth and support healthy dental development.",
          },
        },
        {
          "@type": "Question",
          name: "How can we protect our child's permanent molars from cavities?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pit & Fissure Sealants are thin protective coatings applied to the grooves of back teeth to help prevent decay. Regular dental check-ups and twice-daily brushing with fluoride toothpaste are also important.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer tongue-tie assessment and early bite guidance for kids?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! JP Dental Care provides function-based tongue-tie assessment, pulp therapy for baby teeth, space maintainers and oral habit guidance. Treatment recommendations are based on each child's individual needs.",
          },
        },
      ],
    },
  ],
};



export default async function Home() {
  const initialPosts = await fetchSanityPostsSafe();

  return (
    <main className="flex w-full flex-1 flex-col overflow-x-clip">
      {/* Structured SEO Data (Connected Schema.org @graph) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SITE_SCHEMA_GRAPH),
        }}
      />

      {/* 1. Split Hero Section */}
      <HeroBanner />

      {/* 2. Meet Our Doctor (Clean White Background) */}
      <DoctorSection />

      <div
        className="pointer-events-none relative z-20"
        style={{
          marginTop: "calc(-1 * clamp(44px, 5.2vw, 72px) + 2px)",
        }}
      >
        <SectionWave topBg="transparent" bottomBg="var(--jp-gallery-bg)" />
        <div
          aria-hidden="true"
          className="h-1 w-full"
          style={{ backgroundColor: "var(--jp-gallery-bg)", marginTop: "-1px" }}
        />
      </div>

      {/* 3. Explore Our Dental Clinic (Centered Placeholders + Full-Width Scroll) */}
      <ClinicGallery />

      <SectionWave topBg="var(--jp-gallery-bg)" bottomBg="var(--jp-treatment-bg)" flip />

      {/* 4. Specialized Care for Every Smile (Kids & Adult Tabs + Popular Treatment Links) */}
      <TreatmentsSection />

      <SectionWave topBg="var(--jp-treatment-wave)" bottomBg="var(--jp-before-after-bg)" />

      {/* 5. Interactive Before & After Smile Gallery */}
      <BeforeAfterSection />

      <SectionWave topBg="var(--jp-before-after-bg)" bottomBg="var(--jp-healthy-bg)" flip />

      {/* 6. Simple Steps for a Lifetime of Healthy Smiles */}
      <ParentsGuideSection />

      <SectionWave topBg="var(--jp-healthy-bg)" bottomBg="var(--jp-trust-bg)" />

      {/* 7. Why Families Trust JP Dental Care */}
      <section
        id="why-us"
        className="w-full scroll-mt-24 overflow-x-clip bg-[#EDF6FC] px-5 py-14 md:py-16"
      >
        <div className="mx-auto w-full max-w-295">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="jp-sec-title">
              <span aria-hidden="true" className="mr-2">
                💚
              </span>
              <span className="text-[#1C2947]">Why Families Trust</span>{" "}
              <span className="text-black">{CLINIC_INFO.name}</span>
            </h2>
            <p className="jp-sec-subtitle mx-auto max-w-3xl">
              Modern clinical equipment paired with gentle, family-centered care
              in a clean, reassuring environment.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-[38%_minmax(0,1fr)_minmax(0,1fr)] lg:auto-rows-fr">
            {/* Featured Modern Equipment Suite Card (Auto-Cycling Gallery Equipment & Hygiene Photos) */}
            <Reveal
              variant="left"
              className="h-full sm:col-span-2 lg:col-span-1 lg:row-span-2"
            >
              <EquipmentShowcaseCard />
            </Reveal>

            {/* 4 Key Feature Cards (2x2 Grid on Right Side) */}
            {WHY_AND_TECH_POINTS.map((item, idx) => (
              <Reveal
                key={item.icon}
                variant="pop"
                delayMs={idx * 85}
                className="h-full"
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${item.cardBgClass}`}
                >
                  {/* Top-Right Decorative Smile Curve */}
                  <svg
                    viewBox="0 0 180 110"
                    fill="none"
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-2 -right-2 h-26 w-42 ${item.curveColorClass}`}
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
                    className={`relative z-10 mt-5 font-heading text-xl font-semibold leading-tight sm:text-[21px] ${item.titleColorClass}`}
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

      <SectionWave topBg="var(--jp-trust-bg)" bottomBg="var(--jp-blog-bg)" flip />

      {/* 8. Helpful Dental Blogs & Guides */}
      <BlogsSection initialPosts={initialPosts} />

      <SectionWave topBg="var(--jp-blog-bg)" bottomBg="var(--jp-review-bg)" />

      {/* 9. Google Verified Patient Reviews */}
      <ReviewsSection />

      <SectionWave topBg="var(--jp-review-bg)" bottomBg="var(--jp-faq-bg)" />

      {/* 9. FAQ Section */}
      <FAQSection />

      <SectionWave topBg="var(--jp-faq-bg)" bottomBg="var(--jp-club-bg)" flip />

      <NoCavityClub />

      {/* 10. Contact + Map + Quick Appointment Form + Footer */}
      <ContactSection />

      {/* Appointment Popup */}
      <BookNowPopup />
    </main>
  );
}
