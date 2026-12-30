/**
 * JP Dental Care — Google Sheets Appointment Logger
 *
 * Setup (takes ~2 minutes):
 * 1. Create a new Google Sheet (e.g. "JP Dental Care Appointments").
 * 2. Click Extensions -> Apps Script, delete any default code, and paste this script.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Set:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Click Deploy, authorize permissions, and copy the Web App URL (ends with /exec).
 * 6. Paste that URL into GOOGLE_SHEET_WEBHOOK_URL in app/lib/googleSheet.ts.
 */

const HEADERS = [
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

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.source || "",
      data.bookingFor || "",
      data.parentName || "",
      data.patientName || "",
      data.patientAge || "",
      data.phoneNumber || "",
      data.serviceType || "",
      data.preferredDate || "",
      data.preferredTime || "",
      data.notes || "",
      data.pageUrl || "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "ok" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
