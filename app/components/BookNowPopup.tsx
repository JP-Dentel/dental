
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
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#102A43]/60 px-5 backdrop-blur-sm">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-8 text-center shadow-2xl animate-[popupAppear_0.5s_ease-out]">

                <button
                    onClick={() => setIsVisible(false)}
                    aria-label="Close popup"
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-600 transition hover:bg-gray-200"
                >
                    ×
                </button>

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#E8F6ED] text-4xl">
                    🦷
                </div>

                <span className="text-sm font-bold uppercase tracking-[3px] text-[#16A34A]">
                    JP Dental Care
                </span>

                <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102A43]">
                    Your Smile Deserves the Best Care!
                </h2>

                <p className="mt-4 text-base leading-7 text-[#718394]">
                    Give your family a healthy smile with comfortable and caring dental
                    services.
                </p>

                <button
                    onClick={handleBookNow}
                    className="mt-7 w-full rounded-full bg-[#16A34A] px-8 py-4 text-base font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#12843D] hover:shadow-xl"
                >
                    Book Now →
                </button>

                <p className="mt-4 text-xs text-gray-400">
                    JP Dental Care – Caring for Every Smile
                </p>
            </div>

            <style jsx>{`
        @keyframes popupAppear {
          from {
            opacity: 0;
            transform: scale(0.85) translateY(20px);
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
