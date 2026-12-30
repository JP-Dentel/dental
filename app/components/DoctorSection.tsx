
import Image from "next/image";
import { CLINIC_INFO } from "../data/clinic";
import Reveal from "./Reveal";

export default function DoctorSection() {
  return (
    <section
      id="doctors"
      aria-labelledby="doctor-section-title"
      className="relative isolate w-full scroll-mt-30 overflow-hidden bg-white"
    >
      {/* Desktop Clinic Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <Image
          src="/assets/doctor-clinic-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Smooth White Background Blend */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 38%, rgba(255,255,255,0.85) 45%, rgba(255,255,255,0) 65%)",
          }}
        />
      </div>

      {/* Subtle Kids Toy Accents on Left White Space */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[12%] lg:block" aria-hidden="true">
        {/* Top-left Pastel Stacking Blocks */}
        <svg viewBox="0 0 56 56" fill="none" className="absolute left-[14%] top-8 h-11 w-11 opacity-45">
          <rect x="6" y="28" width="20" height="20" rx="5" fill="#84cc16" fillOpacity="0.22" stroke="#648430" strokeWidth="1.8" />
          <rect x="28" y="28" width="20" height="20" rx="5" fill="#fb923c" fillOpacity="0.22" stroke="#ee6c13" strokeWidth="1.8" />
          <rect x="17" y="8" width="20" height="20" rx="5" transform="rotate(-6 17 8)" fill="#a855f7" fillOpacity="0.18" stroke="#7030a0" strokeWidth="1.8" />
        </svg>

        {/* Mid-left Pastel Pinwheel */}
        <svg viewBox="0 0 52 52" fill="none" className="absolute left-[18%] top-[44%] h-10 w-10 opacity-45">
          <path d="M26 24V46" stroke="#648430" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M26 24C18 24 14 16 20 11C24 15 26 19 26 24Z" fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="1.5" />
          <path d="M26 24C26 16 34 12 39 18C35 22 31 24 26 24Z" fill="#fb923c" fillOpacity="0.25" stroke="#ee6c13" strokeWidth="1.5" />
          <path d="M26 24C34 24 38 32 32 37C28 33 26 29 26 24Z" fill="#84cc16" fillOpacity="0.25" stroke="#648430" strokeWidth="1.5" />
          <path d="M26 24C26 32 18 36 13 30C17 26 21 24 26 24Z" fill="#a855f7" fillOpacity="0.22" stroke="#7030a0" strokeWidth="1.5" />
          <circle cx="26" cy="24" r="2.4" fill="#ee6c13" />
        </svg>

        {/* Bottom-left Toy Ball & Star */}
        <svg viewBox="0 0 48 48" fill="none" className="absolute bottom-8 left-[22%] h-10 w-10 opacity-45">
          <circle cx="24" cy="24" r="16" fill="#a855f7" fillOpacity="0.16" stroke="#7030a0" strokeWidth="1.7" />
          <path d="M12 15C19 21 19 27 12 33" stroke="#ee6c13" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M36 15C29 21 29 27 36 33" stroke="#648430" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </div>

      {/* Desktop Doctor Portrait */}
      <div className="pointer-events-none absolute bottom-0 right-[3%] top-26.5 z-0 hidden w-[39%] lg:block">
        <Reveal variant="right" delayMs={120} className="relative h-full w-full">
          <Image
            src="/assets/doctor-portrait-cutout.webp"
            alt={CLINIC_INFO.doctor.name}
            fill
            sizes="40vw"
            className="object-contain object-bottom -translate-y-7.5"
          />
        </Reveal>
      </div>

      {/* Main Container */}
      <div
        className="
          jp-doctor-main
          relative z-10 mx-auto
          flex w-full flex-col justify-center
          px-5 pt-7
          sm:px-8 sm:pt-8
          lg:px-[8%]
        "
      >
        {/* Section Heading */}
        <Reveal variant="up" className="jp-doctor-heading relative z-10 mx-auto mb-4 w-full text-center lg:mb-0">
          <h2
            id="doctor-section-title"
            className="jp-sec-title"
            style={{
              fontSize: "clamp(24px, 3.2vw, 38px)",
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#000000",
              textAlign: "inherit",
              fontStyle: "normal",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            {/* Original Mobile Emoji */}
            <span
              aria-hidden="true"
              className="mr-2 inline-block align-middle lg:hidden"
            />

            👨‍⚕️ Dedicated to Creating Healthy Smiles
          </h2>

          {/* Original Mobile Heading Description */}
          <p
            className="jp-sec-subtitle mx-auto mt-3 max-w-162.5 lg:hidden"
            style={{
              fontSize: "clamp(14px, 1.2vw, 18px)",
              lineHeight: 1.7,
              color: "#374151",
              fontWeight: 400,
              textAlign: "inherit",
              marginBottom: 0,
            }}
          >
            Compassionate dental care with a focus on comfort,
            trust, and healthy smiles for every family.
          </p>
        </Reveal>

        {/* Mobile and Tablet Doctor Image */}
        <div className="relative mx-auto mb-4 h-85 w-full max-w-150 overflow-hidden rounded-[20px] bg-white sm:mb-5 sm:h-90 lg:hidden">
          {/* Clinic Background */}
          <Image
            src="/assets/doctor-clinic-bg.webp"
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 600px"
            className="object-cover object-right"
          />

          {/* Smooth Background Blend */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/50 via-transparent to-white/10"
          />

          {/* Centered Doctor Portrait */}
          <div className="absolute inset-x-0 bottom-0 h-full">
            <Image
              src="/assets/doctor-portrait-cutout.webp"
              alt={CLINIC_INFO.doctor.name}
              fill
              sizes="(max-width: 640px) 90vw, 500px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* Doctor Information */}
        <div className="jp-doctor-information flex items-center justify-center pb-7 pt-4 sm:pb-8 lg:justify-start lg:pb-0 lg:pt-8">
          <div className="jp-doctor-info-card w-full max-w-140 lg:w-[46%]">
            <Reveal variant="left" delayMs={80}>
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

                {/* Meet Your Dentist */}
                <div className="mb-1.5 flex items-center justify-center lg:mb-2 lg:justify-start">
                  <span
                    className="
                      text-[11px]
                      font-extrabold
                      uppercase
                      leading-normal
                      tracking-[0.18em]
                      text-black
                      sm:text-[13px]
                      lg:text-sm
                      lg:tracking-[0.24em]
                    "
                  >
                    Meet Your Dentist
                  </span>
                </div>

                {/* Doctor Name */}
                <h3
                  className="jp-sec-title jp-doctor-name"
                  style={{
                    fontSize: "clamp(28px, 3vw, 46px)",
                    fontWeight: 800,
                    lineHeight: 1.2,
                    letterSpacing: "-0.025em",
                    color: "#E47C45",
                    fontStyle: "normal",
                    textAlign: "inherit",
                    margin: 0,
                  }}
                >
                  {CLINIC_INFO.doctor.name}
                </h3>

                {/* Doctor Qualification */}
                <p
                  className="mt-1.5 font-bold text-[#111111] lg:mt-2"
                  style={{
                    fontSize: "clamp(15px, 1.4vw, 21px)",
                    lineHeight: 1.5,
                  }}
                >
                  {CLINIC_INFO.doctor.qualification}
                </p>

                {/* Doctor Biography */}
                <p
                  lang="en"
                  className="
                    jp-doctor-biography
                    mt-3 w-full
                    max-w-130
                    text-base
                    font-normal
                    text-[#374151]
                    sm:text-[17px]
                    lg:mt-4
                    lg:text-[clamp(17.5px,1.3vw,20.5px)]
                  "
                  style={{
                    textAlign: "justify",
                    textAlignLast: "left",
                    textJustify: "inter-word",
                    lineHeight: 1.72,
                    wordSpacing: "normal",
                    wordBreak: "normal",
                    hyphens: "none",
                    overflowWrap: "break-word",
                  }}
                >
                  Dedicated to calm, pain-free dentistry for
                  infants, children, parents, and seniors in{" "}
                  {CLINIC_INFO.city}, {CLINIC_INFO.district} &mdash;
                  combining gentle communication with modern
                  clinical equipment and hospital-grade
                  sterilization.
                </p>

                {/* Desktop Only Elegant Divider */}
                <div
                  aria-hidden="true"
                  className="hidden h-px w-full max-w-125 lg:mt-5 lg:block"
                  style={{
                    background:
                      "linear-gradient(90deg, #EACFBE 0%, #F1E1D6 65%, transparent 100%)",
                  }}
                />

                {/* Dental Specialties */}
                <div
                  className="
                    mt-5
                    flex w-full flex-wrap
                    items-center justify-center
                    gap-x-5 gap-y-4
                    sm:gap-x-8
                    lg:mt-5
                    lg:justify-start
                    lg:gap-x-8
                    xl:gap-x-10
                  "
                >
                  {/* Pediatric Dental Care - First Position */}
                  <div className="group flex items-center justify-center gap-2 text-[#D94F1C] lg:gap-4">
                    <div className="jp-doctor-specialty-icon contents lg:flex">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 shrink-0 lg:h-8 lg:w-8"
                        aria-hidden="true"
                      >
                        <path
                          d="M20.84 4.61
                          A5.5 5.5 0 0 0 13.06 4.61
                          L12 5.67
                          L10.94 4.61
                          A5.5 5.5 0 0 0 3.16 12.39
                          L12 21.23
                          L20.84 12.39
                          A5.5 5.5 0 0 0 20.84 4.61Z"
                        />
                      </svg>
                    </div>

                    <span
                      className="
                        text-[15px]
                        font-bold
                        sm:text-[17px]
                        lg:text-[19px]
                        lg:text-[#222222]
                        xl:text-xl
                      "
                    >
                      Pediatric Dental Care
                    </span>
                  </div>

                  {/* Family Dentistry - Second Position */}
                  <div className="group flex items-center justify-center gap-2 text-[#D94F1C] lg:gap-4">
                    <div className="jp-doctor-specialty-icon contents lg:flex">
                      <svg
                        viewBox="0 0 32 32"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 shrink-0 lg:h-8 lg:w-8"
                        aria-hidden="true"
                      >
                        <path
                          d="M16 5
                          C12 2 6 3 5 8
                          C4 12 7 16 8 21
                          C9 26 10 29 12 29
                          C15 29 13 19 16 19
                          C19 19 17 29 20 29
                          C22 29 23 26 24 21
                          C25 16 28 12 27 8
                          C26 3 20 2 16 5Z"
                        />

                        <path d="M12 4C15 5 17 7 20 7" />
                      </svg>
                    </div>

                    <span
                      className="
                        text-[15px]
                        font-bold
                        sm:text-[17px]
                        lg:text-[19px]
                        lg:text-[#222222]
                        xl:text-xl
                      "
                    >
                      Family Dentistry
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* DESKTOP ONLY PREMIUM STYLING */}
      <style>{`

        @media (min-width: 1024px) {

          /* Main Section Layout */

          #doctors .jp-doctor-main {
            padding-top: 28px;
            padding-bottom: clamp(56px, 5vw, 88px);
          }

          /* Main Heading */

          #doctors #doctor-section-title {
            font-size: clamp(30px, 2.5vw, 42px) !important;
            font-weight: 600 !important;
            line-height: 1.2 !important;
            letter-spacing: -0.015em !important;
          }

          /* Space Between Heading and Doctor Details */

          #doctors .jp-doctor-information {
            margin-top: clamp(28px, 2.8vw, 48px);
          }

          #doctors .jp-doctor-info-card {
            width: 100%;
            max-width: 560px !important;
          }

          /* Doctor Name */

          #doctors .jp-doctor-name {
            font-size: clamp(40px, 3.2vw, 56px) !important;
            line-height: 1.15 !important;
            letter-spacing: -0.025em !important;
          }

          /* Biography */

          #doctors .jp-doctor-biography {
            line-height: 1.8 !important;
            text-align: justify !important;
            text-align-last: left !important;
            color: #465261;
          }

          /* Premium Specialty Icons */

          #doctors .jp-doctor-specialty-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 60px;
            height: 60px;
            flex-shrink: 0;
            border-radius: 50%;
            background: #FFF5EE;
            border: 1px solid #F7DFD0;
            color: #E8622C;
            transition:
              transform 0.35s ease,
              background-color 0.35s ease,
              color 0.35s ease,
              box-shadow 0.35s ease;
          }

          /* Smooth Desktop Hover Animation */

          #doctors .group:hover
          .jp-doctor-specialty-icon {
            background: #E8622C;
            border-color: #E8622C;
            color: #FFFFFF;
            transform: translateY(-4px);
            box-shadow: 0 8px 22px rgba(232, 98, 44, 0.18);
          }

        }

        /* Laptop Optimization */

        @media (min-width: 1024px) and (max-width: 1366px) {

          #doctors .jp-doctor-main {
            padding-top: 38px;
            padding-bottom: 52px;
          }

          #doctors .jp-doctor-information {
            margin-top: 40px;
          }

          #doctors .jp-doctor-specialty-icon {
            width: 50px;
            height: 50px;
          }

        }

        /* Accessibility */

        @media (min-width: 1024px) and (prefers-reduced-motion: reduce) {

          #doctors .jp-doctor-specialty-icon {
            transition: none;
          }

          #doctors .group:hover
          .jp-doctor-specialty-icon {
            transform: none;
          }

        }

      `}</style>
    </section>
  );
}
