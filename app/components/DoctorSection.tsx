
import Image from "next/image";
import { CLINIC_INFO } from "../data/clinic";
import Reveal from "./Reveal";

export default function DoctorSection() {
  return (
    <section
      id="doctors"
      aria-labelledby="doctor-section-title"
      className="relative isolate w-full scroll-mt-[120px] overflow-hidden bg-white"
    >
      {/* Desktop Clinic Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <Image
          src="/assets/clinic-background.webp"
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

      {/* Desktop Doctor Portrait */}
      <div className="pointer-events-none absolute bottom-0 right-[5%] z-0 hidden h-[94%] w-[40%] lg:block">
        <Image
          src="/assets/doctor-transparent.webp"
          alt={CLINIC_INFO.doctor.name}
          fill
          sizes="40vw"
          className="object-contain object-bottom"
        />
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
        <div className="jp-doctor-heading relative mb-4 w-full text-center lg:mb-0 lg:w-[56%] lg:text-left">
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

            👨‍⚕️ Dedicated to Creating{" "}

            <span className="lg:relative lg:inline-block">
              Healthy Smiles

              {/* Desktop Only Premium Underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                fill="none"
                className="absolute -bottom-3 left-0 hidden h-[15px] w-full lg:block"
              >
                <path
                  d="M4 5C85 19 215 19 296 4"
                  stroke="#E8622C"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Original Mobile Heading Description */}
          <p
            className="jp-sec-subtitle mx-auto mt-3 max-w-[650px] lg:hidden"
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
        </div>

        {/* Mobile and Tablet Doctor Image */}
        <div className="relative mx-auto mb-5 h-[290px] w-full max-w-[600px] overflow-hidden rounded-[20px] bg-white sm:h-[360px] lg:hidden">
          {/* Clinic Background */}
          <Image
            src="/assets/clinic-background.webp"
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 600px"
            className="object-cover object-right"
          />

          {/* Smooth Background Blend */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-white/10"
          />

          {/* Centered Doctor Portrait */}
          <div className="absolute inset-x-0 bottom-0 h-[97%]">
            <Image
              src="/assets/doctor-transparent.webp"
              alt={CLINIC_INFO.doctor.name}
              fill
              sizes="(max-width: 640px) 90vw, 500px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* Doctor Information */}
        <div className="jp-doctor-information flex items-center justify-center pb-7 pt-1 sm:pb-8 lg:justify-start lg:pb-0 lg:pt-0">
          <div className="w-full max-w-[780px] lg:w-[54%]">
            <Reveal variant="up" delayMs={80}>
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

                {/* Meet Your Dentist */}
                <div className="mb-3 flex items-center justify-center lg:mb-5 lg:justify-start">
                  <span
                    className="
                      text-[11px]
                      font-extrabold
                      uppercase
                      leading-normal
                      tracking-[0.18em]
                      text-black
                      sm:text-[13px]
                      lg:text-[14px]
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
                  className="mt-3 font-bold text-[#111111] lg:mt-5"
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
                    mt-4 w-full
                    max-w-[740px]
                    text-[15px]
                    font-normal
                    text-[#374151]
                    sm:text-[16px]
                    lg:mt-7
                    lg:text-[clamp(16px,1.2vw,19px)]
                  "
                  style={{
                    textAlign: "justify",
                    textAlignLast: "left",
                    lineHeight: 1.85,
                    wordSpacing: "normal",
                    wordBreak: "normal",
                    hyphens: "none",
                    overflowWrap: "break-word",
                  }}
                >
                  Dedicated to calm, pain-free dentistry for
                  infants, children, parents, and seniors &mdash;
                  combining gentle communication with modern
                  clinical equipment and hospital-grade
                  sterilization.
                </p>

                {/* Desktop Only Elegant Divider */}
                <div
                  aria-hidden="true"
                  className="hidden h-px w-full max-w-[740px] lg:mt-10 lg:block"
                  style={{
                    background:
                      "linear-gradient(90deg, #EACFBE 0%, #F1E1D6 65%, transparent 100%)",
                  }}
                />

                {/* Dental Specialties */}
                <div
                  className="
                    mt-6
                    flex w-full flex-wrap
                    items-center justify-center
                    gap-x-5 gap-y-4
                    sm:gap-x-8
                    lg:mt-9
                    lg:justify-start
                    lg:gap-x-10
                    xl:gap-x-14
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
                        text-[13px]
                        font-bold
                        sm:text-[15px]
                        lg:text-[17px]
                        lg:text-[#222222]
                        xl:text-[18px]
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
                        text-[13px]
                        font-bold
                        sm:text-[15px]
                        lg:text-[17px]
                        lg:text-[#222222]
                        xl:text-[18px]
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
            padding-top: clamp(60px, 5.5vw, 105px);
            padding-bottom: clamp(60px, 5.5vw, 105px);
          }

          /* Main Heading */

          #doctors #doctor-section-title {
            font-size: clamp(30px, 2.4vw, 44px) !important;
            font-weight: 800 !important;
            line-height: 1.3 !important;
            letter-spacing: -0.025em !important;
          }

          /* Space Between Heading and Doctor Details */

          #doctors .jp-doctor-information {
            margin-top: clamp(48px, 4vw, 78px);
          }

          /* Doctor Name */

          #doctors .jp-doctor-name {
            font-size: clamp(40px, 3.2vw, 56px) !important;
            line-height: 1.15 !important;
            letter-spacing: -0.025em !important;
          }

          /* Biography */

          #doctors .jp-doctor-biography {
            line-height: 1.9 !important;
            text-align: left !important;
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
            padding-top: 55px;
            padding-bottom: 55px;
          }

          #doctors .jp-doctor-information {
            margin-top: 46px;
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
