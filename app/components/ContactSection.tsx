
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
            title: "Clinic Address",
            description: "123 Main Road, Chennai, Tamil Nadu, India.",
            linkText: "Clinic Location",
        },
        {
            title: "Direct Phone Hotline",
            description: "+91 98765 43210",
            linkText: "Call Now",
            href: "tel:+919876543210",
        },
        {
            title: "Quick WhatsApp",
            description: "Chat with our dental care team.",
            linkText: "Chat on WhatsApp",
            href: "https://wa.me/919876543210",
        },
        {
            title: "Working Hours",
            description:
                "Monday – Saturday: 9:00 AM – 8:00 PM\nSunday: 10:00 AM – 2:00 PM",
            linkText: "Visit Us",
        },
    ];

    const contactIcons = [
        <svg key="location" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
        </svg>,
        <svg key="phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.2 10a16 16 0 0 0 6.8 6.8l1.6-1.8a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z" />
        </svg>,
        <svg key="whatsapp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8">
            <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5Z" />
            <path d="M9 9a4 4 0 0 0 6 6" />
        </svg>,
        <svg key="hours" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </svg>,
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

                {/* Four Premium Contact Cards */}
                <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {contactCards.map((card, index) => (
                        <div
                            key={card.title}
                            style={{ animationDelay: `${index * 180}ms` }}
                            className="contact-card-animation group rounded-2xl border border-[#dcebed] bg-white p-6 text-center shadow-[0_5px_25px_rgba(17,36,62,0.05)] transition-all duration-500 hover:-translate-y-3 hover:border-[#0c8696]/40 hover:shadow-[0_18px_35px_rgba(12,134,150,0.14)]"
                        >
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f7fa] text-[#0c8696] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#0c8696] group-hover:text-white">
                                {contactIcons[index]}
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-[#11243e] transition-colors duration-300 group-hover:text-[#0c8696]">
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
                                    className="mt-5 inline-block text-sm font-semibold text-[#0c8696] transition-all duration-300 hover:tracking-wide hover:text-[#086b78]"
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

                {/* Enquiry Form - Left | Google Map - Right */}
                <div className="grid items-stretch gap-7 lg:grid-cols-2">

                    {/* Left Half - Enquiry Form */}
                    <div className="enquiry-panel rounded-2xl bg-white p-7 shadow-[0_12px_40px_rgba(17,36,62,0.07)] md:p-9">
                        <div className="enquiry-heading">
                            <span className="text-xs font-bold uppercase tracking-[3px] text-[#0c8696]">
                                We'd Love to Hear From You
                            </span>

                            <h3 className="enquiry-title mt-3 text-2xl font-bold text-[#11243e] md:text-3xl">
                                Send Us an <span>Enquiry</span>
                            </h3>

                            <div className="enquiry-underline mt-4 h-[3px] w-16 rounded-full bg-[#0c8696]" />

                            <p className="mt-4 text-sm leading-6 text-[#4f647a]">
                                Fill out the form and our team will be happy to assist you.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                            <div className="form-field">
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    required
                                    className="enquiry-input w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0c8696]"
                                />
                            </div>

                            <div className="form-field">
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    required
                                    className="enquiry-input w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0c8696]"
                                />
                            </div>

                            <div className="form-field">
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                    className="enquiry-input w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0c8696]"
                                />
                            </div>

                            <div className="form-field">
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Preferred Date
                                </label>
                                <input
                                    type="date"
                                    required
                                    className="enquiry-input w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0c8696]"
                                />
                            </div>

                            <div className="form-field">
                                <label className="mb-2 block text-sm font-semibold text-[#11243e]">
                                    Your Message
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell us how we can help you..."
                                    required
                                    className="enquiry-input w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0c8696]"
                                />
                            </div>

                            <button
                                type="submit"
                                className="enquiry-submit w-full rounded-lg bg-[#0c8696] px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#086b78] hover:shadow-lg hover:shadow-[#0c8696]/25 active:translate-y-0"
                            >
                                Submit Enquiry <span className="ml-1 inline-block transition-transform duration-300">→</span>
                            </button>

                            <p className="text-xs text-gray-400">
                                Demo form only. Enquiries are not sent to the clinic yet.
                            </p>
                        </form>
                    </div>

                    {/* Right Half - Google Map */}
                    <div className="flex flex-col rounded-2xl bg-white p-7 shadow-sm md:p-9">
                        <h3 className="text-2xl font-bold text-[#11243e]">
                            Find Our Clinic
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-[#4f647a]">
                            Visit JP Dental Care. We look forward to welcoming you.
                        </p>

                        <div className="mt-6 min-h-[350px] flex-1 overflow-hidden rounded-xl bg-[#e8f7fa]">
                            <iframe
                                title="JP Dental Care Clinic Location"
                                src="https://www.google.com/maps?q=123+Main+Road+Chennai&output=embed"
                                width="100%"
                                height="100%"
                                style={{ minHeight: "350px", border: 0 }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=123+Main+Road+Chennai"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-block rounded-lg bg-[#0c8696] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#086b78]"
                        >
                            Get Directions →
                        </a>
                    </div>
                </div>

                {/* Compact Footer */}
                <footer className="mt-3 rounded-xl border border-[#d5e9e7] bg-[#e8f4f3] px-4 py-3 text-center text-[#123d49]">
                    <div className="mx-auto flex max-w-6xl flex-col items-center">

                        <img
                            src="/assets/2.png"
                            alt="JP Dental Care Logo"
                            width={100}
                            height={55}
                            className="mx-auto mb-1 h-auto w-[100px] object-contain"
                        />

                        <p className="mt-1 text-xs text-[#45656a]">
                            Gentle care. Healthy smiles.
                        </p>

                        <div className="mt-3 flex flex-col items-center">
                            <h4 className="text-sm font-semibold">
                                Quick Links
                            </h4>

                            <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-[#45656a]">
                                <a href="/">Home</a>
                                <a href="/about">About</a>
                                <a href="/#services">Services</a>
                                <a href="/#doctors">Doctors</a>
                                <a href="/#gallery">Gallery</a>
                                <a href="/#review">Reviews</a>
                                <a href="/#contact-us">Contact</a>
                            </div>
                        </div>

                        <div className="mt-3 flex flex-col items-center">
                            <h4 className="text-sm font-semibold">
                                Follow Us
                            </h4>

                            <div className="mt-2 flex items-center justify-center gap-3">
                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                                >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="url(#instagramGradient)">
                                        <defs>
                                            <linearGradient id="instagramGradient" x1="0" y1="1" x2="1" y2="0">
                                                <stop offset="0%" stopColor="#FEDA75" />
                                                <stop offset="50%" stopColor="#DD2A7B" />
                                                <stop offset="100%" stopColor="#8134AF" />
                                            </linearGradient>
                                        </defs>
                                        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.facebook.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                                >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#1877F2">
                                        <path d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.078V12h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.313 0 2.686.235 2.686.235v2.953h-1.513c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.47h-2.796v8.38A12.001 12.001 0 0 0 24 12Z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.youtube.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="YouTube"
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                                >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#FF0000">
                                        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://wa.me/919876543210"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="WhatsApp"
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                                >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#25D366">
                                        <path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.6 1 1-3.5-.2-.4A9.8 9.8 0 1 1 12 21Zm5.4-7.3c-.3-.2-1.7-.9-2-.9s-.5-.2-.7.2-.8.9-1 1.1-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a12 12 0 0 0 4.6 4c.6.3 1.1.5 1.5.6.6.2 1.2.2 1.7.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4s-.2-.2-.5-.4Z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div className="mt-3 w-full border-t border-[#b8d5d1] pt-3 text-center">
                            <p className="text-xs text-[#45656a]">
                                © 2026 JP Dental Care. All rights reserved.
                            </p>

                            <p className="mt-1 text-xs text-[#45656a]">
                                Made with care for healthy smiles
                            </p>
                        </div>
                    </div>
                </footer>
            </div>

            {/* Premium Contact & Enquiry Animations */}
            <style jsx>{`
                @keyframes contactCardReveal {
                    from {
                        opacity: 0;
                        transform: translateY(35px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .contact-card-animation {
                    opacity: 0;
                    animation: contactCardReveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
                }

                @keyframes enquiryReveal {
                    from {
                        opacity: 0;
                        transform: translateY(28px);
                        filter: blur(6px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                        filter: blur(0);
                    }
                }

                .enquiry-panel {
                    animation: enquiryReveal 1s cubic-bezier(0.22, 1, 0.36, 1) both;
                }

                .enquiry-heading {
                    animation: enquiryReveal 0.9s ease-out both;
                }

                .enquiry-title {
                    animation: enquiryReveal 1s 0.15s ease-out both;
                }

                .enquiry-title span {
                    display: inline-block;
                    background: linear-gradient(90deg, #0c8696, #26b6b0, #087786);
                    background-size: 200% auto;
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: enquiryGradient 4s ease-in-out infinite;
                }

                @keyframes enquiryGradient {
                    0%, 100% { background-position: 0% center; }
                    50% { background-position: 100% center; }
                }

                .enquiry-underline {
                    transform-origin: left;
                    animation: underlineReveal 1s 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
                }

                @keyframes underlineReveal {
                    from {
                        transform: scaleX(0);
                        opacity: 0;
                    }
                    to {
                        transform: scaleX(1);
                        opacity: 1;
                    }
                }

                .form-field {
                    animation: enquiryReveal 0.7s ease-out both;
                }

                .form-field:nth-child(1) { animation-delay: 0.15s; }
                .form-field:nth-child(2) { animation-delay: 0.25s; }
                .form-field:nth-child(3) { animation-delay: 0.35s; }
                .form-field:nth-child(4) { animation-delay: 0.45s; }
                .form-field:nth-child(5) { animation-delay: 0.55s; }

                .enquiry-input {
                    transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
                }

                .enquiry-input:focus {
                    border-color: #0c8696;
                    box-shadow: 0 0 0 4px rgba(12, 134, 150, 0.10);
                    transform: translateY(-1px);
                }

                .enquiry-submit span {
                    transition: transform 0.3s ease;
                }

                .enquiry-submit:hover span {
                    transform: translateX(5px);
                }

                @media (prefers-reduced-motion: reduce) {
                    .contact-card-animation,
                    .enquiry-panel,
                    .enquiry-heading,
                    .enquiry-title,
                    .enquiry-title span,
                    .enquiry-underline,
                    .form-field {
                        animation: none !important;
                        opacity: 1;
                        filter: none;
                        transform: none;
                    }

                    .enquiry-input,
                    .enquiry-submit,
                    .enquiry-submit span {
                        transition: none;
                    }
                }
            `}</style>
        </section>
    );
}
