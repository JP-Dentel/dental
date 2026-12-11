"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const FAQ_ITEMS = [
  {
    question: "At what age should my child visit a dentist for the first time?",
    answer:
      "We recommend scheduling your child's first dental visit by their first birthday or when their first tooth appears. Early dental visits help build healthy oral care habits.",
  },
  {
    question: "How often should children visit the dentist?",
    answer:
      "Children should generally visit the dentist every six months for routine check-ups. Regular visits help monitor dental development and identify problems early.",
  },
  {
    question: "Does JP Dental Care provide dental care for children?",
    answer:
      "Yes! JP Dental Care focuses on family and pediatric dental care, providing guidance and suitable treatments to support children's healthy smiles.",
  },
  {
    question: "Are dental treatments comfortable for children?",
    answer:
      "We aim to create a friendly and comfortable dental experience for children. Our approach focuses on gentle care, clear explanations, and helping young patients feel at ease.",
  },
  {
    question: "Where is JP Dental Care located?",
    answer:
      "JP Dental Care is located in Paramathi Velur, Tamil Nadu. Please contact our clinic for the exact address and directions.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#ffffff] px-5 py-16"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal className="mb-12 text-center">
          <span className="jp-sec-eyebrow">QUICK ANSWERS FOR PARENTS</span>
          <h2 className="jp-sec-title">Frequently Asked Questions</h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Everything parents in Paramathi Velur need to know about our
            specialized pediatric dental care and kid-friendly treatments.
          </p>
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr]">
          <Reveal variant="scale" delayMs={80}>
            <div className="relative flex min-h-[290px] items-center justify-center rounded-[28px] border border-[#1C2947]/8 bg-[#f4f9fb] p-8">
              <div className="absolute h-52 w-52 rounded-full bg-[#dff3f6]" />

              <div className="relative flex h-44 w-44 animate-[float_4s_ease-in-out_infinite] items-center justify-center rounded-[36px] border-2 border-white bg-white text-[#0c8696] shadow-[0_18px_46px_rgba(28,41,71,0.1)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-20 w-20"
                  aria-hidden="true"
                >
                  <path d="M7.5 3.5C5.2 3.5 3.8 5.4 4 8c.2 2.4.9 4.3 1.4 7 .4 2.1.8 5.2 2.3 5.5 1.2.2 1.8-1.6 2.5-3.4.5-1.3 1-1.9 1.8-1.9s1.3.6 1.8 1.9c.7 1.8 1.3 3.6 2.5 3.4 1.5-.3 1.9-3.4 2.3-5.5.5-2.7 1.2-4.6 1.4-7 .2-2.6-1.2-4.5-3.5-4.5-1.6 0-2.8.8-4.5.8s-2.9-.8-4.5-.8z" />
                  <path d="M9.5 7.5c.8.6 1.7.8 2.5.8s1.7-.2 2.5-.8" />
                </svg>
              </div>

              <div className="absolute bottom-5 rounded-full bg-[#1C2947] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-lg">
                Happy Smiles Start Here
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={140}>
            <div className="space-y-3.5">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = activeIndex === index;

                return (
                  <article
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? "border-[#0c8696] shadow-[0_12px_28px_rgba(12,134,150,0.1)]"
                        : "border-[#1C2947]/10 shadow-sm hover:-translate-y-0.5 hover:shadow-md"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                            isOpen
                              ? "bg-[#0c8696] text-white"
                              : "bg-[#e8f7fa] text-[#0c8696]"
                          }`}
                        >
                          0{index + 1}
                        </span>

                        <span className="text-[15.5px] font-bold leading-6 text-[#1C2947]">
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 bg-[#1C2947] text-white"
                            : "bg-[#f4f9fb] text-[#1C2947]"
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-400 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-[#1C2947]/8 px-6 pb-5 pt-4 pl-[72px] text-[14.5px] leading-7 text-[#4f647a]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  );
}
