
import HeroBanner from "./components/HeroBanner";
import PatientReviews from "./components/PatientReviews";
import ContactSection from "./components/ContactSection";
import ClinicGallery from "./components/ClinicGallery";
import FAQSection from "./components/FAQSection";
import DoctorSection from "./components/DoctorSection";
import BookNowPopup from "./components/BookNowPopup";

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

const DENTAL_FACTS = [
  {
    number: "01",
    title: "20 Baby Teeth",
    image: "/assets/fact-01-baby-teeth.jpg",
    bg: "bg-[#e5f8f0]",
    description:
      "Children usually develop 20 primary teeth, which help them chew, speak, and make space for permanent teeth.",
  },
  {
    number: "02",
    title: "Brush Twice Daily",
    image: "/assets/fact-02-brushing.jpg",
    bg: "bg-[#e5f6ff]",
    description:
      "Brushing in the morning and before bedtime helps remove plaque and maintain healthy teeth.",
  },
  {
    number: "03",
    title: "Baby Teeth Matter",
    image: "/assets/fact-03-baby-teeth-matter.jpg",
    bg: "bg-[#fff0f5]",
    description:
      "Baby teeth support chewing, speech development, and the healthy development of permanent teeth.",
  },
  {
    number: "04",
    title: "Healthy Habits Start Early",
    image: "/assets/fact-04-healthy-habits.jpg",
    bg: "bg-[#f0fbe7]",
    description:
      "Good oral hygiene habits developed in childhood can support lifelong dental health.",
  },
];

