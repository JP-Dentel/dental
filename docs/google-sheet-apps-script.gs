/**
 * JP Dental Care — Google Sheets Logger (Two Separate Tabs in One Sheet)
 *
 * Tab 1: "Appointments"       <- Book Dental Appointment popup
 * Tab 2: "Contact Enquiries"  <- Contact / Quick Appointment form
 *
 * How to update your existing Apps Script:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Replace ALL code in Code.gs with this script and click Save.
 * 3. Click Deploy -> Manage deployments -> Edit (pencil icon) ->
 *    Version: "New version" -> Deploy.
 *    (Keeping the SAME Web App URL — no need to change googleSheet.ts!)
 */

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

    if (isContactForm) {
      const contactSheet = getOrCreateSheet(
        ss,
        CONTACT_TAB,
        CONTACT_HEADERS,
        false
      );

      contactSheet.appendRow([
        timestamp,
        data.patientName || data.name || "",
        data.phoneNumber || "",
        data.serviceType || "",
        data.preferredDate || "",
        data.pageUrl || "",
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
        data.source || "Appointment Popup",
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
    }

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
