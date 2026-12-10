/**
 * Twiline Media: contact form receiver (Google Apps Script)
 *
 * Setup (signed in as twilinemedia@gmail.com):
 *  1. Create a Google Sheet called "Website briefs" and put its ID (from its URL) in SHEET_ID below.
 *  2. Create a project at script.google.com, delete the sample code, paste this whole file, Save.
 *  3. Deploy > New deployment > type "Web app".
 *       Execute as: Me    Who has access: Anyone
 *     Click Deploy, allow the permissions, and copy the Web app URL (ends in /exec).
 *  4. Put that URL in js/content.js as googleScriptUrl.
 *
 * After changing this code later: Deploy > Manage deployments > Edit > Version: New version > Deploy
 * (the URL stays the same).
 */

const TO = 'twilinemedia@gmail.com';
// "Website briefs" Google Sheet in the twilinemedia@gmail.com Drive
const SHEET_ID = '1BBjWwO3on6_1FZGz6FRfhJ_rjjExH4_h1xkuYEqGxX4';
const FIELDS = ['name', 'email', 'company', 'website', 'topic', 'message'];

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    if (p.botcheck) return reply({ success: true }); // honeypot: quietly drop bots

    const d = {};
    FIELDS.forEach(k => d[k] = String(p[k] || '').trim().slice(0, 5000));
    if (!d.name || !d.email || !d.message) return reply({ success: false, message: 'Missing fields' });

    // 1. Save to the sheet
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(['Date', 'Name', 'Email', 'Company', 'Website', 'Service', 'Message']);
    sheet.appendRow([new Date(), d.name, d.email, d.company, d.website, d.topic, d.message]);

    // 2. Email the team (reply goes straight to the client)
    const subject = 'New brief from ' + d.name + (d.company ? ' (' + d.company + ')' : '') + (d.topic ? ': ' + d.topic : '');
    const rows = [['Name', d.name], ['Email', d.email], ['Company', d.company], ['Website', d.website], ['Service', d.topic], ['Message', d.message]]
      .map(r => '<tr><td style="padding:6px 12px;color:#666;vertical-align:top">' + r[0] + '</td><td style="padding:6px 12px">'
        + esc(r[1] || '-').replace(/\n/g, '<br>') + '</td></tr>').join('');
    MailApp.sendEmail({
      to: TO,
      replyTo: d.email,
      name: 'Twiline website',
      subject: subject,
      htmlBody: '<p>New brief from the website contact form:</p><table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">' + rows + '</table>',
      body: FIELDS.map(k => k + ': ' + (d[k] || '-')).join('\n'),
    });

    return reply({ success: true });
  } catch (err) {
    return reply({ success: false, message: String(err) });
  }
}

function doGet() { return reply({ ok: true }); }

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
