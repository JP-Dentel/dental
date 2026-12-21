"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { openAppointmentModal } from "./AppointmentModal";
import { CLINIC_INFO } from "../data/clinic";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=11.110743589059243,78.00452567504671";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.035346661117!2d78.00710058361287!3d11.110743628957145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babd5991136ad13%3A0x17b24edccd9a891e!2sJP%20Dental%20Care!5e0!3m2!1sen!2sin!4v1797402511469!5m2!1sen!2sin";

const contactItems = [
  {
    id: "address",
    title: "Clinic Address",
    subtitle: "JP Dental Care, Paramathi Velur",
    detail: "View our clinic location & directions",
    link: DIRECTIONS_URL,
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

/* Existing Dental Illustrations */

function ContactIllustration({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      {/* Clinic Address */}

      {id === "address" && (
        <>
          <circle cx="90" cy="90" r="80" fill="#E1F4ED" />

          <ellipse
            cx="90"
            cy="163"
            rx="57"
            ry="7"
            fill="#B5DCD0"
          />

          <rect
            x="34"
            y="65"
            width="112"
            height="92"
            rx="10"
            fill="#FFFFFF"
            stroke="#0E8E97"
            strokeWidth="2"
          />

          <path
            d="M27 63V51L90 22L153 51V63Z"
            fill="#92B8A0"
            stroke="#0E8E97"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          <rect
            x="72"
            y="112"
            width="36"
            height="45"
            rx="5"
            fill="#0E8E97"
          />

          <rect
            x="47"
            y="88"
            width="20"
            height="20"
            rx="4"
            fill="#B5EAE2"
          />

          <rect
            x="113"
            y="88"
            width="20"
            height="20"
            rx="4"
            fill="#B5EAE2"
          />

          <circle cx="90" cy="70" r="23" fill="#E1F4ED" />

          <path
            d="M90 58C75 47 66 59 73 73L80 86Q86 93 86 79Q90 70 94 79Q94 93 100 86L107 73C114 59 105 47 90 58Z"
            fill="#FFFFFF"
            stroke="#0E8E97"
            strokeWidth="1.5"
          />

          <path
            d="M143 15C125 15 119 30 127 43L143 62L159 43C167 30 161 15 143 15Z"
            fill="#0E8E97"
          />

          <circle cx="143" cy="31" r="7" fill="#FFFFFF" />
        </>
      )}

      {/* Direct Phone Desk */}

      {id === "phone" && (
        <>
          <circle cx="90" cy="90" r="80" fill="#EFE8F6" />

          <ellipse
            cx="90"
            cy="162"
            rx="49"
            ry="7"
            fill="#D9C9E7"
          />

          <path
            d="M90 48C52 24 29 50 43 86C52 110 56 150 73 150C86 150 78 110 90 110S94 150 107 150C124 150 128 110 137 86C151 50 128 24 90 48Z"
            fill="#FFFFFF"
            stroke="#9D7BB4"
            strokeWidth="2"
          />

          <path
            d="M42 75V56C42 8 138 8 138 56V75"
            fill="none"
            stroke="#9D7BB4"
            strokeWidth="10"
            strokeLinecap="round"
          />

          <rect
            x="32"
            y="59"
            width="23"
            height="43"
            rx="11"
            fill="#9D7BB4"
          />

          <rect
            x="125"
            y="59"
            width="23"
            height="43"
            rx="11"
            fill="#9D7BB4"
          />

          <path
            d="M137 94Q137 120 107 120"
            fill="none"
            stroke="#9D7BB4"
            strokeWidth="5"
          />

          <circle cx="106" cy="120" r="6" fill="#202B49" />

          <ellipse cx="70" cy="72" rx="5" ry="8" fill="#202B49" />
          <ellipse cx="110" cy="72" rx="5" ry="8" fill="#202B49" />
          <ellipse cx="57" cy="87" rx="10" ry="5" fill="#F3B8C5" />
          <ellipse cx="123" cy="87" rx="10" ry="5" fill="#F3B8C5" />

          <path d="M75 88Q90 113 105 88Z" fill="#202B49" />
        </>
      )}

      {/* Quick WhatsApp */}

      {id === "whatsapp" && (
        <>
          <circle cx="90" cy="90" r="80" fill="#E5F0FC" />

          <ellipse
            cx="90"
            cy="163"
            rx="53"
            ry="6"
            fill="#C7DAEF"
          />

          <g transform="rotate(-9 90 90)">

            <rect
              x="49"
              y="14"
              width="80"
              height="148"
              rx="15"
              fill="#FFFFFF"
              stroke="#77A8CF"
              strokeWidth="4"
            />

            <rect
              x="77"
              y="24"
              width="26"
              height="5"
              rx="2.5"
              fill="#77A8CF"
            />

            <rect
              x="56"
              y="38"
              width="66"
              height="104"
              rx="7"
              fill="#E5F0FC"
            />

            <rect
              x="62"
              y="52"
              width="50"
              height="26"
              rx="10"
              fill="#FFFFFF"
            />

            <path d="M69 75L64 88L84 77" fill="#FFFFFF" />

            <circle cx="75" cy="65" r="3" fill="#77A8CF" />
            <circle cx="87" cy="65" r="3" fill="#77A8CF" />
            <circle cx="99" cy="65" r="3" fill="#77A8CF" />

            <rect
              x="75"
              y="97"
              width="41"
              height="27"
              rx="9"
              fill="#92B8A0"
            />

            <path d="M104 120L111 131L93 124" fill="#92B8A0" />

            <path
              d="M95 117C77 105 85 97 95 106C105 97 113 105 95 117"
              fill="#FFFFFF"
            />

            <circle cx="89" cy="151" r="4" fill="#77A8CF" />

          </g>

          <circle
            cx="143"
            cy="47"
            r="28"
            fill="#0E8E97"
            stroke="#FFFFFF"
            strokeWidth="4"
          />

          <path
            d="M132 33Q124 35 132 49Q141 61 153 60Q159 55 150 50L145 53L137 45L140 39Z"
            fill="#FFFFFF"
          />
        </>
      )}

      {/* Working Hours */}

      {id === "hours" && (
        <>
          <circle cx="90" cy="90" r="80" fill="#F9E7EC" />

          <ellipse
            cx="90"
            cy="158"
            rx="56"
            ry="7"
            fill="#EDCDD7"
          />

          <rect
            x="28"
            y="36"
            width="125"
            height="111"
            rx="15"
            fill="#FFFFFF"
            stroke="#D58A9E"
            strokeWidth="2"
          />

          <path
            d="M28 51Q28 36 43 36H138Q153 36 153 51V70H28Z"
            fill="#D58A9E"
          />

          <path
            d="M58 24V51M122 24V51"
            stroke="#9D7BB4"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {[0, 1, 2, 3, 4, 5].map((item) => (
            <rect
              key={item}
              x={45 + (item % 3) * 30}
              y={83 + Math.floor(item / 3) * 25}
              width="19"
              height="16"
              rx="4"
              fill="#F4D7E1"
            />
          ))}

          <circle
            cx="137"
            cy="126"
            r="35"
            fill="#FFFFFF"
            stroke="#D58A9E"
            strokeWidth="4"
          />

          <circle cx="137" cy="126" r="28" fill="#F9E7EC" />

          <path
            d="M137 106V126L151 134"
            fill="none"
            stroke="#202B49"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <circle cx="137" cy="126" r="4" fill="#202B49" />

          <path
            d="M160 14q0 10 10 10q-10 0-10 10q0-10-10-10q10 0 10-10"
            fill="#D58A9E"
          />
        </>
      )}
    </svg>
  );
}

/* Get Today's Date in Indian Standard Time */

function getClinicToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find(
    (part) => part.type === "year"
  )?.value;

  const month = parts.find(
    (part) => part.type === "month"
  )?.value;

  const day = parts.find(
    (part) => part.type === "day"
  )?.value;

  return `${year}-${month}-${day}`;
}

export default function ContactSection() {
  const mapDialogRef = useRef<HTMLDialogElement>(null);
  const [showMap, setShowMap] = useState(false);

  function openMapModal() {
    setShowMap(true);
    mapDialogRef.current?.showModal();
  }

  function closeMapModal() {
    mapDialogRef.current?.close();
  }

  /* Appointment Enquiry */

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();

    const preferredDate = String(
      formData.get("preferredDate") || ""
    ).trim();

    /* Block Past Dates */

    if (preferredDate && preferredDate < getClinicToday()) {
      alert("Please select today or a future date.");
      return;
    }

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

    const whatsappUrl =
      `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
        lines.join("\n")
      )}`;

    const opened = window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    if (!opened) {
      window.location.href = whatsappUrl;
    }

    e.currentTarget.reset();
  };

  return (
    <section
      id="contact-us"
      className="contact-section w-full overflow-hidden pb-0"
    >

      {/* Contact Information */}

      <div className="kids-contact-intro">

        <div className="mx-auto max-w-[1220px] px-6">

          {/* Main Heading */}

          <div
            className="contact-heading w-full text-center"
            style={{
              opacity: 1,
              visibility: "visible",
            }}
          >

            <h2
              className="jp-sec-title contact-main-title"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                maxWidth: "none",
                marginInline: "auto",
                textAlign: "center",
                opacity: 1,
                visibility: "visible",
                color: "#111111",
              }}
            >

              <span
                className="contact-heading-icon"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9z" />
                </svg>
              </span>

              <span className="contact-heading-text">
                We&rsquo;re Here for Your Smile
              </span>

            </h2>

            <p
              className="jp-sec-subtitle mx-auto max-w-3xl text-center"
              style={{
                opacity: 1,
                visibility: "visible",
                textAlign: "center",
              }}
            >
              Have questions or need dental care? Get in touch
              with our friendly team. We are happy to help you.
            </p>

          </div>

          {/* Four Contact Options */}

          <Reveal delayMs={60}>

            <div className="contact-strip">

              {contactItems.map((item) => (

                <div
                  key={item.id}
                  className="contact-strip-col"
                >

                  <div className="contact-strip-illustration">
                    <ContactIllustration id={item.id} />
                  </div>

                  <h3>{item.title}</h3>

                  <p className="strip-sub">
                    {item.subtitle}
                  </p>

                  <p className="strip-detail">
                    {item.detail}
                  </p>

                  {item.id === "address" ? (
                    <button
                      type="button"
                      className="strip-link"
                      onClick={openMapModal}
                    >
                      {item.linkText}
                    </button>
                  ) : item.id === "hours" ? (
                    <button
                      type="button"
                      className="strip-link"
                      onClick={() => openAppointmentModal()}
                    >
                      {item.linkText}
                    </button>
                  ) : (
                    <a
                      href={item.link}
                      target={
                        item.id === "whatsapp"
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        item.id === "whatsapp"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="strip-link"
                    >
                      {item.linkText}
                    </a>
                  )}

                </div>

              ))}

            </div>

            {/* Bottom Wave */}

            <svg
              className="contact-bottom-wave"
              viewBox="0 0 1200 25"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 13Q150 0 300 13T600 13T900 13T1200 13"
                fill="none"
                stroke="#CFE9DF"
                strokeWidth="1.5"
              />
            </svg>

          </Reveal>

        </div>
      </div>

      {/* Google Maps Popup */}

      <dialog
        ref={mapDialogRef}
        className="contact-map-dialog"
        aria-labelledby="contact-map-title"
        onClose={() => setShowMap(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeMapModal();
          }
        }}
      >

        <div className="contact-map-content">

          <div className="contact-map-header">

            <div>
              <h3
                id="contact-map-title"
                className="jp-sec-title"
              >
                📍 Our Clinic Location
              </h3>

              <p>JP Dental Care, Paramathi Velur</p>
            </div>

            <button
              type="button"
              aria-label="Close map"
              className="contact-map-close"
              onClick={closeMapModal}
            >
              ×
            </button>

          </div>

          {showMap && (
            <iframe
              src={MAP_EMBED_URL}
              title="JP Dental Care Google Maps Location"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-map-open"
          >
            Open in Google Maps ↗
          </a>

        </div>

      </dialog>

      {/* Enquiry and Map Section */}

      <div className="mx-auto max-w-[1220px] px-6">

        <Reveal delayMs={100}>

          <div
            id="enquiry"
            className="mt-14 grid items-stretch gap-8 lg:grid-cols-2"
          >

            {/* Appointment Form */}

            <div className="enquiry-panel">

              <div className="mb-6">

                <span className="panel-label">
                  QUICK APPOINTMENT
                </span>

                <h3 className="mt-2.5 text-2xl font-extrabold text-[#111111] md:text-3xl">
                  Book Your Visit
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-slate-600">
                  Share your details below — our dental team will
                  confirm your preferred morning or evening slot.
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                <div>
                  <label htmlFor="name">
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone">
                    Phone Number
                  </label>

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
                    <label htmlFor="service">
                      Service Needed
                    </label>

                    <select
                      id="service"
                      name="service"
                      defaultValue="General Check-up"
                    >

                      <option value="General Check-up">
                        General Check-up &amp; Cleaning
                      </option>

                      <option value="Kids & Pediatric Care">
                        Kids &amp; Pediatric Care
                      </option>

                      <option value="Root Canal & Crowns">
                        Root Canal &amp; Crowns
                      </option>

                      <option value="Braces & Aligners">
                        Braces &amp; Clear Aligners
                      </option>

                      <option value="Dental Implants">
                        Dental Implants
                      </option>

                      <option value="Emergency Toothache">
                        Urgent / Emergency Care
                      </option>

                    </select>
                  </div>

                  {/* Preferred Date */}

                  <div>

                    <label htmlFor="preferredDate">
                      Preferred Date
                    </label>

                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={getClinicToday()}
                      onFocus={(event) => {
                        event.currentTarget.min = getClinicToday();
                      }}
                    />

                  </div>

                </div>

                <button
                  type="submit"
                  className="submit-button"
                >
                  Request Appointment <span>→</span>
                </button>

                <p className="text-center text-xs font-medium text-slate-500">
                  Emergency toothache? Mention
                  &ldquo;Urgent / Emergency Care&rdquo; for
                  same-day priority slots.
                </p>

              </form>

            </div>

            {/* Google Maps Panel */}

            <div className="map-panel">

              <div className="mb-5">

                <span className="panel-label">
                  FIND OUR CLINIC
                </span>

                <h3 className="mt-3 text-2xl font-extrabold text-[#111111] md:text-3xl">
                  Our Clinic Location
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Visit JP Dental Care. We look forward to
                  welcoming you.
                </p>

              </div>

              <div className="map-frame">

                <iframe
                  title="JP Dental Care Clinic Location"
                  src={MAP_EMBED_URL}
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
                  href={DIRECTIONS_URL}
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

      {/* FOOTER */}

      <footer className="contact-footer mt-14">

        <div className="mx-auto grid max-w-[1220px] gap-9 px-6 md:grid-cols-3">

          {/* Footer Logo */}

          <div>

            <div className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 shadow-[0_6px_18px_rgba(5,10,25,0.22)]">

              <Image
                src="/assets/2.webp"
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

            <h4 className="footer-heading">
              Quick Links
            </h4>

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

            <h4 className="footer-heading">
              Connect With Us
            </h4>

            <div
              className="jp-social-group mt-5"
              aria-label="Social media"
            >

              {/* Instagram */}

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="jp-social-link"
              >

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="2.5"
                    y="2.5"
                    width="19"
                    height="19"
                    rx="5.5"
                  />

                  <circle cx="12" cy="12" r="4.2" />

                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>

              </a>

              {/* YouTube */}

              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="jp-social-link"
              >

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="5"
                    width="20"
                    height="14"
                    rx="4"
                  />

                  <polygon
                    points="10,9 16,12 10,15"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>

              </a>

              {/* Facebook */}

              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="jp-social-link"
              >

                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>

              </a>

              {/* WhatsApp */}

              <a
                href="https://wa.me/916381367380"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="jp-social-link jp-whatsapp-link"
              >

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9a8.4 8.4 0 1 1 16.1-3.9Z" />

                  <path d="M8.5 8.2 c0.2 -0.5 0.5 -0.5 0.8 -0.5 h0.4 c0.2 0 0.3 0.1 0.4 0.4 l0.7 1.7 c0.1 0.2 0.1 0.4 -0.1 0.6 l-0.5 0.6 c-0.2 0.2 -0.4 0.1 -0.6 0.4 c0.8 1 1.5 1.8 2.5 2.2 c0.2 0.1 0.3 0.1 0.5 0 l0.7 -0.8 c0.2 -0.2 0.4 -0.2 0.6 -0.1 l1.6 0.8 c0.2 0.1 0.3 0.3 0.3 0.5 c0 0.3 -0.2 1.1 -0.7 1.4 c-0.5 0.4 -1.1 0.5 -1.7 0.3 c-1 -0.3 -2.2 -0.9 -3.3 -1.9 c-1 -1 -1.7 -2 -2 -3 c-0.2 -0.7 -0.1 -1.4 0.3 -2 Z" />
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

      {/* CSS STYLES */}

      <style jsx>{`

        .contact-section {
          background:
            radial-gradient(
              circle at 10% 10%,
              #e1f6f6 0,
              transparent 30%
            ),
            linear-gradient(
              135deg,
              #f5fbfc 0%,
              #edf8fa 50%,
              #f8fcfd 100%
            );
        }

        .kids-contact-intro {
          width: 100%;
          background: #EDF6FC;
          padding: 30px 0 16px;
        }

        /* Main Heading */

        .contact-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 28px;
        }

        .contact-main-title {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          width: 100%;
          max-width: none;
          margin-inline: auto;
          text-align: center;
        }

        .contact-heading-text {
          min-width: 0;
          text-align: center;
        }

        .contact-heading-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          flex: 0 0 48px;
          border-radius: 50%;
          background: #E1F4ED;
          color: #0E8E97;
        }

        .contact-heading-icon svg {
          width: 25px;
          height: 25px;
          display: block;
        }

        /* Four Column Design */

        .contact-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          border: none;
          background: transparent;
          box-shadow: none;
          padding: 0;
        }

        .contact-strip-col {
          display: grid;
          grid-template-rows: auto 52px 54px 58px auto;
          align-items: center;
          justify-items: center;
          text-align: center;
          padding: 5px 0;
          gap: 12px;
          border: none;
          background: transparent;
        }

        .contact-strip-illustration {
          width: clamp(115px, 14vw, 180px);
          aspect-ratio: 1;
          margin: 0 auto 8px;
          transition: transform 0.35s ease;
        }

        .contact-strip-col:hover
        .contact-strip-illustration {
          transform: translateY(-6px);
        }

        .contact-strip-col h3 {
          margin: 0;
          font-family:
            var(--font-heading, var(--font-body, sans-serif));
          font-size: 19px;
          font-weight: 600;
          color: #1C2947;
          line-height: 1.4;
        }

        .strip-sub {
          margin: 0;
          font-family: var(--font-body, sans-serif);
          font-size: 15px;
          font-weight: 600;
          line-height: 1.6;
          color: #1C2947;
        }

        .strip-detail {
          margin: 0;
          font-family: var(--font-body, sans-serif);
          font-size: 14px;
          font-weight: 400;
          line-height: 1.65;
          color: #64748B;
        }

        /* Contact Buttons */

        .strip-link {
          width: 100%;
          min-height: 38px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #D7DDE0;
          border-radius: 999px;
          background: #FFFFFF;
          padding: 8px 15px;
          font-family: var(--font-body, sans-serif);
          font-size: 14px;
          font-weight: 600;
          color: #111111;
          text-decoration: none;
          cursor: pointer;
          transition:
            background-color 0.25s ease,
            color 0.25s ease,
            border-color 0.25s ease,
            transform 0.25s ease;
        }

        .strip-link:hover {
          background: #0E8E97;
          border-color: #0E8E97;
          color: #FFFFFF;
          transform: translateY(-2px);
        }

        .strip-link:focus-visible {
          outline: 2px solid #0E8E97;
          outline-offset: 4px;
        }

        .contact-bottom-wave {
          display: block;
          width: 100%;
          height: 20px;
          margin-top: 22px;
        }

        /* Google Maps Popup */

        .contact-map-dialog {
          position: fixed;
          inset: 0;
          margin: auto;
          width: min(850px, calc(100% - 32px));
          max-width: 850px;
          max-height: calc(100dvh - 32px);
          padding: 0;
          border: none;
          border-radius: 22px;
          background: #FFFFFF;
          overflow: auto;
          box-shadow: 0 20px 60px rgba(28, 41, 71, 0.18);
        }

        .contact-map-dialog::backdrop {
          background: rgba(28, 41, 71, 0.55);
          backdrop-filter: blur(4px);
        }

        .contact-map-content {
          padding: 24px;
        }

        .contact-map-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 18px;
        }

        .contact-map-header h3 {
          font-size: 24px;
          text-align: left;
          margin: 0 0 5px;
        }

        .contact-map-header p {
          font-size: 14px;
          color: #64748B;
        }

        .contact-map-close {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border: none;
          border-radius: 50%;
          background: #EDF5F6;
          color: #202B49;
          font-size: 24px;
          cursor: pointer;
        }

        .contact-map-close:hover {
          background: #CFE9DF;
        }

        .contact-map-content iframe {
          display: block;
          width: 100%;
          height: min(400px, 52dvh);
          border-radius: 14px;
        }

        .contact-map-open {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 16px;
          border-radius: 999px;
          padding: 13px 20px;
          color: #FFFFFF;
          background: #0E8E97;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }

        /* Appointment Form */

        .panel-label {
          display: inline-block;
          color: #648430;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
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
          transition:
            border 0.3s ease,
            box-shadow 0.3s ease;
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
          background: linear-gradient(
            135deg,
            #e8622c,
            #d94f1c
          );
          padding: 15px;
          color: white;
          font-size: 14px;
          font-weight: 800;
          box-shadow: 0 8px 18px rgba(217, 79, 28, 0.25);
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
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

        /* =====================================
           FOOTER
        ===================================== */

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

        /* UPDATED SOCIAL MEDIA ICONS */

        .contact-footer a.jp-social-link {
          background: #1C2947;
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow: 0 4px 12px rgba(5, 10, 25, 0.26);
          cursor: pointer;
          transition:
            background-color 0.3s ease,
            border-color 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* ORANGE HOVER EFFECT */

        .contact-footer a.jp-social-link:hover,
        .contact-footer a.jp-social-link:focus-visible {
          background: #E8622C !important;
          border-color: #E8622C !important;
          color: #FFFFFF !important;
          transform: translateY(-3px);
          box-shadow: 0 6px 15px rgba(232, 98, 44, 0.35);
        }

        /* Keep Icons White */

        .contact-footer a.jp-social-link svg {
          color: #FFFFFF;
        }

        /* Footer Heading */

        .footer-heading {
          color: #FFFFFF;
          font-family:
            var(--font-heading, var(--font-body, sans-serif));
          font-size: 18px;
          font-weight: 600;
          letter-spacing: 0;
        }

        .contact-footer p,
        .contact-footer .text-slate-600 {
          color: rgba(255, 255, 255, 0.78);
        }

        /* Quick Links */

        .contact-footer a {
          color: rgba(255, 255, 255, 0.82);
          transition:
            color 0.25s ease,
            background-color 0.25s ease;
        }

        .contact-footer a:hover {
          color: #c9df96;
        }

        /* Copyright */

        .footer-bottom {
          margin-top: 35px;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
          padding: 20px 0;
          color: rgba(255, 255, 255, 0.68);
          text-align: center;
          font-size: 12px;
        }

        /* Laptop Responsive */

        @media (min-width: 1025px)
        and (max-height: 800px) {

          .kids-contact-intro {
            padding-top: 20px;
          }

          .contact-heading {
            margin-bottom: 18px;
          }

          .contact-strip-illustration {
            width: 145px;
          }

          .contact-strip-col {
            gap: 8px;
          }

          .contact-bottom-wave {
            margin-top: 14px;
          }
        }

        /* Tablet Responsive */

        @media (max-width: 1024px) {

          .contact-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px 24px;
          }

          .contact-strip-illustration {
            width: 150px;
          }

          .contact-strip-col {
            grid-template-rows: auto 40px 50px 50px auto;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 600px) {

          .kids-contact-intro {
            padding: 24px 0 12px;
          }

          .contact-main-title {
            gap: 9px;
          }

          .contact-heading-icon {
            width: 34px;
            height: 34px;
            flex-basis: 34px;
          }

          .contact-heading-icon svg {
            width: 18px;
            height: 18px;
          }

          .contact-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 28px 14px;
          }

          .contact-strip-illustration {
            width: 105px;
          }

          .contact-strip-col {
            gap: 8px;
            grid-template-rows: auto 44px 65px 65px auto;
          }

          .contact-strip-col h3 {
            font-size: 16px;
          }

          .strip-sub {
            font-size: 12px;
          }

          .strip-detail {
            font-size: 12px;
          }

          .strip-link {
            padding: 8px 4px;
            font-size: 12px;
          }

          .contact-map-content {
            padding: 16px;
          }

          .contact-map-header h3 {
            font-size: 20px;
          }
        }

        @media (max-width: 360px) {

          .contact-strip {
            grid-template-columns: 1fr;
          }

          .contact-strip-col {
            grid-template-rows: repeat(5, auto);
          }

          .contact-strip-illustration {
            width: 140px;
          }

          .strip-link {
            max-width: 240px;
          }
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

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {

          .contact-strip-illustration,
          .strip-link,
          .submit-button,
          .contact-footer a.jp-social-link {
            transition: none;
          }

          .contact-strip-col:hover
          .contact-strip-illustration,
          .strip-link:hover,
          .contact-footer a.jp-social-link:hover,
          .contact-footer a.jp-social-link:focus-visible {
            transform: none;
          }
        }

      `}</style>

    </section>
  );
}