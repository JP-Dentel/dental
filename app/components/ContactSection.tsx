
"use client";

import type { FormEvent } from "react";

export default function ContactSection() {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert("Thank you! Your enquiry form demo was submitted.");
        e.currentTarget.reset();
    };

    const contactCards = [
        {
            icon: "📍",
            title: "Clinic Address",
            description: "123 Main Road, Chennai, Tamil Nadu, India.",
            linkText: "Clinic Location",
        },
        {
            icon: "📞",
            title: "Direct Phone Hotline",
            description: "+91 98765 43210",
            linkText: "Call Now",
            href: "tel:+919876543210",
        },
        {
            icon: "💬",
            title: "Quick WhatsApp",
            description: "Chat with our dental care team.",
            linkText: "Chat on WhatsApp",
            href: "https://wa.me/919876543210",
        },
        {
            icon: "🕒",
            title: "Working Hours",
            description: "Monday – Saturday: 9:00 AM – 8:00 PM\nSunday: 10:00 AM – 2:00 PM",
            linkText: "Visit Us",
        },
    ];

    return (
        <section id="contact-us" className="w-full bg-[#f1f9fa] px-5 py-20">
            <div className="mx-auto max-w-[1380px]">

                {/* Contact Heading */}
                <div className="mb-12 text-center">
                    <span className="text-sm font-semibold uppercase tracking-[3px] text-[#0c8696]">
                        Get In Touch
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-[#11243e] md:text-5xl">
                        We're Here for Your Smile
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#4f647a]">
                        Have questions or need dental care? Contact our friendly
                        team today. We are always happy to help you.
                    </p>
                </div>

                {/* Four Separate Contact Cards */}
                <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {contactCards.map((card, index) => (
                        <div
                            key={card.title}
                            style={{ animationDelay: `${index * 150}ms` }}
                            className="contact-card-animation rounded-2xl border border-[#e1eff0] bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
                        >
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f7fa] text-3xl">
                                {card.icon}
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-[#11243e]">
                                {card.title}
                            </h3>

                            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-[#4f647a]">
                                {card.description}
                            </p>

                            {card.href ? (
                                <a
                                    href={card.href}
                                    target={card.href.startsWith("https") ? "_blank" : undefined}
                                    rel={card.href.startsWith("https") ? "noopener noreferrer" : undefined}
                                    className="mt-5 inline-block text-sm font-semibold text-[#0c8696] hover:text-[#086b78]"
                                >
                                    {card.linkText} →
                                </a>
                            ) : (
                                <span className="mt-5 inline-block text-sm font-semibold text-[#0c8696]">
                                    {card.linkText}
                                </span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Existing Enquiry Form - Preserved */}
                <div className="rounded-2xl bg-white p-7 shadow-sm md:p-9">
                    <h3 className="text-2xl font-bold text-[#11243e]">
                        Send Us an Enquiry
                    </h3>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                        <div>
                            <label className="mb-2 block text-sm font-semibold">Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                required
                                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Phone Number</label>
                            <input
                                type="tel"
                                placeholder="Enter your phone number"
                                required
                                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Preferred Date</label>
                            <input
                                type="date"
                                required
                                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Your Message</label>
                            <textarea
                                rows={4}
                                placeholder="Tell us how we can help you..."
                                required
                                className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-[#0c8696] px-6 py-4 font-semibold text-white hover:bg-[#086b78]"
                        >
                            Submit Enquiry
                        </button>

                        <p className="text-xs text-gray-400">
                            Demo form only. Enquiries are not sent to the clinic yet.
                        </p>
                    </form>
                </div>

                {/* Existing Google Map - Preserved */}
                <div className="mt-10 rounded-2xl bg-white p-7 shadow-sm">
                    <h3 className="mb-5 text-2xl font-bold text-[#11243e]">
                        Find Our Clinic
                    </h3>

                    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl bg-[#e8f7fa] px-5 text-center">
                        <span className="text-5xl">📍</span>

                        <h4 className="mt-4 text-xl font-bold text-[#11243e]">
                            JP Dental Care
                        </h4>

                        <p className="mt-2 text-sm text-[#4f647a]">
                            123 Main Road, Chennai, Tamil Nadu
                        </p>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=123+Main+Road+Chennai"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 rounded-lg bg-[#0c8696] px-6 py-3 text-sm font-semibold text-white"
                        >
                            Get Directions
                        </a>
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-10 rounded-2xl bg-[#123d49] px-6 py-8 text-white">
                    <div className="mx-auto max-w-6xl">

                        <h3 className="text-xl font-bold">
                            JP Dental Care
                        </h3>

                        <p className="mt-2 text-sm text-[#d9e9e9]">
                            Gentle care. Healthy smiles.
                        </p>

                        {/* Quick Links */}
                        <div className="mt-6">
                            <h4 className="text-sm font-semibold">
                                Quick Links
                            </h4>

                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#d9e9e9]">
                                <a href="/">Home</a>
                                <a href="/about">About</a>
                                <a href="/#services">Services</a>
                                <a href="/#doctors">Doctors</a>
                                <a href="/#gallery">Gallery</a>
                                <a href="/#review">Reviews</a>
                                <a href="/#contact-us">Contact</a>
                            </div>
                        </div>

                        {/* Social Media Icons */}
                        <div className="mt-6">
                            <h4 className="text-sm font-semibold">
                                Follow Us
                            </h4>

                            <div className="mt-3 flex items-center gap-3">
                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#285662] text-sm transition hover:bg-[#0c8696]"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                                        <rect x="3" y="3" width="18" height="18" rx="5" />
                                        <circle cx="12" cy="12" r="4" />
                                        <circle cx="18" cy="6" r="1" fill="currentColor" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.facebook.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#285662] text-sm font-bold transition hover:bg-[#0c8696]"
                                >
                                    f
                                </a>

                                <a
                                    href="https://www.youtube.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="YouTube"
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#285662] transition hover:bg-[#0c8696]"
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                                        <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://wa.me/919876543210"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="WhatsApp"
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#285662] transition hover:bg-[#0c8696]"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                                        <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5Z" />
                                        <path d="M9 9a4 4 0 0 0 6 6" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div className="mt-6 border-t border-[#54727a] pt-5 text-center">
                            <p className="text-xs text-[#d9e9e9]">
                                © 2026 JP Dental Care. All rights reserved.
                            </p>

                            <p className="mt-2 text-xs text-[#d9e9e9]">
                                Made with care for healthy smiles
                            </p>
                        </div>
                    </div>
                </footer>

            </div>

            {/* Contact Cards Animation */}
            <style jsx>{`
                @keyframes contactCardReveal {
                    from {
                        opacity: 0;
                        transform: translateY(25px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .contact-card-animation {
                    opacity: 0;
                    animation: contactCardReveal 0.7s ease-out forwards;
                }

                @media (prefers-reduced-motion: reduce) {
                    .contact-card-animation {
                        opacity: 1;
                        animation: none;
                    }
                }
            `}</style>
        </section>
    );
}
