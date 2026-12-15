
import Image from "next/image";
import { CLINIC_INFO } from "../data/clinic";
import Reveal from "./Reveal";

export default function DoctorSection() {
  return (
    <section
      id="doctors"
      className="w-full scroll-mt-24 overflow-hidden bg-gradient-to-br from-white via-[#f5faff] to-[#eaf4ff] px-5 py-8"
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

        {/* Doctor Profile Card */}
        <Reveal variant="scale" delayMs={80}>
          <div className="group grid overflow-hidden rounded-[24px] border border-[#b8d9f5]/70 bg-gradient-to-br from-white via-[#f7fbff] to-[#eaf4ff] shadow-[0_14px_38px_rgba(75,145,205,0.13)] md:min-h-[345px] md:grid-cols-[1.18fr_0.82fr]">

            {/* Doctor Details */}
            <div className="relative z-10 flex flex-col justify-center p-7 md:p-8 lg:p-9">
              <div className="relative">
                <h3 className="text-[28px] font-bold leading-tight text-[#1e3556] md:text-[32px]">
                  {CLINIC_INFO.doctor.name}
                </h3>

                <p className="mt-1 text-base font-bold text-[#3988c9]">
                  {CLINIC_INFO.doctor.qualification}
                </p>

                <p className="mt-3.5 text-[15px] leading-6 text-[#596579]">
                  {CLINIC_INFO.doctor.bio}
                </p>

                {/* Specializations */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#a9d2f5] bg-white px-4 py-1.5 text-xs font-bold text-[#25466b] shadow-sm transition-colors hover:border-[#65afea] hover:bg-[#edf7ff]">
                    Family Dentistry
                  </span>

                  <span className="rounded-full border border-[#a9d2f5] bg-white px-4 py-1.5 text-xs font-bold text-[#25466b] shadow-sm transition-colors hover:border-[#65afea] hover:bg-[#edf7ff]">
                    Pediatric Dental Care
                  </span>
                </div>
              </div>
            </div>

            {/* Doctor Portrait - Blue Background with Zigzag Edge */}
            <div
              className="relative min-h-[280px] overflow-hidden bg-gradient-to-br from-[#f0f8ff] via-[#dceeff] to-[#b9ddfa] md:min-h-[345px]"
              style={{
                clipPath:
                  "polygon(12% 0%, 100% 0%, 100% 100%, 12% 100%, 0% 90%, 12% 80%, 0% 70%, 12% 60%, 0% 50%, 12% 40%, 0% 30%, 12% 20%, 0% 10%)",
              }}
            >
              {/* Soft Blue Decorative Circles */}
              <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/80" />

              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#8fcaff]/30 blur-2xl" />

              <div className="absolute -bottom-16 right-10 h-48 w-48 rounded-full bg-white/50 blur-2xl" />

              <div className="absolute left-10 top-10 h-24 w-24 rounded-full border border-white/70" />

              <div className="absolute bottom-5 left-12 h-36 w-36 rounded-full border border-white/60" />

              {/* Tiny Pastel Stars Behind Doctor */}
              <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
                <span className="absolute left-[20%] top-[15%] text-lg text-white/70">
                  ✦
                </span>

                <span className="absolute left-[38%] top-[32%] text-sm text-[#fff3b0]/80">
                  ✧
                </span>

                <span className="absolute right-[18%] top-[18%] text-xl text-white/70">
                  ✦
                </span>

                <span className="absolute right-[12%] top-[48%] text-sm text-[#fff3b0]/70">
                  ✧
                </span>

                <span className="absolute left-[25%] bottom-[20%] text-base text-white/70">
                  ✦
                </span>

                <span className="absolute right-[28%] bottom-[15%] text-lg text-[#e5f4ff]/80">
                  ✧
                </span>
              </div>

              {/* Soft Blue Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#a9d7ff]/20 via-transparent to-white/30" />

              {/* Doctor Image */}
              <div className="absolute inset-0 z-10">
                <Image
                  src="/assets/doctor.png"
                  alt="Dr. Parthipan at JP Dental Care"
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-contain object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
