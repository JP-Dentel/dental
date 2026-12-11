
"use client";

import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

const contactCards = [
    {
        title: "Clinic Address",
        description: "JP Dental Care",
        detail: "View our clinic location",
        icon: "📍",
        color: "address",
        link: "https://www.google.com/maps/dir/?api=1&destination=11.110743589059243,78.00452567504671",
        linkText: "Get Directions",
    },
    {
        title: "Direct Phone Hotline",
        description: "Call our clinic",
        detail: "Speak with our dental team",
        icon: "📞",
        color: "phone",
        link: "#",
        linkText: "Call Us",
    },
    {
        title: "Quick WhatsApp",
        description: "Chat with our team",
        detail: "Send us your enquiry",
        icon: "💬",
        color: "whatsapp",
        link: "#",
        linkText: "WhatsApp Us",
    },
    {
        title: "Working Hours",
        description: "Clinic Timings",
        detail: "Contact us for appointment timings",
        icon: "🕒",
        color: "hours",
        link: "#enquiry",
        linkText: "Book a Visit",
    },
];

export default function ContactSection() {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert("Thank you! Your enquiry has been submitted.");
        e.currentTarget.reset();
    };

    return (
        <section
            id="contact-us"
            className="contact-section w-full px-5 pt-20 pb-0"
        >
            <div className="mx-auto max-w-[1380px]">

        <Reveal className="mb-12 text-center">
          <span className="jp-sec-eyebrow">CONTACT JP DENTAL CARE</span>

          <h2 className="jp-sec-title">
            We&rsquo;re Here for Your{" "}
            <span className="text-[#648430]">Smile</span>
          </h2>

          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Have questions or need dental care? Get in touch with our friendly
            team. We are happy to help you.
          </p>
        </Reveal>

        {/* Four Contact Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card, index) => (
            <Reveal key={card.title} delayMs={index * 75}>
              <div className={`contact-card ${card.color}`}>
                <div className="card-icon">
                  <span>{card.icon}</span>
                </div>

                <h3>{card.title}</h3>

                <p className="card-description">{card.description}</p>

                <p className="card-detail">{card.detail}</p>

                <a
                  href={card.link}
                  target={card.link.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="card-link"
                >
                  {card.linkText}
                  <span> →</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>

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

                {/* Footer */}
                <footer className="contact-footer mt-14">
                    <div className="grid gap-9 md:grid-cols-3">

                        {/* Footer Logo */}
                        <div>
                            <Image
                                src="/assets/2.png"
                                alt="JP Dental Care Logo"
                                width={180}
                                height={141}
                                className="footer-logo"
                            />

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

                            <div className="mt-5 flex items-center gap-3">
                                <a href="#" aria-label="Instagram" className="social-icon instagram">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="3" width="18" height="18" rx="5" />
                                        <circle cx="12" cy="12" r="4" />
                                        <circle cx="18" cy="6" r="1" fill="currentColor" />
                                    </svg>
                                </a>

                                <a href="#" aria-label="Facebook" className="social-icon facebook">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.7v8h3.3Z" />
                                    </svg>
                                </a>

                                <a href="#" aria-label="WhatsApp" className="social-icon whatsapp-social">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
                                        <path d="M9 9c.5 2 2 3.5 4 4l1-1 2 1c-.3 1.5-1.5 2-3 1.5-3-1-5-3-5.5-5.5C7.5 7.5 8 7 9 7l1 2-1 0Z" />
                                    </svg>
                                </a>

                                <a href="#" aria-label="YouTube" className="social-icon youtube">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5ZM10 15.5v-7l6 3.5-6 3.5Z" />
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
            </div>

            <style jsx>{`
        .contact-section {
          background:
            radial-gradient(circle at 10% 10%, #e1f6f6 0, transparent 30%),
            linear-gradient(135deg, #f5fbfc 0%, #edf8fa 50%, #f8fcfd 100%);
        }

        .contact-label,
        .panel-label {
          display: inline-block;
          color: #648430;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .contact-card {
          position: relative;
          min-height: 275px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: 22px;
          background: white;
          padding: 27px 24px;
          box-shadow: 0 10px 30px rgba(16, 42, 67, 0.07);
          transition: transform 0.45s ease, box-shadow 0.45s ease;
          transform-style: preserve-3d;
        }

        .contact-card::before {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          content: "";
          background: var(--accent);
        }

        .contact-card::after {
          position: absolute;
          right: -35px;
          bottom: -55px;
          width: 135px;
          height: 135px;
          border-radius: 50%;
          background: var(--soft);
          content: "";
          transition: transform 0.45s ease;
        }

        .contact-card:hover {
          transform: perspective(900px) rotateX(5deg) rotateY(-5deg) translateY(-12px);
          box-shadow: 0 25px 45px rgba(16, 42, 67, 0.16);
        }

        .contact-card:hover::after {
          transform: scale(1.35);
        }

        .address {
          --accent: #0c9aa6;
          --soft: #d9f4f3;
        }

        .phone {
          --accent: #3478d4;
          --soft: #e1edff;
        }

        .whatsapp {
          --accent: #20b66b;
          --soft: #ddf8e9;
        }

        .hours {
          --accent: #ed9b32;
          --soft: #fff0d9;
        }

        .card-icon {
          display: flex;
          width: 65px;
          height: 65px;
          align-items: center;
          justify-content: center;
          border-radius: 19px;
          background: var(--soft);
          font-size: 30px;
          transition: transform 0.4s ease;
        }

        .contact-card:hover .card-icon {
          transform: translateZ(25px) rotate(-8deg) scale(1.08);
        }

        .contact-card h3 {
          position: relative;
          z-index: 1;
          margin-top: 22px;
          color: #111111;
          font-size: 19px;
          font-weight: 800;
        }

        .card-description {
          position: relative;
          z-index: 1;
          margin-top: 9px;
          color: #334e68;
          font-size: 15px;
          font-weight: 700;
        }

        .card-detail {
          position: relative;
          z-index: 1;
          margin-top: 5px;
          color: #718096;
          font-size: 13px;
        }

        .card-link {
          position: relative;
          z-index: 1;
          display: inline-block;
          margin-top: 19px;
          color: var(--accent);
          font-size: 13px;
          font-weight: 800;
        }

        .card-link span {
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .card-link:hover span {
          transform: translateX(5px);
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
          border: 1px solid #d9e9e9;
          border-radius: 22px 22px 0 0;
          background: linear-gradient(135deg, #ffffff, #eaf6f5);
          padding: 38px 30px 0;
        }

        .footer-logo {
          display: block;
          width: 180px;
          max-width: 100%;
          height: auto;
          object-fit: contain;
          object-position: left center;
        }

        .footer-heading {
          color: #111111;
          font-size: 16px;
          font-weight: 800;
        }

        .contact-footer a {
          transition: color 0.25s ease;
        }

        .contact-footer a:hover {
          color: #0c9aa6;
        }

        .social-icon {
          display: flex;
          width: 43px;
          height: 43px;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          color: white !important;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .social-icon svg {
          width: 22px;
          height: 22px;
        }

        .social-icon:hover {
          transform: translateY(-6px) scale(1.08);
          box-shadow: 0 8px 16px rgba(16, 42, 67, 0.18);
        }

        .instagram {
          background: linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5);
        }

        .facebook {
          background: #1877f2;
        }

        .whatsapp-social {
          background: #25d366;
        }

        .youtube {
          background: #ff0000;
        }

        .footer-bottom {
          margin-top: 35px;
          border-top: 1px solid #d7e7e7;
          padding: 20px 0;
          color: #64748b;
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
            padding: 28px 22px 0;
          }

          .footer-logo {
            width: 160px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-card,
          .social-icon,
          .submit-button {
            transition: none;
          }
        }
      `}</style>
        </section>
    );
}
