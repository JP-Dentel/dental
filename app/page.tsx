
import HeroBanner from "./components/HeroBanner";
import PatientReviews from "./components/PatientReviews";
import ContactSection from "./components/ContactSection";
const WHY_US_ITEMS = [
  {
    number: "01",
    title: "Gentle Dental Care",
    description:
      "Comfortable and friendly dental treatments designed to make every visit relaxing.",
  },
  {
    number: "02",
    title: "Experienced Specialists",
    description:
      "Dedicated family and pediatric dental care with a focus on healthy smiles.",
  },
  {
    number: "03",
    title: "Modern Technology",
    description:
      "Modern dental equipment and advanced techniques for accurate treatment.",
  },
  {
    number: "04",
    title: "Patient-First Approach",
    description:
      "Personal attention, clear guidance, and care planned around every patient.",
  },
];

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col">

      {/* Hero Banner */}
      <HeroBanner />

      {/* Why Us Section - Home Page Only */}
      <section
        id="why-us"
        className="w-full bg-[#f1f9fa] px-5 py-16"
      >
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[3px] text-[#0c8696]">
              Why Choose Us
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#11243e] md:text-4xl">
              Why Families Choose JP Dental Care
            </h2>

            <p className="mt-4 text-base leading-7 text-[#4f647a]">
              We are committed to providing gentle, modern, and
              personalized dental care for every generation.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US_ITEMS.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-[#0c8696]/15 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-3xl font-bold text-[#0c8696]/30">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-[#11243e]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#4f647a]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Existing Website Sections */}
      <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-8 px-5 py-10">

        {/* About, Services and Doctors */}
        <div className="grid gap-6 md:grid-cols-3">

          <section
            id="about"
            className="rounded-2xl border border-[#0c8696]/12 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#11243e]">
              About Our Clinic
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Dedicated family and pediatric specialists delivering
              painless, modern dentistry.
            </p>
          </section>

          <section
            id="services"
            className="rounded-2xl border border-[#0c8696]/12 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#11243e]">
              Our Services
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Preventive care, pediatric treatments, orthodontics,
              root canal therapy, and dental implants.
            </p>
          </section>

          <section
            id="doctors"
            className="rounded-2xl border border-[#0c8696]/12 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#11243e]">
              Meet Our Doctors
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Experienced dentists focused on patient comfort
              and long-term oral health.
            </p>
          </section>

        </div>

        {/* Gallery, Contact and Appointment */}
        <div className="grid gap-6 md:grid-cols-3">

          <section
            id="gallery"
            className="scroll-mt-24 rounded-2xl border border-[#0c8696]/12 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#11243e]">
              Clinic Gallery
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Explore our kid-friendly consultation rooms
              and sterile treatment suites.
            </p>
          </section>

          <section
            id="contact"
            className="rounded-2xl border border-[#0c8696]/12 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#11243e]">
              Contact Us
            </h2>

            <p className="mt-2 text-sm text-[#4f647a]">
              Contact our dental team for consultations
              and dental care.
            </p>
          </section>

          <section
            id="appointment"
            className="rounded-2xl border border-[#0c8696]/12 bg-[#e8f7fa] p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#006c7d]">
              Book Appointment
            </h2>

            <p className="mt-2 text-sm text-[#2c5364]">
              Schedule your family's dental visit today
              with flexible morning and evening slots.
            </p>
          </section>

        </div>
      </div>

      {/* Patient Reviews Section */}
      <div className="scroll-mt-24">
        <PatientReviews />
      </div>

      {/* Professional Contact Section */}
      <ContactSection />

    </main>
  );
}
