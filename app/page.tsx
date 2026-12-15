import HeroBanner from "./components/HeroBanner";
import TreatmentsSection from "./components/TreatmentsSection";
import DoctorSection from "./components/DoctorSection";
import BeforeAfterSection from "./components/BeforeAfterSection";
import ReviewsSection from "./components/ReviewsSection";
import ClinicGallery from "./components/ClinicGallery";
import ParentsGuideSection from "./components/ParentsGuideSection";
import WhyUsSection from "./components/WhyUsSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import BookNowPopup from "./components/BookNowPopup";
import { CLINIC_INFO } from "./data/clinic";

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

      {/* 7. Why JP Dental Care */}
      <WhyUsSection />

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
