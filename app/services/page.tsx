import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
import BookAppointmentButton from "../components/BookAppointmentButton";

export const metadata: Metadata = {
  title: `Treatments & Services | ${CLINIC_INFO.name}`,
  description:
    "Detailed dental treatment pages at JP Dental Care, Paramathi Velur are currently under construction. Book a consultation or WhatsApp our team for appointments.",
};

function ServiceDetailsFallback() {
  return (
    <>
      <h1 className="mt-5 text-[28px] font-extrabold leading-tight tracking-tight text-[#111111] sm:text-[34px]">
        Our Dental Services
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-[15.5px] leading-7 text-[#4f647a]">
        We&apos;re currently preparing detailed treatment guides for{" "}
        <span className="font-semibold text-[#1C2947]">
          Our Dental Services
        </span>
        . Meanwhile, all consultations and clinical treatments are open at{" "}
        <span className="font-semibold text-[#111111]">{CLINIC_INFO.name}</span>
        , {CLINIC_INFO.city}.
      </p>
    </>
  );
}

async function SelectedServiceContent({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const selectedService = service?.trim() || "Our Dental Services";

  return (
    <>
      <h1 className="mt-5 text-[28px] font-extrabold leading-tight tracking-tight text-[#111111] sm:text-[34px]">
        {selectedService}
      </h1>

      <p className="mx-auto mt-4 max-w-lg text-[15.5px] leading-7 text-[#4f647a]">
        We&apos;re currently preparing detailed treatment guides for{" "}
        <span className="font-semibold text-[#1C2947]">{selectedService}</span>.
        Meanwhile, all consultations and clinical treatments are open at{" "}
        <span className="font-semibold text-[#111111]">{CLINIC_INFO.name}</span>
        , {CLINIC_INFO.city}.
      </p>
    </>
  );
}

export default function ServicesUnderConstructionPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <main className="flex min-h-[75vh] w-full flex-1 items-center justify-center bg-gradient-to-b from-[#f6f9fb] via-[#ffffff] to-[#eef5e4]/40 px-5 py-20">
      <div className="w-full max-w-[680px] rounded-[28px] border border-[#1C2947]/10 bg-white p-8 text-center shadow-[0_20px_50px_rgba(28,41,71,0.08)] sm:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef5e4] text-[#648430] shadow-inner">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
            aria-hidden="true"
          >
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </svg>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf0ea] px-4 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#e8622c]">
          Page Under Construction
        </span>

        <Suspense fallback={<ServiceDetailsFallback />}>
          <SelectedServiceContent searchParams={searchParams} />
        </Suspense>

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <BookAppointmentButton
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e8622c] to-[#d94f1c] px-7 py-3.5 text-[14.5px] font-bold text-white shadow-[0_10px_24px_rgba(232,98,44,0.28)] transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto"
          >
            Book Appointment →
          </BookAppointmentButton>

          <Link
            href="/#services"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1C2947]/15 bg-[#f4f9fb] px-7 py-3.5 text-[14.5px] font-bold text-[#1C2947] transition hover:border-[#648430] hover:bg-[#eef5e4] hover:text-[#111111] sm:w-auto"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
