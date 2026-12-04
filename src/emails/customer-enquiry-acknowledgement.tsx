/**
 * Branded HTML & Plain-Text Email Template: Customer Enquiry Acknowledgement
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Visual Identity:
 * - Warm Ivory: #F6F1E8
 * - Heritage Burgundy: #5B202B
 * - Antique Gold: #B8955E
 * - Warm Charcoal: #292522
 */

import { HOTEL_CONFIG } from '../config/hotelConfig';
import { calculateServiceTariffQuote } from '../config/enquiry-config';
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

function buildSummaryRowsHtml(record: ValidatedEnquiryRecord): string {
  const rows: Array<[string, string]> = [
    ['Enquiry Reference', record.enquiryReference],
    ['Enquiry Category', record.enquiryTypeLabel],
    ['Guest Name', record.customerName],
    ['Contact Number', record.normalizedPhone],
  ];

  if (record.customerEmail) {
    rows.push(['Email Address', record.customerEmail]);
  }

  if (
    record.enquiryType === 'ROOM_BOOKING' ||
    record.enquiryType === 'CORPORATE_STAY'
  ) {
    if (record.companyName) {
      rows.push(['Company / Organization', record.companyName]);
    }
    rows.push(
      [
        'Room Category',
        record.roomCategoryLabel ||
          'Furnished Air-Conditioned Double Room',
      ],
      ['Purpose of Stay', record.stayPurpose || 'Individual Stay'],
      ['Check-In Date', `${record.checkIn} (Standard Check-In: 11:00 AM)`],
      ['Check-Out Date', `${record.checkOut} (Standard Check-Out: 11:30 AM)`],
      [
        'Duration & Rooms',
        `${record.nights} Night(s) · ${record.rooms} Room(s)`,
      ],
      [
        'Occupancy',
        `${record.adults} Adult(s), ${record.children || 0} Child(ren)`,
      ]
    );
    const quote = calculateServiceTariffQuote({
      serviceId: record.roomCategory || 'ac-double-room',
      rooms: record.rooms,
      nights: record.nights,
    });
    rows.push([
      'Tariff Status',
      quote.isConfigured
        ? `${quote.totalFormatted} (${quote.taxNote})`
        : 'Enquire for Current Tariff (Reception will share applicable rate)',
    ]);
  } else if (
    record.enquiryType === 'DINING_ENQUIRY' ||
    record.enquiryType === 'CAFE_ENQUIRY'
  ) {
    rows.push(
      ['Dining Venue', record.diningPreference || 'In-House Restaurant'],
      ['Preferred Date', record.diningDate || ''],
      ['Requested Time', record.requestedTime || 'Flexible'],
      ['Number of Guests', `${record.guestCount} Guest(s)`]
    );
    if (record.dietaryRequests) {
      rows.push(['Dietary / Meal Notes', record.dietaryRequests]);
    }
  } else if (record.enquiryType === 'BANQUET_EVENT') {
    rows.push(
      ['Event Type', record.eventType || ''],
      ['Preferred Event Date', record.eventDate || ''],
      ['Expected Guests', `${record.expectedGuests} Guests`],
      [
        'Seating Arrangement',
        record.seatingArrangement || 'Custom Layout (Discuss with Reception)',
      ],
      [
        'Venue',
        record.preferredVenue ||
          'Indoor Air-Conditioned Banquet & Conference Hall',
      ],
      ['Duration / Session', record.requestedDuration || 'Custom Session'],
      [
        'In-House Catering',
        record.cateringRequired ? 'Requested' : 'To be discussed',
      ]
    );
  }

  if (record.specialRequests) {
    rows.push(['Additional Notes / Requests', record.specialRequests]);
  }

  return rows
    .map(
      ([label, val]) => `
      <tr>
        <td style="padding: 10px 12px; border-bottom: 1px solid #E4D8C9; font-size: 13px; color: #73745F; width: 38%; vertical-align: top; font-weight: 600;">
          ${escapeHtml(label)}
        </td>
        <td style="padding: 10px 12px; border-bottom: 1px solid #E4D8C9; font-size: 13px; color: #292522; vertical-align: top;">
          ${escapeHtml(val)}
        </td>
      </tr>`
    )
    .join('');
}

