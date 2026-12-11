import Image from "next/image";
import HeroBanner from "./components/HeroBanner";
import TreatmentsSection from "./components/TreatmentsSection";
import DoctorSection from "./components/DoctorSection";
import ClinicGallery from "./components/ClinicGallery";
import PatientReviews from "./components/PatientReviews";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import BookNowPopup from "./components/BookNowPopup";
import Reveal from "./components/Reveal";

const WHY_US_ITEMS = [
  {
    icon: "care",
    title: "Gentle, Comfort-Focused Care",
    description:
      "Comfortable dental care for every patient, with special attention to a relaxed and positive experience.",
  },
  {
    icon: "child",
    title: "Child-Friendly Clinic Environment",
    description:
      "A welcoming and friendly space designed to make children and families feel comfortable.",
  },
  {
    icon: "technology",
    title: "Modern Dental Technology",
    description:
      "Modern dental equipment and techniques to support quality and accurate dental treatment.",
  },
  {
    icon: "smile",
    title: "Personalized Patient Care",
    description:
      "Individual attention, clear guidance, and treatment planned around each patient's needs.",
  },
];

const PARENT_GUIDE = [
  {
    number: "01",
    icon: "brush",
    title: "Daily Oral Care",
    tip: "2 mins twice a day",
    description:
      "Turn morning and bedtime brushing into a cheerful family routine using a soft pediatric toothbrush.",
  },
  {
    number: "02",
    icon: "calendar",
    title: "Regular Dental Checkups",
    tip: "Every 6 months",
    description:
      "Routine six-month visits help monitor tooth eruption early and keep children completely comfortable at the clinic.",
  },
  {
    number: "03",
    icon: "nutrition",
    title: "Healthy Food Habits",
    tip: "Smile-friendly nutrition",
    description:
      "Encourage crunchy fruits, water after snacks, and balanced meals to build strong, cavity-resistant enamel.",
  },
];

