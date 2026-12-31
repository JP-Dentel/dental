/**
 * JP Dental Care — Google Sheets + Gmail + Auto Google Calendar Logger
 *
 * Tab 1: "All"                <- Combined log of ALL submissions (Popup + Contact Form)
 * Tab 2: "Appointments"       <- Book Dental Appointment popup only
 * Tab 3: "Contact Enquiries"  <- Contact / Quick Appointment form only
 *
 * How Calendar Sync Works (Smart Hybrid):
 * - If CLINIC_EMAIL is your own Gmail OR the clinic owner shared their Google Calendar
 *   with your Apps Script Gmail ("Make changes to events"), events are AUTOMATICALLY
 *   added straight to their Google Calendar (0 clicks) with a 30-min reminder!
 * - If CLINIC_EMAIL has NOT shared their calendar yet, it automatically falls back to
 *   attaching an .ics Calendar Invite + 1-click "+ Add to Google Calendar" button in Gmail
 *   (without cluttering your personal calendar).
 *
 * Setup / Update Steps:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Replace ALL code in Code.gs with this script and click Save (Ctrl+S).
 * 3. Select "testEmailAndCalendar" in the top dropdown and click Run -> Review permissions ->
 *    Advanced -> Go to ... -> Allow (grants Sheets + Mail + Calendar permissions).
 * 4. Click Deploy -> Manage deployments -> Edit (pencil) -> Version: "New version" -> Deploy.
 *    (Keeps the exact same /exec Web App URL — no website redeploy needed!)
 */

// ==========================================
// CONFIGURATION (Change email here later)
// ==========================================
const CLINIC_EMAIL = "parthipann3@gmail.com";
const CLINIC_NAME = "JP Dental Care";
const CLINIC_LOCATION =
  "JP Dental Care, Sakthi Nagar St, Paramathi, Velur, Tamil Nadu 638182";
const APPOINTMENT_DURATION_MINUTES = 30;
const CALENDAR_REMINDER_MINUTES = 30;

const ALL_TAB = "All";
const APPOINTMENTS_TAB = "Appointments";
const CONTACT_TAB = "Contact Enquiries";

const APPOINTMENT_HEADERS = [
  "Timestamp (IST)",
  "Source",
  "Booking For",
  "Parent Name",
  "Patient Name",
  "Age",
  "Phone Number",
  "Service Type",
  "Preferred Date",
  "Preferred Time",
  "Notes",
  "Page URL",
];

const CONTACT_HEADERS = [
  "Timestamp (IST)",
  "Name",
  "Phone Number",
  "Service Needed",
  "Preferred Date",
  "Page URL",
];

// ==========================================
// GOOGLE SHEETS HELPERS
// ==========================================

