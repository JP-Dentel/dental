// Paste your deployed Google Apps Script Web App URL here (no .env required).
// Example: "https://script.google.com/macros/s/AKfycb.../exec"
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

export function saveAppointmentToSheet(payload: AppointmentSheetPayload): void {
  const endpoint = GOOGLE_SHEET_WEBHOOK_URL.trim();
  if (!endpoint || typeof window === "undefined") return;

  const body = JSON.stringify({
    timestamp: new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    }),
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
    // Use text/plain + no-cors + keepalive so Google Apps Script accepts POST
    // without a CORS preflight and completes even while WhatsApp opens immediately.
    fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body,
    }).catch(() => {
      if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        navigator.sendBeacon(
          endpoint,
          new Blob([body], { type: "text/plain;charset=utf-8" })
        );
      }
    });
  } catch {
    // Never block WhatsApp redirect if sheet logging fails.
  }
}
