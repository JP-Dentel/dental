import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function DoctorSection() {
  return (
    <section
      id="doctors"
      className="w-full scroll-mt-24 overflow-hidden bg-[#f4f9fb] px-5 py-14"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Doctor Heading */}
        <Reveal className="mb-10 text-center">
          <span className="jp-sec-eyebrow">MEET OUR DOCTOR</span>
          <h2 className="jp-sec-title">
            Dedicated to Creating Healthy Smiles
          </h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Compassionate dental care with a focus on comfort, trust, and
            healthy smiles for every family.
          </p>
        </Reveal>

        {/* Compact Doctor Profile Card */}
        <Reveal variant="scale" delayMs={80}>
          <div className="group grid overflow-hidden rounded-[28px] border border-[#1C2947]/8 bg-white shadow-[0_16px_44px_rgba(28,41,71,0.08)] md:min-h-[400px] md:grid-cols-[0.9fr_1.1fr]">
            {/* Real Clinic Doctor Portrait */}
            <div className="relative min-h-[300px] overflow-hidden bg-[#fcefe0] md:min-h-[400px]">
              <Image
                src="/assets/doctor-portrait.jpg"
                alt="JP Dental Care Specialist in clinical treatment room"
                fill
                quality={95}
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute bottom-4 left-4 rounded-2xl border border-white/50 bg-white/92 px-4 py-3 shadow-lg backdrop-blur-md">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0c8696]">
                  JP Dental Care
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-[#1C2947]">
                  Care for Every Smile
                </p>
              </div>
            </div>

            {/* Doctor Details */}
            <div className="relative flex flex-col justify-center overflow-hidden p-7 md:p-10 lg:p-11">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#e8f7fa] opacity-80 blur-3xl" />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#e8f7fa] px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0c8696]">
                  <span className="h-2 w-2 rounded-full bg-[#0c8696]" />
                  Our Dental Specialist
                </span>

                <h3 className="mt-4 text-3xl font-extrabold leading-tight text-[#1C2947] md:text-[34px]">
                  Dr. Doctor Name
                </h3>

                <p className="mt-2 text-base font-bold text-[#0c8696]">
                  BDS | Dental Surgeon
                </p>

                <div className="my-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#0c8696] to-[#7ee3ec]" />

                <p className="text-[15px] leading-7 text-[#4f647a]">
                  Dedicated to providing gentle and comfortable dental care.
                  Focused on helping children and families maintain healthy
                  smiles through personalized attention and modern clinical
                  techniques.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#0c8696]/20 bg-[#f4f9fb] px-4 py-2 text-xs font-bold text-[#1C2947]">
                    Family Dentistry
                  </span>
                  <span className="rounded-full border border-[#0c8696]/20 bg-[#f4f9fb] px-4 py-2 text-xs font-bold text-[#1C2947]">
                    Pediatric Dental Care
                  </span>
                  <Link
                    href="/#contact-us"
                    className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#1C2947] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#0c8696]"
                  >
                    <span>Book Consultation</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Redesigned Vision & Mission — Dual Architectural Bento Cards */}
        <div className="mt-14">
          <Reveal className="mb-8 text-center">
            <span className="jp-sec-eyebrow">WHAT GUIDES US</span>
            <h3 className="jp-sec-title">Our Vision &amp; Mission</h3>
            <p className="jp-sec-subtitle mx-auto max-w-xl">
              Our commitment to building healthy smiles and creating positive
              dental experiences for every generation.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Vision Card — Light Architectural */}
            <Reveal variant="left" delayMs={80}>
              <article className="group relative h-full overflow-hidden rounded-[26px] border border-[#1C2947]/10 bg-white p-8 shadow-[0_12px_32px_rgba(28,41,71,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_42px_rgba(28,41,71,0.11)]">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0c8696] to-[#38bdf8]" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#e8f7fa] text-[#0c8696] transition-transform duration-300 group-hover:scale-105">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.9}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>

                  <span className="text-4xl font-extrabold tracking-tight text-[#1C2947]/8">
                    01
                  </span>
                </div>

                <span className="mt-5 inline-block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0c8696]">
                  OUR VISION
                </span>

                <h4 className="mt-2 text-2xl font-extrabold leading-snug text-[#1C2947]">
                  A Brighter Future for Every Smile
                </h4>

                <p className="mt-3 text-[15px] leading-7 text-[#4f647a]">
                  To create a future where every child and family enjoys healthy
                  smiles, positive dental experiences, and lifelong oral health
                  without fear.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#f4f9fb] px-3.5 py-1.5 text-xs font-semibold text-[#1C2947]">
                    Lifelong Oral Wellness
                  </span>
                  <span className="rounded-full bg-[#f4f9fb] px-3.5 py-1.5 text-xs font-semibold text-[#1C2947]">
                    Fear-Free Childhood Visits
                  </span>
                </div>
              </article>
            </Reveal>

            {/* Mission Card — Deep Navy Contrast */}
            <Reveal variant="right" delayMs={160}>
              <article className="group relative h-full overflow-hidden rounded-[26px] bg-gradient-to-br from-[#16213a] via-[#1C2947] to-[#24355b] p-8 text-white shadow-[0_16px_38px_rgba(28,41,71,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(28,41,71,0.24)]">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2dd4bf] to-[#0c8696]" />
                <div className="absolute -bottom-14 -right-14 h-44 w-44 rounded-full bg-[#0c8696]/20 blur-2xl" />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-white/12 text-[#5eead4] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.9}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      <path d="M12 21s-7.5-4.35-9.5-9.5A5.5 5.5 0 0 1 12 6.5a5.5 5.5 0 0 1 9.5 5c-2 5.15-9.5 9.5-9.5 9.5Z" />
                    </svg>
                  </div>

                  <span className="text-4xl font-extrabold tracking-tight text-white/10">
                    02
                  </span>
                </div>

                <span className="relative mt-5 inline-block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5eead4]">
                  OUR MISSION
                </span>

                <h4 className="relative mt-2 text-2xl font-extrabold leading-snug text-white">
                  Care With Compassion
                </h4>

                <p className="relative mt-3 text-[15px] leading-7 text-slate-300">
                  To provide quality, gentle, and patient-focused dental care
                  using modern clinical techniques while making every visit
                  warm, transparent, and welcoming.
                </p>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-slate-100">
                    Modern Precision Care
                  </span>
                  <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-slate-100">
                    Warm Patient Hospitality
                  </span>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
