import Image from "next/image";
import { CLINIC_INFO } from "../data/clinic";
import BookAppointmentButton from "./BookAppointmentButton";
import Reveal from "./Reveal";

export default function DoctorSection() {
  return (
    <section
      id="doctors"
      className="w-full scroll-mt-24 overflow-hidden bg-white px-5 py-8"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Doctor Heading */}
        <Reveal className="mb-6 text-center">
          <h2 className="jp-sec-title">
            <span aria-hidden="true" className="mr-2">
              👨‍⚕️
            </span>
            Dedicated to Creating Healthy Smiles
          </h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Compassionate dental care with a focus on comfort, trust, and
            healthy smiles for every family.
          </p>
        </Reveal>

        {/* Compact Doctor Profile Card: Soft Green Inside, Clean White Section Outside */}
        <Reveal variant="scale" delayMs={80}>
          <div className="group grid overflow-hidden rounded-[24px] border border-[#648430]/20 bg-gradient-to-br from-[#ffffff] via-[#f7fbed] to-[#eef5e4] shadow-[0_14px_38px_rgba(28,41,71,0.08)] md:min-h-[345px] md:grid-cols-[0.82fr_1.18fr]">
            {/* Real Clinic Doctor Portrait */}
            <div className="relative min-h-[260px] overflow-hidden bg-[#fcefe0] md:min-h-[345px]">
              <Image
                src="/assets/doctor-portrait.jpg"
                alt="Dr. Parthipan at JP Dental Care"
                fill
                quality={95}
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Doctor Details */}
            <div className="relative flex flex-col justify-center overflow-hidden p-7 md:p-8 lg:p-9">
              <div className="relative">
                <h3 className="text-[28px] font-bold leading-tight text-[#111111] md:text-[32px]">
                  {CLINIC_INFO.doctor.name}
                </h3>

                <p className="mt-1 text-base font-bold text-[#648430]">
                  {CLINIC_INFO.doctor.qualification}
                </p>

                <p className="mt-3.5 text-[15px] leading-6 text-[#4b5563]">
                  {CLINIC_INFO.doctor.bio}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#648430]/25 bg-white/90 px-4 py-1.5 text-xs font-bold text-[#111111]">
                    Family Dentistry
                  </span>
                  <span className="rounded-full border border-[#648430]/25 bg-white/90 px-4 py-1.5 text-xs font-bold text-[#111111]">
                    Pediatric Dental Care
                  </span>
                  <BookAppointmentButton
                    className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#e8622c] px-5 py-2 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#d94f1c]"
                  >
                    <span>Book with Doctor</span>
                    <span aria-hidden="true">→</span>
                  </BookAppointmentButton>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
