"use client";

import { useEffect, useState } from "react";

export default function BookNowPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("jp-booking-popup-shown")) {
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
      sessionStorage.setItem("jp-booking-popup-shown", "true");
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const handleBookNow = () => {
    setIsVisible(false);

    document.getElementById("contact-us")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#1C2947]/60 px-5 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-8 text-center shadow-2xl animate-[popupAppear_0.45s_ease-out]">
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          aria-label="Close popup"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f9fb] text-xl text-[#4f647a] transition hover:bg-[#e8f7fa] hover:text-[#1C2947]"
        >
          ×
        </button>

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef5e4] text-[#648430]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
            aria-hidden="true"
          >
            <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
            <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
            <path d="M9 14l2 2 4-4" />
          </svg>
        </div>

        <span className="jp-sec-eyebrow">JP DENTAL CARE</span>

        <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#111111]">
          Your Smile Deserves the Best Care
        </h2>

        <p className="mt-3 text-[15px] leading-7 text-[#4b5563]">
          Schedule a gentle, comfortable consultation for your family and
          children with our specialists.
        </p>

        <button
          type="button"
          onClick={handleBookNow}
          className="mt-6 w-full rounded-full bg-[#1C2947] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#648430]"
        >
          Book Now →
        </button>

        <p className="mt-4 text-xs font-medium text-[#6c7f95]">
          JP Dental Care — Caring for Every Smile
        </p>
      </div>

      <style jsx>{`
        @keyframes popupAppear {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(18px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
