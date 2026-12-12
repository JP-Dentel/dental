
"use client";

import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { openAppointmentModal } from "./AppointmentModal";
import { CLINIC_INFO } from "../data/clinic";

const contactItems = [
    {
        id: "address",
        title: "Clinic Address",
        subtitle: "JP Dental Care, Paramathi Velur",
        detail: "View our clinic location & directions",
        link: "https://www.google.com/maps/dir/?api=1&destination=11.110743589059243,78.00452567504671",
        linkText: "Get Directions",
    },
    {
        id: "phone",
        title: "Direct Phone Desk",
        subtitle: "+91 63813 67380",
        detail: "Speak directly with our front desk",
        link: "tel:+916381367380",
        linkText: "Call Now",
    },
    {
        id: "whatsapp",
        title: "Quick WhatsApp",
        subtitle: "+91 63813 67380",
        detail: "Send appointment & query messages",
        link: "https://wa.me/916381367380",
        linkText: "Send Enquiry",
    },
    {
        id: "hours",
        title: "Working Hours",
        subtitle: "Mon – Sat: 9:00 AM – 6:00 PM",
        detail: "Morning & evening family slots available",
        link: "#enquiry",
        linkText: "Book a Visit",
    },
];

export default function ContactSection() {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = String(formData.get("name") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const service = String(formData.get("service") || "").trim();
        const preferredDate = String(formData.get("preferredDate") || "").trim();

        const lines = [
            `Hello ${CLINIC_INFO.name}, I would like to book an appointment:`,
            "",
            `• Name: ${name}`,
            `• Phone Number: ${phone}`,
            `• Service Needed: ${service}`,
        ];
        if (preferredDate) {
            lines.push(`• Preferred Date: ${preferredDate}`);
        }

        const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
            lines.join("\n")
        )}`;
        const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        if (!opened) {
            window.location.href = whatsappUrl;
        }
        e.currentTarget.reset();
    };

    return (
        <section
            id="contact-us"
            className="contact-section w-full overflow-hidden pt-20 pb-0"
        >
            <div className="mx-auto max-w-[1220px] px-6">

                <Reveal className="mb-10 text-center">
                    <h2 className="jp-sec-title">
                        <span aria-hidden="true" className="mr-2">
                            📞
                        </span>
                        We&rsquo;re Here for Your Smile
                    </h2>

                    <p className="jp-sec-subtitle mx-auto max-w-2xl">
                        Have questions or need dental care? Get in touch with our friendly
                        team. We are happy to help you.
                    </p>
                </Reveal>

                {/* Open Hairline Contact Strip (Unboxed Editorial Bar) */}
                <Reveal delayMs={60}>
                    <div className="contact-strip">
                        {contactItems.map((item) => (
                            <div key={item.id} className="contact-strip-col">
                                <div className="contact-strip-icon" aria-hidden="true">
                                    {item.id === "address" && (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" />
                                            <circle cx="12" cy="11" r="2.2" />
                                        </svg>
                                    )}
                                    {item.id === "phone" && (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9z" />
                                        </svg>
                                    )}
                                    {item.id === "whatsapp" && (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9a8.4 8.4 0 1 1 16.1-3.9Z" />
                                        </svg>
                                    )}
                                    {item.id === "hours" && (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="9" />
                                            <path d="M12 7v5l3 2" />
                                        </svg>
                                    )}
                                </div>

                                <h3>{item.title}</h3>
                                <p className="strip-sub">{item.subtitle}</p>
                                <p className="strip-detail">{item.detail}</p>

                                <a
                                    href={item.link}
                                    target={item.link.startsWith("http") ? "_blank" : undefined}
                                    rel={item.link.startsWith("http") ? "noreferrer" : undefined}
                                    className="strip-link"
                                    onClick={(e) => {
                                        if (item.id === "hours") {
                                            e.preventDefault();
                                            openAppointmentModal();
                                        }
                                    }}
                                >
                                    <span>{item.linkText}</span>
                                    <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        ))}
                    </div>
                </Reveal>

                {/* Enquiry Left + Map Right */}
                <Reveal delayMs={100}>
                    <div
                        id="enquiry"
                        className="mt-14 grid items-stretch gap-8 lg:grid-cols-2"
                    >
                        {/* Enquiry Form - Left */}
                        <div className="enquiry-panel">
                            <div className="mb-6">
                                <span className="panel-label">QUICK APPOINTMENT</span>

                                <h3 className="mt-2.5 text-2xl font-extrabold text-[#111111] md:text-3xl">
                                    Book Your Visit
                                </h3>

                                <p className="mt-2.5 text-sm leading-6 text-slate-600">
                                    Share your details below — our dental team will
                                    confirm your preferred morning or evening slot.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="name">Your Name</label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        placeholder="Enter your phone number"
                                        required
                                    />
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="service">Service Needed</label>
                                        <select id="service" name="service" defaultValue="General Check-up">
                                            <option value="General Check-up">General Check-up &amp; Cleaning</option>
                                            <option value="Kids & Pediatric Care">Kids &amp; Pediatric Care</option>
                                            <option value="Root Canal & Crowns">Root Canal &amp; Crowns</option>
                                            <option value="Braces & Aligners">Braces &amp; Clear Aligners</option>
                                            <option value="Dental Implants">Dental Implants</option>
                                            <option value="Emergency Toothache">Urgent / Emergency Care</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="preferredDate">Preferred Date</label>
                                        <input
                                            id="preferredDate"
                                            name="preferredDate"
                                            type="date"
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="submit-button">
                                    Request Appointment <span>→</span>
                                </button>

                                <p className="text-center text-xs font-medium text-slate-500">
                                    Emergency toothache? Mention &ldquo;Urgent / Emergency Care&rdquo; for same-day priority slots.
                                </p>
                            </form>
                        </div>

                        {/* Google Map - Right */}
                        <div className="map-panel">
                            <div className="mb-5">
                                <span className="panel-label">FIND OUR CLINIC</span>

                                <h3 className="mt-3 text-2xl font-extrabold text-[#111111] md:text-3xl">
                                    Our Clinic Location
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    Visit JP Dental Care. We look forward to welcoming you.
                                </p>
                            </div>

                            <div className="map-frame">
                                <iframe
                                    title="JP Dental Care Clinic Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.0353471965136!2d78.00452567504671!3d11.110743589059243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babd5991136ad13%3A0x17b24edccd9a891e!2sJP%20Dental%20Care!5e0!3m2!1sen!2sin!4v1796880050527!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-3">
                                <a
                                    href="https://www.google.com/maps/dir/?api=1&destination=11.110743589059243,78.00452567504671"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="map-directions"
                                >
                                    <span>📍</span> Get Directions
                                </a>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=11.110743589059243,78.00452567504671"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="map-directions"
                                >
                                    <span>★</span> Google Business Profile
                                </a>
                            </div>
                        </div>
                    </div>
                </Reveal>

            </div>

            {/* Footer */}
            <footer className="contact-footer mt-14">
                <div className="mx-auto grid max-w-[1220px] gap-9 px-6 md:grid-cols-3">

                    {/* Footer Logo */}
                    <div>
                        <div className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 shadow-[0_6px_18px_rgba(5,10,25,0.22)]">
                            <Image
                                src="/assets/2.png"
                                alt="JP Dental Care Logo"
                                width={176}
                                height={68}
                                className="h-[58px] w-auto object-contain"
                            />
                        </div>

                        <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
                            Caring for smiles across generations with gentle,
                            modern and patient-focused dental care.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="footer-heading">Quick Links</h4>

                        <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
                            <Link href="/">Home</Link>
                            <Link href="/about">About Us</Link>
                            <Link href="/#why-us">Why Choose Us</Link>
                            <Link href="/#review">Patient Reviews</Link>
                            <a href="#contact-us">Contact</a>
                        </div>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h4 className="footer-heading">Connect With Us</h4>

                        <div className="jp-social-group mt-5" aria-label="Social media">
                            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="jp-social-link">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                                    <circle cx="12" cy="12" r="4.2" />
                                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                </svg>
                            </a>

                            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="jp-social-link">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <rect x="2" y="5" width="20" height="14" rx="4" />
                                    <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
                                </svg>
                            </a>

                            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="jp-social-link">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                                </svg>
                            </a>

                            <a href="https://wa.me/916381367380" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="jp-social-link jp-whatsapp-link">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9a8.4 8.4 0 1 1 16.1-3.9Z" />
                                    <path d="M8.5 8.2c.2-.5.5-.5.8-.5h.4c.2 0 .3.1.4.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.4.8 1 1.5 1.8 2 .2.1.4.2.6 0l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .3-.2 1.1-.7 1.4-.5.4-1.1.5-1.7.3-1-.3-2.2-.9-3.3-1.9-1-.9-1.7-2-2-3-.2-.7-.1-1.4.3-2Z" />
                                </svg>
                            </a>
                        </div>

                        <p className="mt-5 text-sm text-slate-600">
                            Follow us for updates and dental care tips.
                        </p>
                    </div>
                </div>

                <div className="footer-bottom">
                    © 2026 JP Dental Care. All rights reserved.
                </div>
            </footer>

            <style jsx>{`
        .contact-section {
          background:
            radial-gradient(circle at 10% 10%, #e1f6f6 0, transparent 30%),
            linear-gradient(135deg, #f5fbfc 0%, #edf8fa 50%, #f8fcfd 100%);
        }

        .panel-label {
          display: inline-block;
          color: #648430;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .contact-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border-top: 1px solid rgba(28, 41, 71, 0.12);
          border-bottom: 1px solid rgba(28, 41, 71, 0.12);
          padding: 8px 0;
        }

        .contact-strip-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 20px 24px;
          border-right: 1px solid rgba(28, 41, 71, 0.1);
        }

        .contact-strip-col:last-child {
          border-right: none;
        }

        .contact-strip-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: #1C2947;
          color: #ffffff;
          box-shadow: 0 6px 14px rgba(28, 41, 71, 0.16);
          transition: background-color 0.2s ease;
        }

        .contact-strip-col:hover .contact-strip-icon {
          background: #648430;
        }

        .contact-strip-icon svg {
          width: 19px;
          height: 19px;
        }

        .contact-strip-col h3 {
          margin: 14px 0 0;
          font-family: var(--font-heading), var(--font-body), sans-serif;
          font-size: 17.5px;
          font-weight: 600;
          color: #111111;
        }

        .strip-sub {
          margin: 5px 0 0;
          font-size: 14px;
          font-weight: 600;
          color: #1C2947;
        }

        .strip-detail {
          margin: 3px 0 0;
          font-size: 13px;
          color: #64748b;
        }

        .strip-link {
          margin-top: auto;
          padding-top: 12px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 700;
          color: #648430;
          text-decoration: none;
          transition: color 0.2s ease, gap 0.2s ease;
        }

        .strip-link:hover {
          color: #e8622c;
          gap: 10px;
        }

        @media (max-width: 1024px) {
          .contact-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .contact-strip-col:nth-child(2n) {
            border-right: none;
          }

          .contact-strip-col:nth-child(-n + 2) {
            border-bottom: 1px solid rgba(28, 41, 71, 0.1);
          }
        }

        @media (max-width: 600px) {
          .contact-strip {
            grid-template-columns: 1fr;
          }

          .contact-strip-col {
            border-right: none;
            border-bottom: 1px solid rgba(28, 41, 71, 0.1);
            padding: 18px 8px;
          }

          .contact-strip-col:last-child {
            border-bottom: none;
          }
        }

        .enquiry-panel,
        .map-panel {
          border: 1px solid #e0eeee;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.94);
          padding: 28px;
          box-shadow: 0 12px 35px rgba(16, 42, 67, 0.07);
        }

        .enquiry-panel label {
          display: block;
          margin-bottom: 8px;
          color: #243b53;
          font-size: 13px;
          font-weight: 700;
        }

        .enquiry-panel input,
        .enquiry-panel select,
        .enquiry-panel textarea {
          width: 100%;
          border: 1px solid #dce8ed;
          border-radius: 12px;
          background: #f9fcfd;
          padding: 13px 15px;
          color: #102a43;
          font-size: 14px;
          outline: none;
          transition: border 0.3s ease, box-shadow 0.3s ease;
        }

        .enquiry-panel input:focus,
        .enquiry-panel select:focus,
        .enquiry-panel textarea:focus {
          border-color: #648430;
          box-shadow: 0 0 0 3px rgba(100, 132, 48, 0.14);
        }

        .enquiry-panel textarea {
          resize: vertical;
        }

        .submit-button {
          width: 100%;
          border-radius: 12px;
          background: linear-gradient(135deg, #e8622c, #d94f1c);
          padding: 15px;
          color: white;
          font-size: 14px;
          font-weight: 800;
          box-shadow: 0 8px 18px rgba(217, 79, 28, 0.25);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .submit-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 13px 25px rgba(217, 79, 28, 0.34);
        }

        .submit-button span {
          margin-left: 8px;
        }

        .map-frame {
          height: 410px;
          overflow: hidden;
          border: 5px solid #e9f5f5;
          border-radius: 18px;
          background: #e9f5f5;
        }

        .map-directions {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 18px;
          border-radius: 10px;
          background: #e5f7f5;
          padding: 11px 17px;
          color: #087f87;
          font-size: 13px;
          font-weight: 800;
          transition: background 0.3s ease;
        }

        .map-directions:hover {
          background: #c9eeea;
        }

        .contact-footer {
          width: 100%;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          border-right: 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          border-left: 0;
          border-radius: 22px 22px 0 0;
          background: #1C2947;
          padding: 38px 0 0;
          color: #f8fafc;
        }

        .contact-footer :global(.jp-social-link) {
          background: #1C2947;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow: 0 4px 12px rgba(5, 10, 25, 0.26);
        }

        .contact-footer :global(.jp-social-link:hover) {
          background: #648430;
          color: #ffffff;
        }

        .footer-heading {
          color: #ffffff;
          font-family: var(--font-heading), var(--font-body), sans-serif;
          font-size: 18px;
          font-weight: 600;
          letter-spacing: 0;
        }

        .contact-footer p,
        .contact-footer .text-slate-600 {
          color: rgba(255, 255, 255, 0.78);
        }

        .contact-footer a {
          color: rgba(255, 255, 255, 0.82);
          transition: color 0.25s ease, background-color 0.25s ease;
        }

        .contact-footer a:hover {
          color: #c9df96;
        }

        .footer-bottom {
          margin-top: 35px;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
          padding: 20px 0;
          color: rgba(255, 255, 255, 0.68);
          text-align: center;
          font-size: 12px;
        }

        @media (max-width: 640px) {
          .enquiry-panel,
          .map-panel {
            padding: 21px;
          }

          .map-frame {
            height: 330px;
          }

          .contact-footer {
            padding: 28px 0 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-card,
          .submit-button {
            transition: none;
          }
        }
      `}</style>
        </section>
    );
}
