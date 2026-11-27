/**
 * Saves messages from the portfolio contact form into this Google Sheet.
 * Paste into the sheet: Extensions > Apps Script. Then deploy as a Web app
 * (Execute as: Me, Who has access: Anyone) and put the web app URL into
 * `sheetUrl` in data/site.ts.
 *
 * The line below limits the script to this one spreadsheet.
 * @OnlyCurrentDoc
 */

function doPost(e) {
  var input = (e && e.parameter) || {};

  // Spam trap: people never see this box, bots tick it.
  if (input.botcheck) return reply(true);

  var name = clean(input.name, 100);
  var email = clean(input.email, 200);
  var message = clean(input.message, 3000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(false);
  }

  // One write at a time, so two messages never land on the same row.
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([new Date(), asText(name), asText(email), asText(message)]);
  } finally {
    lock.releaseLock();
  }
  return reply(true);
}

function clean(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

// Stops a visitor's text from being run as a spreadsheet formula.
function asText(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function reply(success) {
  return ContentService.createTextOutput(
    JSON.stringify({ success: success })
  ).setMimeType(ContentService.MimeType.JSON);
}