const PARENT_GUIDE = [
  {
    number: "01",
    title: "Daily Oral Care",
    description: "Make brushing a fun and healthy daily habit.",
  },
  {
    number: "02",
    title: "Regular Dental Checkups",
    description:
      "Help children maintain healthy smiles through regular dental visits.",
  },
  {
    number: "03",
    title: "Healthy Food Habits",
    description: "Encourage healthy food choices for strong teeth.",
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
      {/* 1. Welcome Page */}
      <HeroBanner />

      {/* 2. Doctor Section */}
      <DoctorSection />

      {/* 3. Clinic Gallery */}
      <ClinicGallery />

      {/* 4. Why Us Section */}
      <section
        id="why-us"
        className="w-full bg-[#F3FAF6] px-5 py-20"
      >
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[3px] text-[#65B88A]">
              Why Choose Us
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#29475A] md:text-4xl">
              Why Families Choose JP Dental Care
            </h2>

            <p className="mt-4 text-base leading-7 text-[#718394]">
              Creating healthy smiles through gentle care, modern technology,
              and a comfortable experience for every patient.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US_ITEMS.map((item) => (
              <article
                key={item.icon}
                className="group rounded-3xl border border-[#DCEFE3] bg-white p-8 text-center shadow-[0_5px_25px_rgba(40,90,65,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(40,90,65,0.12)]"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F6ED] text-[#16A34A] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#65B88A] group-hover:text-white">
                  {item.icon === "care" && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-9 w-9 transition-transform duration-300 group-hover:rotate-6"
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
                      className="h-9 w-9 transition-transform duration-300 group-hover:rotate-6"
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
                      className="h-9 w-9 transition-transform duration-300 group-hover:rotate-6"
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
                      className="h-9 w-9 transition-transform duration-300 group-hover:rotate-6"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M8 14s1.5 3 4 3 4-3 4-3" />
                      <path d="M9 9h.01M15 9h.01" />
                    </svg>
                  )}
                </div>

                <h3 className="mt-6 text-xl font-bold leading-7 text-[#29475A]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#718394]">
                  {item.description}
                </p>

                <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#A8DDBB] transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Advanced Dental Technology */}
      <section
        id="advanced-technology"
        className="w-full overflow-hidden bg-white px-5 py-20"
      >
        <div className="mx-auto max-w-[1380px]">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="inline-block text-sm font-bold uppercase tracking-[3px] text-[#16A34A]">
              Modern Dentistry
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#102A43] md:text-4xl">
              Advanced Dental Technology
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#4f647a]">
              Discover our modern dental environment and equipment,
              designed to support comfortable and quality dental care
              for every patient.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {TECHNOLOGY_ITEMS.map((item) => (
              <article
                key={item.number}
                className="group overflow-hidden rounded-3xl border border-[#DCEFE3] bg-[#F3FAF6] shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-[280px] overflow-hidden bg-[#e5f6f0] md:h-[350px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                  />

                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-lg font-extrabold text-[#16A34A] shadow-lg">
                    {item.number}
                  </div>
                </div>

                <div className="p-7 md:p-9">
                  <div className="mb-4 h-1 w-12 rounded-full bg-[#16A34A] transition-all duration-500 group-hover:w-24" />

                  <h3 className="text-2xl font-bold text-[#102A43]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#4f647a] md:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Fun Dental Facts */}
      <section
        id="dental-facts"
        className="relative w-full overflow-hidden bg-[#102A43] px-5 py-20"
      >
        <div className="mx-auto max-w-[1480px]">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-4">
              <span className="h-1 w-12 rounded-full bg-[#4ade80]" />

              <span className="text-sm font-bold uppercase tracking-[3px] text-[#4ade80]">
                Learn Something New
              </span>

              <span className="h-1 w-12 rounded-full bg-[#4ade80]" />
            </div>

            <h2 className="text-4xl font-extrabold text-white md:text-6xl">
              Fun Dental Facts
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-200 md:text-lg">
              Discover interesting facts about little teeth and learn why
              taking care of them matters.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DENTAL_FACTS.map((fact) => (
              <article
                key={fact.number}
                className="group overflow-hidden rounded-[28px] border border-white/20 bg-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                <div
                  className={`flex h-56 items-center justify-center overflow-hidden ${fact.bg} p-3`}
                >
                  <img
                    src={fact.image}
                    alt={fact.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="px-5 pb-7 pt-3 text-center">
                  <span className="mx-auto inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-[#16A34A] px-3 text-lg font-extrabold text-white shadow-md shadow-green-200">
                    {fact.number}
                  </span>

                  <h3 className="mt-4 min-h-[56px] text-xl font-extrabold leading-7 text-[#102A43]">
                    {fact.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#263b55]">
                    {fact.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex items-center justify-center gap-5">
            <span className="h-1 w-1/4 rounded-full bg-[#4ade80]" />
            <span className="text-4xl text-white">🦷</span>
            <span className="h-1 w-1/4 rounded-full bg-[#4ade80]" />
          </div>
        </div>
      </section>

      {/* 7. Parents' Guide */}
      <section className="parents-guide-section">
        <div className="parents-guide-inner">

          {/* Heading */}
          <div className="parents-guide-heading">
            <span className="parents-guide-eyebrow">Guidance for Parents</span>
            <h2 className="parents-guide-title">
              Simple steps for a lifetime of healthy smiles.
            </h2>
          </div>

          {/* Two-col layout: photo left, list right */}
          <div className="parents-guide-body">

            {/* Left — circular image */}
            <div className="parents-guide-photo-wrap">
              <div className="parents-guide-photo-circle">
                <img
                  src="/assets/fact-02-brushing.jpg"
                  alt="Child brushing teeth"
                  className="parents-guide-photo-img"
                />
              </div>
            </div>

            {/* Right — staggered numbered list */}
            <div className="parents-guide-list">
              {PARENT_GUIDE.map((item, i) => (
                <div
                  key={item.number}
                  className={`parents-guide-row ${i % 2 === 1 ? "parents-guide-row--indent" : ""}`}
                  style={{ animationDelay: `${i * 0.18}s` }}
                >
                  <div className="parents-guide-bubble">{item.number}</div>
                  <div className="parents-guide-text">
                    <span className="parents-guide-label">{item.title}</span>
                    <p className="parents-guide-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 8. Patient Reviews */}
      <div id="review" className="scroll-mt-24">
        <PatientReviews />
      </div>

      {/* 9. FAQ Section */}
      <FAQSection />

      {/* 10. Contact Section & Footer */}
      <ContactSection />

      {/* Book Now Popup */}
      <BookNowPopup />
    </main>
  );
}
