
"use client";

import { useState } from "react";

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
        e.currentTarget.reset();
    };

    return (
        <main className="w-full bg-white">

            {/* Contact Hero */}
            <section className="relative overflow-hidden bg-[#eaf7f8] px-5 py-20 md:py-28">
                <div className="mx-auto max-w-7xl text-center">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-[#0c8696]">
                        Get In Touch
                    </p>

                    <h1 className="text-4xl font-bold text-[#11243e] md:text-6xl">
                        We&apos;re Here for Your Smile
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#4f647a] md:text-lg">
                        Have questions or need dental care? Our friendly team
                        is ready to help you and your family enjoy healthy smiles.
                    </p>
                </div>
            </section>

            {/* Contact Information */}
            <section className="px-5 py-16 md:py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 text-center">
                        <p className="text-sm font-semibold uppercase tracking-[3px] text-[#0c8696]">
                            Contact Information
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-[#11243e] md:text-4xl">
                            Let&apos;s Connect With You
                        </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">

                        {/* Address */}
                        <div className="rounded-2xl border border-[#0c8696]/15 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f7f8] text-2xl text-[#0c8696]">
                                📍
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-[#11243e]">
                                Visit Our Clinic
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-[#4f647a]">
                                [Add your clinic address here]
                            </p>
                        </div>

                        {/* Phone */}
                        <div className="rounded-2xl border border-[#0c8696]/15 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f7f8] text-2xl text-[#0c8696]">
                                📞
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-[#11243e]">
                                Call Us
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-[#4f647a]">
                                [Add your clinic phone number]
                            </p>
                        </div>

                        {/* Email */}
                        <div className="rounded-2xl border border-[#0c8696]/15 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f7f8] text-2xl text-[#0c8696]">
                                ✉️
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-[#11243e]">
                                Email Us
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-[#4f647a]">
                                [Add your clinic email]
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Working Hours */}
            <section className="bg-[#f1f9fa] px-5 py-16">
                <div className="mx-auto max-w-4xl text-center">

                    <p className="text-sm font-semibold uppercase tracking-[3px] text-[#0c8696]">
                        Our Availability
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#11243e]">
                        Clinic Working Hours
                    </h2>

                    <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
                        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 py-4 text-sm sm:flex-row sm:text-base">
                            <span className="font-semibold text-[#11243e]">
                                Monday – Saturday
                            </span>
                            <span className="text-[#4f647a]">
                                [Add timings]
                            </span>
                        </div>

                        <div className="flex flex-col justify-between gap-2 py-4 text-sm sm:flex-row sm:text-base">
                            <span className="font-semibold text-[#11243e]">
                                Sunday
                            </span>
                            <span className="text-[#4f647a]">
                                [Add timings / Closed]
                            </span>
                        </div>
                    </div>

                </div>
            </section>

            {/* Appointment Enquiry Form */}
            <section className="px-5 py-20">
                <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">

                    <div className="flex flex-col justify-center">
                        <p className="text-sm font-semibold uppercase tracking-[3px] text-[#0c8696]">
                            Book Your Visit
                        </p>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-[#11243e] md:text-5xl">
                            Your Healthy Smile Starts Here
                        </h2>

                        <p className="mt-5 leading-8 text-[#4f647a]">
                            Contact our team to enquire about appointments
                            and dental treatments. We look forward to welcoming you.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="rounded-3xl border border-[#0c8696]/15 bg-white p-7 shadow-lg md:p-10"
                    >
                        <h3 className="mb-7 text-2xl font-bold text-[#11243e]">
                            Send Us an Enquiry
                        </h3>

                        <div className="space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    minLength={2}
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#0c8696]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    pattern="[0-9+\-\s]{10,15}"
                                    placeholder="Enter your phone number"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#0c8696]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#0c8696]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Preferred Appointment Date
                                </label>
                                <input
                                    type="date"
                                    name="date"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#0c8696]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Your Message
                                </label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    placeholder="How can we help you?"
                                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#0c8696]"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-[#0c8696] px-6 py-4 font-semibold text-white transition hover:bg-[#086b78]"
                            >
                                Send Enquiry →
                            </button>

                            {submitted && (
                                <p role="status" className="rounded-xl bg-[#e8f7f8] p-4 text-sm text-[#086b78]">
                                    Thank you for your enquiry! This demo form has not sent your details to the clinic.
                                </p>
                            )}

                        </div>
                    </form>

                </div>
            </section>

            {/* Map */}
            <section className="bg-[#f1f9fa] px-5 py-16">
                <div className="mx-auto max-w-7xl text-center">

                    <p className="text-sm font-semibold uppercase tracking-[3px] text-[#0c8696]">
                        Find Us
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#11243e]">
                        Visit JP Dental Care
                    </h2>

                    <div className="mt-8 flex min-h-[280px] items-center justify-center rounded-2xl border border-dashed border-[#0c8696]/40 bg-white p-8">
                        <p className="max-w-md text-sm leading-7 text-[#4f647a]">
                            Add your clinic&apos;s Google Maps embed here once
                            the exact clinic location is confirmed.
                        </p>
                    </div>

                </div>
            </section>

        </main>
    );
}
