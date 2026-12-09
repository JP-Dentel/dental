
"use client";

import { useState } from "react";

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
            className="relative w-full overflow-hidden bg-[#F3FAF6] px-5 py-20"
        >
            <div className="mx-auto max-w-[1200px]">
                <div className="mb-14 text-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#16A34A] shadow-sm">
                        <span>❓</span>
                        Quick Answers For Parents
                    </span>

                    <h2 className="mt-5 text-3xl font-extrabold text-[#102A43] md:text-5xl">
                        Frequently Asked Questions
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#4f647a]">
                        Everything parents in Paramathi Velur need to know about our
                        specialized pediatric dental care and kid-friendly treatments.
                    </p>

                    <div className="mx-auto mt-7 h-1.5 w-20 rounded-full bg-[#16A34A]" />
                </div>

                <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                    <div className="relative flex min-h-[320px] items-center justify-center">
                        <div className="absolute h-64 w-64 animate-pulse rounded-full bg-[#DCEFE3]" />

                        <div className="relative flex h-56 w-56 animate-[float_4s_ease-in-out_infinite] items-center justify-center rounded-[45px] border-4 border-white bg-white text-8xl shadow-[0_20px_60px_rgba(16,42,67,0.12)]">
                            🦷

                            <span className="absolute -right-5 top-5 text-4xl">✨</span>
                            <span className="absolute -bottom-3 -left-5 text-4xl">💚</span>
                        </div>

                        <div className="absolute bottom-0 rounded-full bg-[#102A43] px-6 py-3 text-sm font-semibold text-white shadow-lg">
                            Happy Smiles Start Here!
                        </div>
                    </div>

                    <div className="space-y-4">
                        {FAQ_ITEMS.map((item, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <article
                                    key={item.question}
                                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${isOpen
                                            ? "border-[#16A34A] shadow-[0_12px_30px_rgba(22,163,74,0.10)]"
                                            : "border-[#DCEFE3] shadow-sm hover:-translate-y-1 hover:shadow-md"
                                        }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveIndex(isOpen ? null : index)
                                        }
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
                                    >
                                        <span className="flex items-center gap-4">
                                            <span
                                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${isOpen
                                                        ? "bg-[#16A34A] text-white"
                                                        : "bg-[#E8F6ED] text-[#16A34A]"
                                                    }`}
                                            >
                                                0{index + 1}
                                            </span>

                                            <span className="font-bold leading-6 text-[#102A43]">
                                                {item.question}
                                            </span>
                                        </span>

                                        <span
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl transition-all duration-300 ${isOpen
                                                    ? "rotate-45 bg-[#16A34A] text-white"
                                                    : "bg-[#E8F6ED] text-[#16A34A]"
                                                }`}
                                        >
                                            +
                                        </span>
                                    </button>

                                    <div
                                        className={`grid transition-all duration-500 ease-in-out ${isOpen
                                                ? "grid-rows-[1fr] opacity-100"
                                                : "grid-rows-[0fr] opacity-0"
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="border-t border-[#E8F2EB] px-6 pb-6 pt-4 pl-[76px] text-sm leading-7 text-[#647789]">
                                                {item.answer}
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-14 rounded-3xl bg-[#102A43] px-6 py-8 text-center shadow-xl md:px-12">
                    <span className="text-3xl">💚</span>

                    <h3 className="mt-3 text-2xl font-bold text-white">
                        Every Question Deserves an Answer
                    </h3>

                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                        We are here to help parents understand their children's dental
                        care and support healthy smiles at every stage.
                    </p>
                </div>
            </div>

            <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-14px);
          }
        }
      `}</style>
        </section>
    );
}
