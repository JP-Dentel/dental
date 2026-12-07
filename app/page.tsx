
import HeroBanner from "./components/HeroBanner";

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col">

      {/* Hero Banner */}
      <HeroBanner />

      {/* Website Sections */}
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
            className="rounded-2xl border border-[#0c8696]/12 bg-white p-6 shadow-sm"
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
    </main>
  );
}
