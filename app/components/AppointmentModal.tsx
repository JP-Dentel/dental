"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CLINIC_INFO } from "../data/clinic";
import { saveAppointmentToSheet } from "../lib/googleSheet";

const APPOINTMENT_EVENT = "jp-open-appointment";

const ADULT_SERVICE_KEYWORDS = [
  "root canal",
  "crown",
  "bridge",
  "implant",
  "denture",
  "aligner",
  "smile makeover",
  "cosmetic",
  "restorative dentistry",
  "general & preventive",
];

const BASE_SERVICE_OPTIONS = [
  "Tooth Cleaning",
  "Fluoride Treatment",
  "Cavity Filling",
  "Braces & Aligners",
  "First Visit",
  "Emergency Care",
  "General Check-up",
  "Root Canal Treatment",
  "Crowns & Bridges",
  "Dental Implants",
];

const TIME_SLOTS = [
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
];

export function openAppointmentModal(defaultService?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<{ serviceName?: string }>(APPOINTMENT_EVENT, {
      detail: { serviceName: defaultService },
    })
  );
}

interface FormState {
  bookingFor: "Child" | "Adult";
  parentName: string;
  childName: string;
  childAge: string;
  phoneNumber: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  bookingFor: "Child",
  parentName: "",
  childName: "",
  childAge: "",
  phoneNumber: "",
  serviceType: "",
  preferredDate: "",
  preferredTime: "",
  notes: "",
};

