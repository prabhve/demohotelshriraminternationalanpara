/**
 * Branded HTML & Plain-Text Email Template: Hotel Reception Enquiry Notification
 * Sent to HOTEL_BOOKING_NOTIFICATION_EMAIL when configured by hotel management.
 */

import { ValidatedEnquiryRecord } from '../lib/enquiry-schema';

function escapeHtml(value: string | number | undefined | null): string {
  if (value === undefined || value === null) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderHotelEnquiryNotificationEmail(params: {
  record: ValidatedEnquiryRecord;
  whatsappMessage: string;
}): {
  subject: string;
  html: string;
  text: string;
} {
  const { record, whatsappMessage } = params;
  const subject = `[New Website Enquiry ${record.enquiryReference}] ${record.enquiryTypeLabel} — ${record.customerName}`;

  const guestReplyDigits = record.normalizedPhone.replace(/[^0-9]/g, '');
  const guestWhatsAppReplyUrl = guestReplyDigits
    ? `https://wa.me/${guestReplyDigits}?text=${encodeURIComponent(
        `Hello ${record.customerName}, thank you for your enquiry (Ref: ${record.enquiryReference}) with Hotel Shri Ram International, Auri More, Anpara.Regarding your ${record.enquiryTypeLabel}: `
      )}`
    : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F6F1E8; font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #292522;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #F6F1E8; padding: 24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #FFFFFF; border: 1px solid #E4D8C9; border-radius: 10px; overflow: hidden;">
          <tr>
            <td style="background-color: #292522; padding: 22px 26px; border-bottom: 3px solid #B8955E;">
              <p style="margin: 0 0 4px 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #B8955E; font-weight: 700;">
                Reception Desk Notification · ${escapeHtml(record.enquiryReference)}
              </p>
              <h1 style="margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 22px; color: #F6F1E8;">
                New ${escapeHtml(record.enquiryTypeLabel)}
              </h1>
            </td>
          </tr>

          <tr>
            <td style="padding: 24px 26px;">
              <p style="margin: 0 0 12px 0; font-size: 13px; color: #5C554E;">
                Submitted at: <strong>${escapeHtml(record.submittedAtIso)}</strong>
              </p>
              <pre style="background-color: #F6F1E8; border: 1px solid #E4D8C9; border-radius: 8px; padding: 16px; font-family: monospace; font-size: 12px; line-height: 1.6; color: #292522; white-space: pre-wrap; word-wrap: break-word; margin: 0 0 18px 0;">${escapeHtml(whatsappMessage)}</pre>

              ${
                guestWhatsAppReplyUrl
                  ? `<p style="margin: 0;">
                      <a href="${escapeHtml(guestWhatsAppReplyUrl)}" style="display: inline-block; background-color: #5B202B; color: #F6F1E8; text-decoration: none; font-size: 13px; font-weight: 600; padding: 10px 18px; border-radius: 6px;">
                        Reply to Guest on WhatsApp (${escapeHtml(record.normalizedPhone)})
                      </a>
                    </p>`
                  : ''
              }
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject,
    html,
    text: whatsappMessage,
  };
}
