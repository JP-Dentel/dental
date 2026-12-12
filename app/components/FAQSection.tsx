"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const FAQ_ITEMS = [
  {
    question: "At what age should my child have their first pediatric dental visit?",
    answer:
      "We recommend scheduling your child's first dental check-up around their first birthday or within 6 months of the first baby tooth appearing. Early, gentle check-ups let children get comfortable with our friendly kid-focused team while preventing early childhood cavities.",
  },
  {
    question: "How do you help anxious or nervous children feel calm during treatment?",
    answer:
      "Our clinic uses Tell-Show-Do behavior guidance, kid-friendly visuals, unhurried appointments, and warm numbing gels before any procedure so children feel relaxed, heard, and fear-free at every visit.",
  },
  {
    question: "Are baby teeth really important if they will eventually fall out?",
    answer:
      "Yes! Healthy milk teeth guide permanent teeth into the right position, support clear speech, and help children chew nutritious foods properly. Treating baby teeth early prevents painful infections and future crowding.",
  },
  {
    question: "How can we protect our child's permanent molars from cavities?",
    answer:
      "Routine 6-month check-ups paired with painless Pit & Fissure Sealants and gentle fluoride varnish seal deep chewing grooves on growing molars, dramatically lowering cavity risk during school years.",
  },
  {
    question: "Do you offer gentle laser tongue-tie release and early bite guidance for kids?",
    answer:
      "Yes! JP Dental Care provides gentle pediatric laser tongue-tie & lip-tie evaluation, painless baby tooth pulp care (pulpectomy), space maintainers, and habit-breaking appliances to guide healthy jaw and smile growth.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#ffffff] px-5 py-16"
    >
      <div className="mx-auto max-w-[820px]">
        <Reveal className="mb-10 text-center">
          <h2 className="jp-sec-title">
            <span aria-hidden="true" className="mr-2">
              ❓
            </span>
            Kids &amp; Pediatric Dental FAQs
          </h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Everything parents need to know about gentle, fear-free pediatric
            dental care, cavity prevention, and healthy growing smiles for your
            little ones.
          </p>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="space-y-3.5">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  key={item.question}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-[#648430] shadow-[0_12px_28px_rgba(100,132,48,0.12)]"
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
                            ? "bg-[#648430] text-white"
                            : "bg-[#eef5e4] text-[#648430]"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <span className="text-[15.5px] font-bold leading-6 text-[#111111]">
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-[#1C2947] text-white"
                          : "bg-[#f4f9fb] text-[#111111]"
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
    </section>
  );
}
