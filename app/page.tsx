
import HeroBanner from "./components/HeroBanner";
import PatientReviews from "./components/PatientReviews";
import ContactSection from "./components/ContactSection";
import ClinicGallery from "./components/ClinicGallery";
import FAQSection from "./components/FAQSection";

const WHY_US_ITEMS = [
  {
    number: "01",
    title: "Gentle, Comfort-Focused Care",
    description:
      "Comfortable dental care for every patient, with special attention to a relaxed and positive experience.",
  },
  {
    number: "02",
    title: "Child-Friendly Clinic Environment",
    description:
      "A welcoming and friendly space designed to make children and families feel comfortable.",
  },
  {
    number: "03",
    title: "Modern Dental Technology",
    description:
      "Modern dental equipment and techniques to support quality and accurate dental treatment.",
  },
  {
    number: "04",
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
    title: "Start Early",
    description:
      "Begin cleaning your baby's mouth early and brush when the first tooth appears.",
  },
  {
    number: "02",
    title: "Supervise Brushing",
    description:
      "Help your child brush twice a day using an age-appropriate amount of fluoride toothpaste.",
  },
  {
    number: "03",
    title: "Choose Healthy Foods",
    description:
      "Offer balanced meals, fruits and vegetables, and limit frequent sugary snacks and drinks.",
  },
  {
    number: "04",
    title: "Regular Dental Visits",
    description:
      "Arrange regular dental check-ups to monitor your child's oral health and development.",
  },
];

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <HeroBanner />

      {/* Why Us Section */}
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
                key={item.number}
                className="group rounded-3xl border border-[#DCEFE3] bg-white p-8 text-center shadow-[0_5px_25px_rgba(40,90,65,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(40,90,65,0.12)]"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F6ED] text-2xl font-bold text-[#65B88A] transition-colors duration-300 group-hover:bg-[#65B88A] group-hover:text-white">
                  {item.number}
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

      {/* Existing Website Sections */}
      <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-8 px-5 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <section
            id="about"
            className="rounded-2xl border border-[#16A34A]/15 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#102A43]">
              About Our Clinic
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Dedicated family and pediatric specialists delivering painless,
              modern dentistry.
            </p>
          </section>

          <section
            id="services"
            className="rounded-2xl border border-[#16A34A]/15 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#102A43]">
              Our Services
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Preventive care, pediatric treatments, orthodontics, root canal
              therapy, and dental implants.
            </p>
          </section>

          <section
            id="doctors"
            className="rounded-2xl border border-[#16A34A]/15 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#102A43]">
              Meet Our Doctors
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Experienced dentists focused on patient comfort and long-term
              oral health.
            </p>
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section
            id="contact"
            className="rounded-2xl border border-[#16A34A]/15 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#102A43]">
              Contact Us
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Contact our dental team for consultations and dental care.
            </p>
          </section>

          <section
            id="appointment"
            className="rounded-2xl border border-[#16A34A]/15 bg-[#f0f8f2] p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#102A43]">
              Book Appointment
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Schedule your family's dental visit today with flexible morning
              and evening slots.
            </p>
          </section>
        </div>
      </div>

      {/* Clinic Gallery */}
      <ClinicGallery />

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
      <section className="w-full bg-[#f5f8fa] px-5 py-20">
        <div className="mx-auto max-w-[1380px]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[3px] text-[#16A34A]">
              Guidance for Parents
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#102A43] md:text-4xl">
              A Parent's Guide to Children's Oral Health
            </h2>

            <p className="mt-4 leading-7 text-[#4f647a]">
              Simple everyday steps that help parents build healthy dental
              habits for their children.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PARENT_GUIDE.map((item) => (
              <article
                key={item.number}
                className="flex gap-5 rounded-2xl border border-[#102A43]/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/10 text-lg font-bold text-[#16A34A]">
                  {item.number}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#102A43]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#4f647a]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-[#102A43] px-6 py-8 text-center md:px-12">
            <h3 className="text-2xl font-bold text-white">
              Healthy Habits. Happy Smiles.
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Every child's smile deserves attention and care. Support your
              child's oral health with positive daily habits and regular
              dental guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Patient Reviews */}
      <div id="review" className="scroll-mt-24">
        <PatientReviews />
      </div>

      {/* 8. Animated FAQ Section */}
      <FAQSection />

      {/* Contact Section */}
      <ContactSection />
    </main>
  );
}
