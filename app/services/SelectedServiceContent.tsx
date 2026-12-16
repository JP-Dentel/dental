"use client";

import { useSearchParams } from "next/navigation";
import { CLINIC_INFO } from "../data/clinic";

export default function SelectedServiceContent() {
  const searchParams = useSearchParams();

  const selectedService =
    searchParams.get("service")?.trim() || "Our Dental Services";

  return (
    <>
      <h1 className="mt-5 text-[28px] font-extrabold leading-tight tracking-tight text-[#111111] sm:text-[34px]">
        {selectedService}
      </h1>

      <p className="mx-auto mt-4 max-w-lg text-[15.5px] leading-7 text-[#4f647a]">
        We&apos;re currently preparing detailed treatment guides for{" "}
        <span className="font-semibold text-[#1C2947]">
          {selectedService}
        </span>
        . Meanwhile, all consultations and clinical treatments are open at{" "}
        <span className="font-semibold text-[#111111]">
          {CLINIC_INFO.name}
        </span>
        , {CLINIC_INFO.city}.
      </p>
    </>
  );
}