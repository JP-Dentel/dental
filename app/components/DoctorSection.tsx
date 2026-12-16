import Image from "next/image";
import { CLINIC_INFO } from "../data/clinic";
import BookAppointmentButton from "./BookAppointmentButton";
import Reveal from "./Reveal";

export default function DoctorSection() {
  return (
    <section
      id="doctors"
      className="relative w-full scroll-mt-24 overflow-hidden bg-white px-5 pt-10 pb-0 sm:px-8"
    >
      {/* Soft Sandal Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 78% 85%, #F9EBDD 0%, #FFF5EB 32%, #FFFFFF 72%)",
        }}
      />

      <div className="relative mx-auto max-w-[1180px]">

        {/* Section Heading */}
        <Reveal className="mb-6 text-center">
          <h2 className="jp-sec-title text-center">
            <span aria-hidden="true" className="mr-2">
              👨‍⚕️
            </span>
            Dedicated to Creating Healthy Smiles
          </h2>

          <p className="jp-sec-subtitle mx-auto max-w-2xl text-center">
            Compassionate dental care with a focus on comfort, trust,
            and healthy smiles for every family.
          </p>
        </Reveal>

        {/* Doctor Profile */}
        <Reveal variant="up" delayMs={80}>
          <div className="grid items-center gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-6 lg:gap-10">

            {/* LEFT SIDE — DOCTOR DETAILS */}
            <div className="relative z-10 flex flex-col items-center py-5 text-center md:items-start md:py-10 md:text-left">

              {/* Meet Your Dentist */}
              <div className="mb-4 flex items-center gap-4">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.28em] text-[#087B80] sm:text-[14px]">
                  Meet Your Dentist
                </span>

                <span
                  aria-hidden="true"
                  className="h-[2px] w-12 rounded-full bg-[#087B80]"
                />
              </div>

              {/* Doctor Name */}
              <div className="relative inline-block">
                <h3
                  className="relative z-10 text-[38px] font-extrabold leading-[1.15] tracking-tight text-[#111111] sm:text-[46px] lg:text-[56px]"
                >
                  {CLINIC_INFO.doctor.name}
                </h3>

                {/* Hand-drawn Orange Underline */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute -bottom-3 right-0 h-[20px] w-[58%]"
                >
                  <path
                    d="M4 16 C40 5 75 3 105 6 L88 14 C135 6 194 4 254 15"
                    stroke="#E8622C"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Doctor Qualification */}
              <p className="mt-6 text-[17px] font-extrabold leading-relaxed text-[#086B70] sm:text-[20px] lg:text-[22px]">
                {CLINIC_INFO.doctor.qualification}
              </p>

              {/* Doctor Description */}
              <p className="mt-4 max-w-[580px] text-[15px] leading-[1.8] text-[#374151] sm:text-[16px]">
                {CLINIC_INFO.doctor.bio}
              </p>

              {/* Dental Specialties */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 md:justify-start">

                {/* Family Dentistry */}
                <div className="flex items-center gap-2.5">
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-7 w-7 shrink-0 text-[#087B80]"
                    aria-hidden="true"
                  >
                    <path d="M16 5C12 2 6 3 5 8C4 12 7 16 8 21C9 26 10 29 12 29C15 29 13 19 16 19C19 19 17 29 20 29C22 29 23 26 24 21C25 16 28 12 27 8C26 3 20 2 16 5Z" />

                    <path d="M12 4C15 5 17 7 20 7" />
                  </svg>

                  <span className="text-[15px] font-bold text-[#075E63] sm:text-[16px]">
                    Family Dentistry
                  </span>
                </div>

                {/* Pediatric Dental Care */}
                <div className="flex items-center gap-2.5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-7 w-7 shrink-0 text-[#087B80]"
                    aria-hidden="true"
                  >
                    <path d="M20.84 4.61A5.5 5.5 0 0 0 13.06 4.61L12 5.67L10.94 4.61A5.5 5.5 0 0 0 3.16 12.39L12 21.23L20.84 12.39A5.5 5.5 0 0 0 20.84 4.61Z" />
                  </svg>

                  <span className="text-[15px] font-bold text-[#075E63] sm:text-[16px]">
                    Pediatric Dental Care
                  </span>
                </div>
              </div>

              {/* Appointment Button */}
              <div className="mt-7">
                <BookAppointmentButton
                  className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#E8622C] to-[#D94F1C] px-8 py-3.5 text-[15px] font-bold text-white shadow-[0_8px_22px_rgba(232,98,44,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(232,98,44,0.32)]"
                >
                  <span>Book with Doctor</span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12H19" />
                    <path d="M12 5L19 12L12 19" />
                  </svg>
                </BookAppointmentButton>
              </div>
            </div>

            {/* RIGHT SIDE — DOCTOR IMAGE */}
            <div className="group relative mx-auto aspect-[1.08/1] w-full max-w-[550px] self-end">

              {/* Organic Sandal Background */}
              <div
                aria-hidden="true"
                className="absolute bottom-[3%] left-[2%] h-[88%] w-[94%]"
                style={{
                  background:
                    "linear-gradient(145deg, #FCE2CA 0%, #F9EBDD 65%, #FFF4E8 100%)",
                  borderRadius:
                    "64% 36% 48% 52% / 48% 55% 45% 52%",
                  transform: "rotate(-10deg)",
                }}
              />

              {/* Decorative Orange Curve */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-[5%] h-[96%] w-[94%]"
                style={{
                  borderRadius: "50% 50% 0 0 / 72% 72% 0 0",
                  borderTop: "1.5px solid #EFA26E",
                  borderRight: "1.5px solid #EFA26E",
                  transform: "rotate(-3deg)",
                }}
              />

              {/* Arch-Shaped Doctor Photograph */}
              <div
                className="absolute bottom-0 left-[6%] h-[93%] w-[92%] overflow-hidden bg-[#F9EBDD]"
                style={{
                  borderRadius: "50% 50% 0 0 / 65% 65% 0 0",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 0%, black 84%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, black 0%, black 84%, transparent 100%)",
                }}
              >
                <Image
                  src="/assets/doctor-portrait.jpg"
                  alt="Dr. Parthipan at JP Dental Care"
                  fill
                  sizes="(max-width: 768px) 95vw, 550px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                {/* Soft Sandal Blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(249,235,221,0.45) 0%, transparent 25%)",
                  }}
                />
              </div>

              {/* Decorative White Smile */}
              <svg
                viewBox="0 0 560 170"
                fill="none"
                className="pointer-events-none absolute bottom-[2%] left-[2%] z-20 w-full"
                aria-hidden="true"
              >
                <path
                  d="M65 55 C30 55 56 104 155 123 C285 149 434 97 510 30 C431 85 282 131 157 113 C87 103 46 73 65 55Z"
                  fill="white"
                />

                {/* Large Sparkle */}
                <path
                  d="M520 10 Q520 32 498 32 Q520 32 520 54 Q520 32 542 32 Q520 32 520 10Z"
                  fill="white"
                />

                {/* Small Sparkle */}
                <path
                  d="M545 0 Q545 13 532 13 Q545 13 545 26 Q545 13 558 13 Q545 13 545 0Z"
                  fill="white"
                />
              </svg>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}