function safeSheetText(value) {
  const str = String(value == null ? "" : value).trim();
  if (!str) return "";
  // Prevent Google Sheets from treating "+91 ..." or "=..." as a formula (#ERROR!)
  if (/^[=+\-@]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getOrCreateSheet(ss, tabName, headers, renameFirstSheetIfDefault) {
  let sheet = ss.getSheetByName(tabName);

  if (!sheet && renameFirstSheetIfDefault) {
    const first = ss.getSheets()[0];
    if (first && first.getName() === "Sheet1") {
      first.setName(tabName);
      sheet = first;
    }
  }

  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

// ==========================================
// DATE / TIME / CALENDAR HELPERS
// ==========================================

function pad2(n) {
  return String(n).padStart(2, "0");
}

function parseDateParts(dateStr) {
  if (!dateStr) return null;
  const trimmed = String(dateStr).trim();

  // Matches DD-MM-YYYY or DD/MM/YYYY
  let m = /^(\d{2})[-/](\d{2})[-/](\d{4})$/.exec(trimmed);
  if (m) {
    return {
      day: Number(m[1]),
      month: Number(m[2]),
      year: Number(m[3]),
    };
  }

  // Matches YYYY-MM-DD
  m = /^(\d{4})[-/](\d{2})[-/](\d{2})$/.exec(trimmed);
  if (m) {
    return {
      year: Number(m[1]),
      month: Number(m[2]),
      day: Number(m[3]),
    };
  }

  return null;
}

function parseTimeParts(timeStr) {
  if (!timeStr) return null;
  const trimmed = String(timeStr).trim();

  // Matches "9:30 AM", "10:00 PM", "10:00", "14:30"
  const m = /^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i.exec(trimmed);
  if (!m) return null;

  let hours = Number(m[1]);
  const minutes = Number(m[2]);
  const meridiem = m[3] ? m[3].toUpperCase() : "";

  if (meridiem === "PM" && hours < 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return { hours, minutes };
}

function formatUtcStamp(dateObj) {
  return (
    dateObj.getUTCFullYear() +
    pad2(dateObj.getUTCMonth() + 1) +
    pad2(dateObj.getUTCDate()) +
    "T" +
    pad2(dateObj.getUTCHours()) +
    pad2(dateObj.getUTCMinutes()) +
    pad2(dateObj.getUTCSeconds()) +
    "Z"
  );
}

function escapeIcsText(text) {
  return String(text || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeWhatsAppDigits(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 10) return "91" + digits;
  return digits;
}

/**
 * Resolves start/end Date objects in exact IST (UTC+05:30).
 */
function resolveEventTiming(preferredDate, preferredTime) {
  const dateParts = parseDateParts(preferredDate);
  if (!dateParts) return null;

  const timeParts = parseTimeParts(preferredTime);
  const istOffsetMs = (5 * 60 + 30) * 60 * 1000;

  if (timeParts) {
    const startUtcMs =
      Date.UTC(
        dateParts.year,
        dateParts.month - 1,
        dateParts.day,
        timeParts.hours,
        timeParts.minutes,
        0
      ) - istOffsetMs;
    const endUtcMs = startUtcMs + APPOINTMENT_DURATION_MINUTES * 60 * 1000;

    return {
      isAllDay: false,
      dateParts,
      startDate: new Date(startUtcMs),
      endDate: new Date(endUtcMs),
    };
  }

  return {
    isAllDay: true,
    dateParts,
    startDate: new Date(
      Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day, 0, 0, 0) -
        istOffsetMs
    ),
    endDate: new Date(
      Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day + 1, 0, 0, 0) -
        istOffsetMs
    ),
  };
}

/**
 * Tries to insert the appointment directly onto CLINIC_EMAIL's Google Calendar.
 * Succeeds automatically when CLINIC_EMAIL is the script owner OR has shared their
 * calendar with "Make changes to events" permission.
 */
function tryCreateDirectCalendarEvent(summary, description, timing) {
  if (!timing) {
    return { createdDirectly: false, status: "no_date" };
  }

  let targetCalendar = CalendarApp.getCalendarById(CLINIC_EMAIL);

  if (!targetCalendar) {
    try {
      const activeEmail = Session.getEffectiveUser().getEmail();
      if (
        activeEmail &&
        activeEmail.toLowerCase() === CLINIC_EMAIL.toLowerCase()
      ) {
        targetCalendar = CalendarApp.getDefaultCalendar();
      }
    } catch (e) {
      // Ignore
    }
  }

  if (!targetCalendar) {
    return { createdDirectly: false, status: "ics_invite_fallback" };
  }

  try {
    let event;
    if (timing.isAllDay) {
      // Use local noon Date to guarantee exact calendar day regardless of script timezone
      const allDayDate = new Date(
        timing.dateParts.year,
        timing.dateParts.month - 1,
        timing.dateParts.day
      );
      event = targetCalendar.createAllDayEvent(summary, allDayDate, {
        location: CLINIC_LOCATION,
        description: description,
      });
    } else {
      event = targetCalendar.createEvent(
        summary,
        timing.startDate,
        timing.endDate,
        {
          location: CLINIC_LOCATION,
          description: description,
        }
      );
      event.addPopupReminder(CALENDAR_REMINDER_MINUTES);
    }

    return {
      createdDirectly: true,
      status: "created_directly",
      eventId: event.getId(),
    };
  } catch (err) {
    // If calendar is read-only or not editable, safely fall back to .ics invite
    Logger.log("Direct CalendarApp fallback: " + err);
    return {
      createdDirectly: false,
      status: "ics_invite_fallback (" + String(err) + ")",
    };
  }
}

/**
 * Builds an RFC-5545 .ics calendar invite and a 1-click Google Calendar link.
 */
function buildCalendarInvite(summary, description, timing) {
  if (!timing) return null;

  const nowStamp = formatUtcStamp(new Date());
  const uid =
    "jpdental-" +
    Date.now() +
    "-" +
    Math.floor(Math.random() * 100000) +
    "@jpdentalcare.in";

  let dtStartLine = "";
  let dtEndLine = "";
  let gcalDates = "";

  if (!timing.isAllDay) {
    const startStamp = formatUtcStamp(timing.startDate);
    const endStamp = formatUtcStamp(timing.endDate);
    dtStartLine = "DTSTART:" + startStamp;
    dtEndLine = "DTEND:" + endStamp;
    gcalDates = startStamp + "/" + endStamp;
  } else {
    const dp = timing.dateParts;
    const startDate = dp.year + pad2(dp.month) + pad2(dp.day);
    const nextDay = new Date(Date.UTC(dp.year, dp.month - 1, dp.day + 1));
    const endDate =
      nextDay.getUTCFullYear() +
      pad2(nextDay.getUTCMonth() + 1) +
      pad2(nextDay.getUTCDate());
    dtStartLine = "DTSTART;VALUE=DATE:" + startDate;
    dtEndLine = "DTEND;VALUE=DATE:" + endDate;
    gcalDates = startDate + "/" + endDate;
  }

  let organizerEmail = CLINIC_EMAIL;
  try {
    const activeEmail = Session.getEffectiveUser().getEmail();
    if (activeEmail) organizerEmail = activeEmail;
  } catch (e) {
    // Fallback
  }

  const icsLines = [
    "BEGIN:VCALENDAR",
    "PRODID:-//JP Dental Care//Appointment Booking//EN",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    "UID:" + uid,
    "DTSTAMP:" + nowStamp,
    dtStartLine,
    dtEndLine,
    "SUMMARY:" + escapeIcsText(summary),
    "DESCRIPTION:" + escapeIcsText(description),
    "LOCATION:" + escapeIcsText(CLINIC_LOCATION),
    "ORGANIZER;CN=" + escapeIcsText(CLINIC_NAME) + ":mailto:" + organizerEmail,
    "ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:" +
      CLINIC_EMAIL,
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "BEGIN:VALARM",
    "TRIGGER:-PT" + CALENDAR_REMINDER_MINUTES + "M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Upcoming dental appointment reminder",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = Utilities.newBlob(
    icsLines.join("\r\n"),
    "text/calendar",
    "appointment-invite.ics"
  );

  const gcalUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent(summary) +
    "&dates=" +
    encodeURIComponent(gcalDates) +
    "&details=" +
    encodeURIComponent(description) +
    "&location=" +
    encodeURIComponent(CLINIC_LOCATION);

  return { blob, gcalUrl };
}

// ==========================================
// CALENDAR + GMAIL NOTIFICATION ORCHESTRATOR
// ==========================================

function notifyClinicAndSchedule(data, timestamp, isContactForm) {
  const patientName = data.patientName || data.name || "Patient";
  const parentName = data.parentName || "";
  const service = data.serviceType || "Dental Consultation";
  const phone = data.phoneNumber || "";
  const preferredDate = data.preferredDate || "";
  const preferredTime = data.preferredTime || "";
  const bookingFor = data.bookingFor || "";
  const age = data.patientAge || "";
  const notes = data.notes || "";
  const pageUrl = data.pageUrl || "";

  const heading = isContactForm
    ? "New Contact Form Enquiry"
    : "New Dental Appointment Request";

  const subjectDate = preferredDate
    ? " (" + preferredDate + (preferredTime ? " at " + preferredTime : "") + ")"
    : "";
  const subject =
    (isContactForm ? "New Enquiry: " : "New Appointment: ") +
    patientName +
    " — " +
    service +
    subjectDate;

  const summary =
    (isContactForm ? "Dental Enquiry: " : "Dental Appointment: ") +
    patientName +
    " (" +
    service +
    ")";

  const detailLines = [
    "Clinic: " + CLINIC_NAME,
    "Source: " + (isContactForm ? "Contact Form" : "Appointment Popup"),
    !isContactForm && bookingFor ? "Booking For: " + bookingFor : "",
    !isContactForm && parentName ? "Parent Name: " + parentName : "",
    "Patient Name: " + patientName,
    age ? "Age: " + age : "",
    "Phone: " + phone,
    "Service: " + service,
    preferredDate ? "Preferred Date: " + preferredDate : "",
    preferredTime ? "Preferred Time: " + preferredTime : "",
    notes ? "Notes: " + notes : "",
    "Submitted At (IST): " + timestamp,
    pageUrl ? "Page: " + pageUrl : "",
  ].filter(Boolean);

  const description = detailLines.join("\n");
  const timing = resolveEventTiming(preferredDate, preferredTime);

  // 1. Try direct Google Calendar auto-creation first
  let calendarResult = { createdDirectly: false, status: "no_date" };
  try {
    calendarResult = tryCreateDirectCalendarEvent(summary, description, timing);
  } catch (calErr) {
    calendarResult = {
      createdDirectly: false,
      status: "error: " + String(calErr),
    };
    Logger.log("Calendar error: " + calErr);
  }

  // 2. Build fallback .ics invite only if direct calendar insert didn't run
  const invite =
    timing && !calendarResult.createdDirectly
      ? buildCalendarInvite(summary, description, timing)
      : null;

  // 3. Send formatted HTML Gmail notification
  let emailStatus = "skipped";
  if (CLINIC_EMAIL) {
    try {
      const rows = [
        ["Source", isContactForm ? "Contact Form" : "Appointment Popup"],
        !isContactForm && bookingFor ? ["Booking For", bookingFor] : null,
        !isContactForm && parentName ? ["Parent Name", parentName] : null,
        ["Patient Name", patientName],
        age ? ["Age", age] : null,
        ["Phone Number", phone],
        ["Service", service],
        preferredDate ? ["Preferred Date", preferredDate] : null,
        preferredTime ? ["Preferred Time", preferredTime] : null,
        notes ? ["Notes", notes] : null,
        ["Submitted (IST)", timestamp],
      ].filter(Boolean);

      const tableHtml = rows
        .map(function (row) {
          return (
            '<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:700;color:#14213D;width:160px;">' +
            escapeHtml(row[0]) +
            '</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#374151;">' +
            escapeHtml(row[1]) +
            "</td></tr>"
          );
        })
        .join("");

      const waDigits = normalizeWhatsAppDigits(phone);
      const waReplyUrl = waDigits
        ? "https://wa.me/" +
          waDigits +
          "?text=" +
          encodeURIComponent(
            "Hello " +
              (parentName || patientName) +
              ", thank you for contacting " +
              CLINIC_NAME +
              ". We received your request for " +
              service +
              (preferredDate ? " on " + preferredDate : "") +
              (preferredTime ? " at " + preferredTime : "") +
              "."
          )
        : "";

      const calendarBannerHtml = calendarResult.createdDirectly
        ? '<div style="margin:0 0 14px;padding:10px 14px;border-radius:8px;background:#eef5e4;color:#263814;font-size:13px;font-weight:700;">✅ Automatically added to Google Calendar</div>'
        : "";

      const htmlBody =
        '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#111827;">' +
        '<div style="background:#14213D;color:#ffffff;padding:18px 22px;border-radius:12px 12px 0 0;">' +
        '<div style="font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#74E8C4;font-weight:700;">' +
        escapeHtml(CLINIC_NAME) +
        "</div>" +
        '<h2 style="margin:6px 0 0;font-size:20px;">' +
        escapeHtml(heading) +
        "</h2></div>" +
        '<div style="border:1px solid #e5e7eb;border-top:none;border-radius:0 0 12px 12px;padding:18px 22px;background:#ffffff;">' +
        calendarBannerHtml +
        '<table style="width:100%;border-collapse:collapse;font-size:14px;">' +
        tableHtml +
        "</table>" +
        '<div style="margin-top:20px;">' +
        (invite
          ? '<a href="' +
            invite.gcalUrl +
            '" style="display:inline-block;margin:0 8px 8px 0;padding:10px 18px;border-radius:999px;background:#0e8e97;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;">+ Add to Google Calendar</a>'
          : "") +
        (waReplyUrl
          ? '<a href="' +
            waReplyUrl +
            '" style="display:inline-block;margin:0 8px 8px 0;padding:10px 18px;border-radius:999px;background:#25D366;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;">Reply on WhatsApp</a>'
          : "") +
        (phone
          ? '<a href="tel:' +
            escapeHtml(phone) +
            '" style="display:inline-block;margin:0 8px 8px 0;padding:10px 18px;border-radius:999px;background:#14213D;color:#ffffff;text-decoration:none;font-weight:700;font-size:13px;">Call Patient</a>'
          : "") +
        "</div>" +
        (invite
          ? '<p style="margin:14px 0 0;font-size:12px;color:#6b7280;">A calendar invite (<strong>appointment-invite.ics</strong>) is attached — click <strong>Yes</strong> at the top of Gmail to add it to Google Calendar.</p>'
          : "") +
        "</div></div>";

      const mailOptions = {
        to: CLINIC_EMAIL,
        subject: subject,
        body: heading + "\n\n" + description,
        htmlBody: htmlBody,
        name: CLINIC_NAME + " Website",
      };

      if (invite) {
        mailOptions.attachments = [invite.blob];
      }

      MailApp.sendEmail(mailOptions);
      emailStatus = "sent";
    } catch (mailErr) {
      emailStatus = "error: " + String(mailErr);
      Logger.log("Email error: " + mailErr);
    }
  }

  return {
    calendarStatus: calendarResult.status,
    emailStatus: emailStatus,
  };
}

// ==========================================
// WEB APP ENTRY POINT
// ==========================================

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const raw =
      e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const timestamp =
      data.timestamp ||
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const isContactForm =
      data.sheetTab === CONTACT_TAB || data.source === "Contact Form";

    const patientName = safeSheetText(data.patientName || data.name || "");
    const parentName = safeSheetText(data.parentName || "");
    const phoneNumber = safeSheetText(data.phoneNumber || "");
    const serviceType = safeSheetText(data.serviceType || "");
    const preferredDate = safeSheetText(data.preferredDate || "");
    const preferredTime = safeSheetText(data.preferredTime || "");
    const notes = safeSheetText(data.notes || "");
    const pageUrl = safeSheetText(data.pageUrl || "");
    const bookingFor = isContactForm
      ? ""
      : safeSheetText(data.bookingFor || "");
    const patientAge = isContactForm
      ? ""
      : safeSheetText(data.patientAge || "");
    const sourceLabel = isContactForm
      ? "Contact Form"
      : safeSheetText(data.source || "Appointment Popup");

    // 1. Always log to combined "All" tab
    const allSheet = getOrCreateSheet(ss, ALL_TAB, APPOINTMENT_HEADERS, false);
    allSheet.appendRow([
      timestamp,
      sourceLabel,
      bookingFor,
      parentName,
      patientName,
      patientAge,
      phoneNumber,
      serviceType,
      preferredDate,
      preferredTime,
      notes,
      pageUrl,
    ]);

    // 2. Also log to its dedicated tab ("Contact Enquiries" or "Appointments")
    if (isContactForm) {
      const contactSheet = getOrCreateSheet(
        ss,
        CONTACT_TAB,
        CONTACT_HEADERS,
        false
      );

      contactSheet.appendRow([
        timestamp,
        patientName,
        phoneNumber,
        serviceType,
        preferredDate,
        pageUrl,
      ]);
    } else {
      const apptSheet = getOrCreateSheet(
        ss,
        APPOINTMENTS_TAB,
        APPOINTMENT_HEADERS,
        true
      );

      apptSheet.appendRow([
        timestamp,
        sourceLabel,
        bookingFor,
        parentName,
        patientName,
        patientAge,
        phoneNumber,
        serviceType,
        preferredDate,
        preferredTime,
        notes,
        pageUrl,
      ]);
    }

    const result = notifyClinicAndSchedule(data, timestamp, isContactForm);

    return ContentService.createTextOutput(
      JSON.stringify({
        status: "ok",
        calendarStatus: result.calendarStatus,
        emailStatus: result.emailStatus,
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Run this once inside Apps Script Editor (Run -> testEmailAndCalendar)
 * to authorize both MailApp and CalendarApp permissions and test end-to-end.
 */
function testEmailAndCalendar() {
  const sampleData = {
    source: "Appointment Popup",
    bookingFor: "Child",
    parentName: "Test Parent",
    patientName: "Test Child",
    patientAge: "6",
    phoneNumber: "+91 7810018012",
    serviceType: "Pediatric Check-ups & Fluoride Care",
    preferredDate: "02-01-2027",
    preferredTime: "10:30 AM",
    notes: "Test booking from Apps Script",
    pageUrl: "https://jpdentalcare.in/",
  };

  const result = notifyClinicAndSchedule(
    sampleData,
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    false
  );

  Logger.log(
    "RESULT -> calendarStatus=" +
      result.calendarStatus +
      " | emailStatus=" +
      result.emailStatus +
      " | remainingMailQuota=" +
      MailApp.getRemainingDailyQuota()
  );
}
