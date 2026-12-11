import Image from "next/image";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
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
          <h2 className="jp-sec-title">Dedicated to Creating Healthy Smiles</h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Compassionate dental care with a focus on comfort, trust, and
            healthy smiles for every family.
          </p>
        </Reveal>

        {/* Compact Doctor Profile Card */}
        <Reveal variant="scale" delayMs={80}>
          <div className="group grid overflow-hidden rounded-[28px] border border-[#1C2947]/8 bg-white shadow-[0_16px_44px_rgba(28,41,71,0.08)] md:min-h-[400px] md:grid-cols-[0.88fr_1.12fr]">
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

              <div className="absolute bottom-4 left-4 rounded-2xl border border-white/50 bg-white/94 px-4 py-3 shadow-lg backdrop-blur-md">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#648430]">
                  {CLINIC_INFO.name}
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-[#111111]">
                  {CLINIC_INFO.doctor.experienceBadge}
                </p>
              </div>
            </div>

            {/* Doctor Details */}
            <div className="relative flex flex-col justify-center overflow-hidden p-7 md:p-10 lg:p-11">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#eef5e4] opacity-80 blur-3xl" />

              <div className="relative">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#eef5e4] px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#648430]">
                    <span className="h-2 w-2 rounded-full bg-[#648430]" />
                    Our Dental Specialist
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#1C2947]/15 bg-[#f4f9fb] px-3.5 py-1.5 text-[11.5px] font-bold text-[#1C2947]">
                    {CLINIC_INFO.doctor.councilBadge}
                  </span>
                </div>

                <h3 className="mt-4 text-3xl font-extrabold leading-tight text-[#111111] md:text-[34px]">
                  {CLINIC_INFO.doctor.name}
                </h3>

                <p className="mt-1.5 text-base font-bold text-[#648430]">
                  {CLINIC_INFO.doctor.qualification}
                </p>

                <div className="my-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#648430] to-[#90b8a0]" />

                <p className="text-[15px] leading-7 text-[#4b5563]">
                  {CLINIC_INFO.doctor.bio}
                </p>

                {/* Compact Vision & Mission 2-Line Summary inside About Doctor */}
                <div className="mt-5 rounded-2xl border border-[#1C2947]/8 bg-[#f4f9fb] p-4">
                  <p className="text-xs leading-6 text-[#374151]">
                    <strong className="text-[#111111]">Our Vision &amp; Mission:</strong>{" "}
                    To create lifelong healthy, fear-free smiles through gentle,
                    preventive-first care and warm hospitality for every
                    generation.{" "}
                    <Link
                      href="/about#mission-vision"
                      className="font-bold text-[#648430] underline-offset-2 hover:underline"
                    >
                      Read Our Story →
                    </Link>
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#648430]/25 bg-[#eef5e4]/60 px-4 py-2 text-xs font-bold text-[#111111]">
                    Family Dentistry
                  </span>
                  <span className="rounded-full border border-[#648430]/25 bg-[#eef5e4]/60 px-4 py-2 text-xs font-bold text-[#111111]">
                    Pediatric Dental Care
                  </span>
                  <Link
                    href="/#contact-us"
                    className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#e8622c] px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#d94f1c]"
                  >
                    <span>Book with Doctor</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