const TECHNOLOGY_ITEMS = [
  {
    number: "01",
    title: "Modern Dental Equipment",
    image: "/assets/clinic-4.jpg",
    description:
      "Our clinic uses modern dental equipment to support comfortable and efficient dental care.",
  },
  {
    number: "02",
    title: "Advanced Dental Care",
    image: "/assets/clinic-5.jpg",
    description:
      "We focus on modern dental techniques and a patient-friendly approach for every smile.",
  },
];

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col">
      {/* 1. Hero Banner */}
      <HeroBanner />

      {/* 2. Specialized Care for Every Smile (16 Specialities across 4 Pastel Cards) */}
      <TreatmentsSection />

      {/* 3. Meet Our Doctor & Redesigned Vision/Mission */}
      <DoctorSection />

      {/* 4. Clinic Gallery */}
      <ClinicGallery />

      {/* 5. Why Choose Us */}
      <section
        id="why-us"
        className="w-full scroll-mt-24 bg-[#f4f9fb] px-5 py-16"
      >
        <div className="mx-auto w-full max-w-[1180px]">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="jp-sec-eyebrow">WHY CHOOSE US</span>
            <h2 className="jp-sec-title">Why Families Choose JP Dental Care</h2>
            <p className="jp-sec-subtitle">
              Creating healthy smiles through gentle care, modern technology,
              and a comfortable experience for every patient.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US_ITEMS.map((item, idx) => (
              <Reveal key={item.icon} delayMs={idx * 85}>
                <article className="group flex h-full flex-col items-center rounded-[24px] border border-[#1C2947]/8 bg-white p-7 text-center shadow-[0_8px_24px_rgba(28,41,71,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0c8696]/30 hover:shadow-[0_16px_34px_rgba(28,41,71,0.1)]">
                  <div className="flex h-15 w-15 items-center justify-center rounded-2xl bg-[#e8f7fa] text-[#0c8696] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1C2947] group-hover:text-white">
                    {item.icon === "care" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8"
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
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8" r="5" />
                        <path d="M7 7 5 4M17 7l2-3" />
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
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8"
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
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M8 14s1.5 3 4 3 4-3 4-3" />
                        <path d="M9 9h.01M15 9h.01" />
                      </svg>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#1C2947]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-6 text-[#4f647a]">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="mx-auto h-1 w-10 rounded-full bg-[#0c8696]/35 transition-all duration-300 group-hover:w-16 group-hover:bg-[#0c8696]" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Advanced Dental Technology */}
      <section
        id="advanced-technology"
        className="w-full scroll-mt-24 overflow-hidden bg-[#f4f9fb] px-5 pt-4 pb-16"
      >
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="mx-auto mb-12 max-w-3xl text-center">
            <span className="jp-sec-eyebrow">MODERN DENTISTRY</span>
            <h2 className="jp-sec-title">Advanced Dental Technology</h2>
            <p className="jp-sec-subtitle mx-auto max-w-2xl">
              Discover our modern dental environment and equipment, designed to
              support comfortable and quality dental care for every patient.
            </p>
          </Reveal>

          <div className="grid gap-7 md:grid-cols-2">
            {TECHNOLOGY_ITEMS.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 110}>
                <article className="group h-full overflow-hidden rounded-[26px] border border-[#1C2947]/8 bg-white shadow-[0_10px_30px_rgba(28,41,71,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(28,41,71,0.12)]">
                  <div className="relative h-[260px] overflow-hidden bg-[#e8f5f7] md:h-[310px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />

                    <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-base font-extrabold text-[#0c8696] shadow-md backdrop-blur-sm">
                      {item.number}
                    </div>
                  </div>

                  <div className="p-7 md:p-8">
                    <div className="mb-3.5 h-1 w-12 rounded-full bg-[#0c8696] transition-all duration-400 group-hover:w-20" />
                    <h3 className="text-xl font-extrabold text-[#1C2947] md:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-7 text-[#4f647a]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Redesigned Guidance for Parents */}
      <section id="parents-guide" className="parents-guide-section scroll-mt-24">
        <div className="parents-guide-inner">
          <Reveal className="parents-guide-heading">
            <span className="jp-sec-eyebrow">GUIDANCE FOR PARENTS</span>
            <h2 className="jp-sec-title">
              Simple Steps for a Lifetime of Healthy Smiles
            </h2>
            <p className="jp-sec-subtitle">
              Practical everyday habits that keep your child&apos;s teeth strong
              and every dental visit stress-free.
            </p>
          </Reveal>

          <div className="parents-guide-body">
            {/* Left — Editorial Real Photo Card */}
            <Reveal variant="left" delayMs={80}>
              <div className="parents-guide-media-card">
                <Image
                  src="/assets/parents-guide.jpg"
                  alt="Smiling mother and child brushing teeth together"
                  width={900}
                  height={900}
                  quality={95}
                  sizes="(max-width: 900px) 100vw, 45vw"
                  className="parents-guide-photo-img"
                />
                <div className="parents-guide-media-scrim">
                  <span className="parents-guide-media-pill">
                    Family Oral Wellness
                  </span>
                  <p className="parents-guide-media-caption">
                    Healthy habits start with cheerful daily routines at home.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right — Interactive Step Cards */}
            <div className="parents-guide-list">
              {PARENT_GUIDE.map((item, i) => (
                <Reveal key={item.number} variant="right" delayMs={i * 110}>
                  <article className="parents-guide-card">
                    <div className="parents-guide-icon-box" aria-hidden="true">
                      {item.icon === "brush" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.85}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
                          <path d="M5 19l4-4" />
                        </svg>
                      )}
                      {item.icon === "calendar" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.85}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
                          <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
                          <path d="M9 14l2 2 4-4" />
                        </svg>
                      )}
                      {item.icon === "nutrition" && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.85}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 21s-7-4.5-7-10a4.5 4.5 0 0 1 7-3.6A4.5 4.5 0 0 1 19 11c0 5.5-7 10-7 10Z" />
                          <path d="M12 7V4" />
                        </svg>
                      )}
                    </div>

                    <div>
                      <div className="parents-guide-card-top">
                        <span className="parents-guide-step">
                          STEP {item.number}
                        </span>
                        <h3 className="parents-guide-label">{item.title}</h3>
                      </div>
                      <p className="parents-guide-desc">{item.description}</p>
                      <span className="parents-guide-tip">
                        <span aria-hidden="true">•</span>
                        <span>{item.tip}</span>
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Patient Reviews */}
      <PatientReviews />

      {/* 9. FAQ Section */}
      <FAQSection />

      {/* 10. Contact Section & Footer */}
      <ContactSection />

      {/* Book Now Popup */}
      <BookNowPopup />
    </main>
  );
}