function formatDisplayDate(isoDate: string) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export default function AppointmentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappRedirectUrl, setWhatsappRedirectUrl] = useState<string>("");
  const [customService, setCustomService] = useState<string | null>(null);
  const [todayIso, setTodayIso] = useState<string>("");
  const [form, setForm] = useState<FormState>(INITIAL_FORM);

  const serviceOptions = useMemo(() => {
    if (customService && !BASE_SERVICE_OPTIONS.includes(customService)) {
      return [customService, ...BASE_SERVICE_OPTIONS];
    }
    return BASE_SERVICE_OPTIONS;
  }, [customService]);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ serviceName?: string }>).detail;
      const incomingService = detail?.serviceName?.trim() || "";
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, "0");
      const d = String(now.getDate()).padStart(2, "0");
      const incomingLower = incomingService.toLowerCase();
      const defaultBookingFor: "Child" | "Adult" = ADULT_SERVICE_KEYWORDS.some(
        (kw) => incomingLower.includes(kw)
      )
        ? "Adult"
        : "Child";
      setTodayIso(`${y}-${m}-${d}`);
      setCustomService(incomingService || null);
      setForm({
        ...INITIAL_FORM,
        bookingFor: defaultBookingFor,
        serviceType: incomingService,
      });
      setWhatsappRedirectUrl("");
      setSubmitted(false);
      setIsOpen(true);
    };

    window.addEventListener(APPOINTMENT_EVENT, handleOpen);
    return () => window.removeEventListener(APPOINTMENT_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitted) return;

    const isChild = form.bookingFor === "Child";
    const formattedDate = formatDisplayDate(form.preferredDate);

    // 1. Store booking in Google Sheet (non-blocking with keepalive)
    saveAppointmentToSheet({
      source: "Appointment Popup",
      bookingFor: form.bookingFor,
      parentName: isChild ? form.parentName.trim() : "",
      patientName: isChild ? form.childName.trim() : form.parentName.trim(),
      patientAge: form.childAge.trim(),
      phoneNumber: form.phoneNumber.trim(),
      serviceType: form.serviceType,
      preferredDate: formattedDate,
      preferredTime: form.preferredTime,
      notes: form.notes.trim(),
    });

    // 2. Build pre-filled WhatsApp message & open immediately
    const lines = [
      `Hello ${CLINIC_INFO.name}, I would like to book a dental appointment:`,
      "",
      `• Booking For: ${form.bookingFor}`,
      ...(isChild
        ? [
            `• Parent Name: ${form.parentName.trim()}`,
            `• Child Name: ${form.childName.trim()}`,
            `• Child Age: ${form.childAge.trim()}`,
          ]
        : [
            `• Patient Name: ${form.parentName.trim()}`,
            ...(form.childAge.trim()
              ? [`• Age: ${form.childAge.trim()}`]
              : []),
          ]),
      `• Phone Number: ${form.phoneNumber.trim()}`,
      `• Service Type: ${form.serviceType}`,
      `• Preferred Date: ${formattedDate}`,
      `• Preferred Time: ${form.preferredTime}`,
    ];

    if (form.notes.trim()) {
      lines.push(`• Notes: ${form.notes.trim()}`);
    }

    const url = `${CLINIC_INFO.whatsappHref}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    setWhatsappRedirectUrl(url);
    setSubmitted(true);

    // Note: window.open(..., "noopener") always returns null per HTML spec,
    // which previously triggered the same-tab fallback and opened WhatsApp twice.
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-10000 flex items-center justify-center bg-[#1C2947]/55 px-4 py-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="jp-appointment-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="relative w-full max-w-185 max-h-[94vh] overflow-y-auto rounded-3xl border border-[#7030a0]/20 bg-white px-6 py-5 shadow-[0_28px_70px_rgba(28,41,71,0.28)] sm:px-8 sm:py-6">
        {/* Top Orange-Violet Accent Bar */}
        <div
          className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#ee6c13] via-[#9c32a8] to-[#7030a0]"
          aria-hidden="true"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close appointment popup"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f4f7fb] text-lg font-semibold text-[#4f647a] transition hover:bg-[#f2edff] hover:text-[#7030a0]"
        >
          ×
        </button>

        {/* Modal Header */}
        <div className="mb-4 pr-10 pt-1 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#fdf0ea] to-[#f2edff] px-3 py-1 text-[11px] font-bold tracking-wide text-[#7030a0]">
              <span aria-hidden="true">📅</span>
              <span>JP DENTAL CARE</span>
            </div>
            <h2
              id="jp-appointment-modal-title"
              className="mt-1.5 text-[22px] font-bold leading-tight text-[#111111]"
            >
              Book Dental Appointment
            </h2>
          </div>
          <p className="text-[13px] font-medium text-[#4b5563] sm:text-right">
            Clinic Timings: <strong className="text-[#7030a0]">{CLINIC_INFO.timingsShort}</strong>
          </p>
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-[#7030a0]/20 bg-linear-to-br from-[#ffffff] via-[#fdf7f2] to-[#f6f1ff] p-5 text-center">
            <div className="mx-auto mb-3 flex h-13 w-13 items-center justify-center rounded-2xl bg-linear-to-br from-[#ee6c13] to-[#7030a0] text-white shadow-md">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#111111]">
              Redirecting to WhatsApp ({CLINIC_INFO.phone})
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-6 text-[#4b5563]">
              Thank you, <strong className="text-[#111111]">{form.parentName}</strong>! Your
              enquiry{form.bookingFor === "Child" && form.childName ? (
                <>
                  {" "}for <strong className="text-[#111111]">{form.childName}</strong>
                </>
              ) : null}{" "}
              (<strong className="text-[#7030a0]">{form.serviceType}</strong>) has been saved
              and is ready to send on WhatsApp.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#7030a0]/15 bg-white/95 p-3.5 text-left text-[12.5px] sm:grid-cols-3">
              <div>
                <span className="block text-[#6b7280]">Phone Number</span>
                <strong className="text-[#111111]">{form.phoneNumber}</strong>
              </div>
              <div>
                <span className="block text-[#6b7280]">Preferred Date</span>
                <strong className="text-[#111111]">
                  {formatDisplayDate(form.preferredDate)}
                </strong>
              </div>
              <div>
                <span className="block text-[#6b7280]">Preferred Time</span>
                <strong className="text-[#111111]">{form.preferredTime}</strong>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              {whatsappRedirectUrl && (
                <a
                  href={whatsappRedirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#ee6c13] via-[#9c32a8] to-[#7030a0] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-105"
                >
                  <span>Send on WhatsApp</span>
                  <span aria-hidden="true">→</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 cursor-pointer rounded-full border border-[#1C2947]/15 bg-white px-6 py-3 text-sm font-bold text-[#1C2947] transition hover:bg-[#f8fafc]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Booking For Toggle: Child vs Adult */}
            <div className="flex items-center gap-2 rounded-xl bg-[#f4f7fb] p-1">
              {(["Child", "Adult"] as const).map((type) => {
                const active = form.bookingFor === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => updateField("bookingFor", type)}
                    className={`flex-1 cursor-pointer rounded-lg py-2 text-[13px] font-bold transition ${
                      active
                        ? "bg-white text-[#7030a0] shadow-sm"
                        : "text-[#4b5563] hover:text-[#111111]"
                    }`}
                  >
                    {type === "Child" ? "For Child" : "For Adult"}
                  </button>
                );
              })}
            </div>

            {/* Row 1: Parent/Patient Name + Phone Number */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="appt-parent-name"
                  className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7030a0"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span>
                    {form.bookingFor === "Child" ? "Parent Name" : "Patient Name"}{" "}
                    <span className="text-[#ee6c13]">*</span>
                  </span>
                </label>
                <input
                  id="appt-parent-name"
                  type="text"
                  required
                  value={form.parentName}
                  onChange={(e) => updateField("parentName", e.target.value)}
                  placeholder={
                    form.bookingFor === "Child"
                      ? "Enter parent's full name"
                      : "Enter patient's full name"
                  }
                  className="w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2.5 text-[14px] text-[#111111] placeholder:text-[#94a3b8] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="appt-phone"
                  className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ee6c13"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9z" />
                  </svg>
                  <span>
                    Phone Number <span className="text-[#ee6c13]">*</span>
                  </span>
                </label>
                <input
                  id="appt-phone"
                  type="tel"
                  required
                  value={form.phoneNumber}
                  onChange={(e) => updateField("phoneNumber", e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2.5 text-[14px] text-[#111111] placeholder:text-[#94a3b8] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15"
                />
              </div>
            </div>

            {/* Row 2: Child Name + Age (for Child) or Age (for Adult) */}
            {form.bookingFor === "Child" ? (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[1fr_180px]">
                <div>
                  <label
                    htmlFor="appt-child-name"
                    className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#7030a0"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="6" r="2.5" />
                      <path d="M9 12h6l1 5h-2v4h-4v-4H8l1-5z" />
                    </svg>
                    <span>
                      Child Name <span className="text-[#ee6c13]">*</span>
                    </span>
                  </label>
                  <input
                    id="appt-child-name"
                    type="text"
                    required
                    value={form.childName}
                    onChange={(e) => updateField("childName", e.target.value)}
                    placeholder="Child's name"
                    className="w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2.5 text-[14px] text-[#111111] placeholder:text-[#94a3b8] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="appt-child-age"
                    className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ee6c13"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M4 20h16v-5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v5z" />
                      <path d="M8 13V9M12 13V9M16 13V9" />
                      <path d="M8 6.5v.5M12 6.5v.5M16 6.5v.5" />
                    </svg>
                    <span>
                      Child Age <span className="text-[#ee6c13]">*</span>
                    </span>
                  </label>
                  <input
                    id="appt-child-age"
                    type="number"
                    min={1}
                    max={18}
                    required
                    value={form.childAge}
                    onChange={(e) => updateField("childAge", e.target.value)}
                    placeholder="Age"
                    className="w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2.5 text-[14px] text-[#111111] placeholder:text-[#94a3b8] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="appt-child-age"
                  className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ee6c13"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M4 20h16v-5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v5z" />
                    <path d="M8 13V9M12 13V9M16 13V9" />
                  </svg>
                  <span>Age (Optional)</span>
                </label>
                <input
                  id="appt-child-age"
                  type="number"
                  min={1}
                  max={110}
                  value={form.childAge}
                  onChange={(e) => updateField("childAge", e.target.value)}
                  placeholder="Patient age"
                  className="w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2.5 text-[14px] text-[#111111] placeholder:text-[#94a3b8] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15"
                />
              </div>
            )}

            {/* Row 3: Service Type + Preferred Date + Preferred Time (9 AM to 6 PM) */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="appt-service"
                  className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7030a0"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M7 4c-2.5 0-4 2-4 4.5 0 3 1.5 5 2 8.5.4 2.5 1.3 4 2.3 4s1.5-2.2 2.2-4.2c.5-1.5 1.1-2.3 2.5-2.3s2 .8 2.5 2.3c.7 2 1.2 4.2 2.2 4.2s1.9-1.5 2.3-4c.5-3.5 2-5.5 2-8.5C21 6 19.5 4 17 4c-1.8 0-3 .9-5 .9S8.8 4 7 4z" />
                  </svg>
                  <span>
                    Service Type <span className="text-[#ee6c13]">*</span>
                  </span>
                </label>
                <select
                  id="appt-service"
                  required
                  value={form.serviceType}
                  onChange={(e) => updateField("serviceType", e.target.value)}
                  className={`w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2.5 text-[14px] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15 ${
                    form.serviceType ? "text-[#111111]" : "text-[#64748b]"
                  }`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="appt-date"
                  className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ee6c13"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
                    <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
                  </svg>
                  <span>
                    Preferred Date <span className="text-[#ee6c13]">*</span>
                  </span>
                </label>
                <input
                  id="appt-date"
                  type="date"
                  min={todayIso}
                  required
                  value={form.preferredDate}
                  onChange={(e) => updateField("preferredDate", e.target.value)}
                  className={`w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2.5 text-[14px] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15 ${
                    form.preferredDate ? "text-[#111111]" : "text-[#64748b]"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="appt-time"
                  className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7030a0"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span>
                    Preferred Time <span className="text-[#ee6c13]">*</span>
                  </span>
                </label>
                <select
                  id="appt-time"
                  required
                  value={form.preferredTime}
                  onChange={(e) => updateField("preferredTime", e.target.value)}
                  className={`w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2.5 text-[14px] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15 ${
                    form.preferredTime ? "text-[#111111]" : "text-[#64748b]"
                  }`}
                >
                  <option value="" disabled>
                    Select time
                  </option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 4: Notes (Optional) */}
            <div>
              <label
                htmlFor="appt-notes"
                className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-[#111111]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ee6c13"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M8 13h8M8 17h5" />
                </svg>
                <span>Notes (Optional)</span>
              </label>
              <textarea
                id="appt-notes"
                rows={2}
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Any special concerns or requests..."
                className="w-full rounded-xl border border-[#cbd5e1] bg-[#fcfdff] px-3.5 py-2 text-[14px] text-[#111111] placeholder:text-[#94a3b8] outline-none transition focus:border-[#7030a0] focus:bg-white focus:ring-2 focus:ring-[#7030a0]/15"
              />
            </div>

            {/* Confirm Appointment Button (Orange & Violet Theme) */}
            <button
              type="submit"
              className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#ee6c13] via-[#a335a6] to-[#7030a0] px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(112,48,160,0.3)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5"
                aria-hidden="true"
              >
                <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
                <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
                <path d="M9.5 15l1.8 1.8L15 13" />
              </svg>
              <span>Confirm Appointment</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