export function renderCustomerEnquiryAcknowledgementEmail(params: {
  record: ValidatedEnquiryRecord;
  whatsappUrl: string;
}): {
  subject: string;
  html: string;
  text: string;
} {
  const { record, whatsappUrl } = params;
  const subject = `Enquiry Received [${record.enquiryReference}] — Hotel Shri Ram International, Anpara`;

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
          <!-- Header -->
          <tr>
            <td style="background-color: #5B202B; padding: 26px 28px; border-bottom: 3px solid #B8955E;">
              <p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #B8955E; font-weight: 700;">
                Enquiry Acknowledgement · Reference ${escapeHtml(record.enquiryReference)}
              </p>
              <h1 style="margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 26px; color: #F6F1E8; font-weight: 600;">
                Hotel Shri Ram International
              </h1>
              <p style="margin: 6px 0 0 0; font-size: 12px; color: #E8DDD0;">
                Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225
              </p>
            </td>
          </tr>

          <!-- Greeting & Mandatory Notice -->
          <tr>
            <td style="padding: 26px 28px 16px 28px;">
              <p style="margin: 0 0 14px 0; font-size: 15px; color: #292522; font-weight: 600;">
                Dear ${escapeHtml(record.customerName)},
              </p>
              <p style="margin: 0 0 14px 0; font-size: 14px; line-height: 1.65; color: #292522;">
                <strong>Your enquiry has been received.</strong> Our reception team will review your request and contact you regarding availability and applicable rates.
              </p>
              <div style="background-color: #F6F1E8; border: 1px solid #B8955E; border-radius: 8px; padding: 14px 16px; margin: 16px 0;">
                <p style="margin: 0; font-size: 12px; line-height: 1.55; color: #5B202B; font-weight: 600;">
                  Important Notice: This automatic acknowledgement confirms receipt of your website enquiry (Ref: ${escapeHtml(record.enquiryReference)}). It is not a confirmed room or event reservation until our Anpara reception desk verifies live availability and confirms your booking.
                </p>
              </div>
            </td>
          </tr>

          <!-- Summary Table -->
          <tr>
            <td style="padding: 0 28px 22px 28px;">
              <h2 style="margin: 0 0 10px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; color: #5B202B;">
                Your Enquiry Summary
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #E4D8C9; border-radius: 8px; overflow: hidden; border-collapse: collapse;">
                ${buildSummaryRowsHtml(record)}
              </table>
            </td>
          </tr>

          <!-- Direct WhatsApp & Contact Action -->
          <tr>
            <td style="padding: 0 28px 26px 28px;">
              <div style="background-color: #292522; border-radius: 8px; padding: 18px 20px; color: #F6F1E8;">
                <p style="margin: 0 0 8px 0; font-size: 13px; font-weight: 600; color: #B8955E;">
                  Fastest Follow-Up via WhatsApp or Telephone
                </p>
                <p style="margin: 0 0 14px 0; font-size: 12px; line-height: 1.6; color: #E8DDD0;">
                  For immediate coordination with our Anpara front desk, you may also send your pre-filled enquiry directly on WhatsApp or call reception:
                </p>
                <p style="margin: 0 0 12px 0;">
                  <a href="${escapeHtml(whatsappUrl)}" style="display: inline-block; background-color: #B8955E; color: #292522; text-decoration: none; font-size: 13px; font-weight: 700; padding: 10px 18px; border-radius: 6px;">
                    Connect with Reception on WhatsApp
                  </a>
                </p>
                <p style="margin: 0; font-size: 12px; color: #E8DDD0;">
                  Reception Mobile / WhatsApp: <strong>${escapeHtml(HOTEL_CONFIG.contact.mobileDisplay)}</strong> · Landline: <strong>${escapeHtml(HOTEL_CONFIG.contact.landlineDisplay)}</strong>
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer & Disambiguation -->
          <tr>
            <td style="background-color: #F6F1E8; padding: 18px 28px; border-top: 1px solid #E4D8C9; font-size: 11px; line-height: 1.6; color: #73745F;">
              <p style="margin: 0 0 4px 0; font-weight: 600; color: #292522;">
                Hotel Shri Ram International (Hotel Sriram International)
              </p>
              <p style="margin: 0 0 4px 0;">
                Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India (Plus Code: 6Q59+33M)
              </p>
              <p style="margin: 0;">
                Note: Independent hospitality property in Anpara, Sonbhadra (PIN 231225) — not affiliated with similarly named properties in Varanasi, Coimbatore, or Lucknow.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `HOTEL SHRI RAM INTERNATIONAL — ENQUIRY ACKNOWLEDGEMENT`,
    `Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225`,
    ``,
    `Dear ${record.customerName},`,
    ``,
    `Your enquiry has been received. Our reception team will review your request and contact you regarding availability and applicable rates.`,
    ``,
    `IMPORTANT: This email is an automatic enquiry acknowledgement (Ref: ${record.enquiryReference}) and is NOT a confirmed reservation until reception verifies live availability.`,
    ``,
    `Enquiry Reference: ${record.enquiryReference}`,
    `Enquiry Type: ${record.enquiryTypeLabel}`,
    `Contact Number: ${record.normalizedPhone}`,
    record.checkIn ? `Check-In: ${record.checkIn}` : '',
    record.checkOut ? `Check-Out: ${record.checkOut}` : '',
    record.diningDate ? `Preferred Date: ${record.diningDate}` : '',
    record.eventDate ? `Preferred Event Date: ${record.eventDate}` : '',
    record.specialRequests ? `Notes: ${record.specialRequests}` : '',
    ``,
    `Reception Mobile / WhatsApp: ${HOTEL_CONFIG.contact.mobileDisplay}`,
    `Reception Landline: ${HOTEL_CONFIG.contact.landlineDisplay}`,
    `Direct WhatsApp Link: ${whatsappUrl}`,
  ]
    .filter(Boolean)
    .join('\n');

  return { subject, html, text };
}
