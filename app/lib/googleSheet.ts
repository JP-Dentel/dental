// Deployed Google Apps Script Web App URL (no .env required).
// Setup script is saved in docs/google-sheet-apps-script.gs
export const GOOGLE_SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbyYJRZfKnoaPmF9IXYu4LaqbNecrpCnXMYZhnZSk14PBzc_YHojAXSqALoZGPUkI80BRA/exec";

export interface AppointmentSheetPayload {
  source: "Appointment Popup" | "Contact Form";
  bookingFor: "Child" | "Adult";
  parentName?: string;
  patientName: string;
  patientAge?: string;
  phoneNumber: string;
  serviceType: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
}

const DEDUPE_WINDOW_MS = 10_000;
let lastSignature = "";
let lastSentAt = 0;

export function saveAppointmentToSheet(payload: AppointmentSheetPayload): void {
  const endpoint = GOOGLE_SHEET_WEBHOOK_URL.trim();
  if (!endpoint || typeof window === "undefined") return;

  // Prevent duplicate rows from double-clicks or rapid re-submits
  const signature = [
    payload.source,
    payload.bookingFor,
    payload.parentName ?? "",
    payload.patientName,
    payload.patientAge ?? "",
    payload.phoneNumber,
    payload.serviceType,
    payload.preferredDate ?? "",
    payload.preferredTime ?? "",
    payload.notes ?? "",
  ]
    .map((v) => v.trim().toLowerCase())
    .join("|");

  const now = Date.now();
  if (signature === lastSignature && now - lastSentAt < DEDUPE_WINDOW_MS) {
    return;
  }
  lastSignature = signature;
  lastSentAt = now;

  const sheetTab =
    payload.source === "Contact Form" ? "Contact Enquiries" : "Appointments";

  const body = JSON.stringify({
    timestamp: new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    }),
    sheetTab,
    source: payload.source,
    bookingFor: payload.bookingFor,
    parentName: payload.parentName ?? "",
    patientName: payload.patientName,
    patientAge: payload.patientAge ?? "",
    phoneNumber: payload.phoneNumber,
    serviceType: payload.serviceType,
    preferredDate: payload.preferredDate ?? "",
    preferredTime: payload.preferredTime ?? "",
    notes: payload.notes ?? "",
    pageUrl: window.location.href,
  });

  try {
    // Use sendBeacon as primary single-shot delivery (survives tab redirects cleanly).
    // Only fall back to fetch if sendBeacon is unavailable or returns false — NEVER fire both.
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const queued = navigator.sendBeacon(
        endpoint,
        new Blob([body], { type: "text/plain;charset=utf-8" })
      );
      if (queued) return;
    }

    void fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body,
    }).catch(() => {
      // Do not retry non-idempotent POST on opaque/redirect rejection.
    });
  } catch {
    // Never block WhatsApp redirect if sheet logging fails.
  }
}
