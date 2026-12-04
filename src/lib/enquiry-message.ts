/**
 * Structured WhatsApp Message Templates for All 6 Enquiry Categories (Part 7)
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 */

import { HOTEL_CONFIG } from '../config/hotelConfig';
import { calculateServiceTariffQuote } from '../config/enquiry-config';
import { ValidatedEnquiryRecord } from './enquiry-schema';

/**
 * Generates the category-tailored, reception-friendly WhatsApp enquiry message.
 * Omits Customer Email cleanly when the customer chooses not to provide one.
 */
export function buildStructuredWhatsAppEnquiryMessage(
  record: ValidatedEnquiryRecord
): string {
  const headerLines: string[] = [
    'HOTEL SHRI RAM INTERNATIONAL — NEW WEBSITE ENQUIRY',
    '(Auri More, Near Police Station, NH-75, Anpara, Sonbhadra - 231225)',
    '',
    'Enquiry Reference:',
    record.enquiryReference,
    '',
    'Enquiry Type:',
    record.enquiryTypeLabel,
    '',
    'Customer Name:',
    record.customerName,
    '',
    'Contact Number:',
    record.normalizedPhone,
  ];

  if (record.customerEmail) {
    headerLines.push('', 'Customer Email:', record.customerEmail);
  }

  const detailLines: string[] = [''];

  switch (record.enquiryType) {
    case 'ROOM_BOOKING': {
      const quote = calculateServiceTariffQuote({
        serviceId: record.roomCategory || 'ac-double-room',
        rooms: record.rooms,
        nights: record.nights,
      });

      detailLines.push(
        '--- ROOM STAY DETAILS ---',
        `Selected Room Category: ${record.roomCategoryLabel || 'Furnished Air-Conditioned Double Room'}`,
        `Purpose of Stay: ${record.stayPurpose || 'Individual Stay'}`,
        `Check-In Date: ${record.checkIn}`,
        `Check-Out Date: ${record.checkOut}`,
        `Number of Nights: ${record.nights} ${record.nights === 1 ? 'Night' : 'Nights'}`,
        `Guests: ${record.adults} Adult(s), ${record.children || 0} Child(ren)`,
        `Number of Rooms: ${record.rooms} ${record.rooms === 1 ? 'Room' : 'Rooms'}`
      );

      if (record.companyName) {
        detailLines.push(`Company / Organization: ${record.companyName}`);
      }
      if (record.gstBillingRequired) {
        detailLines.push('Billing Requirement: Corporate / GST Invoice Enquiry');
      }
      if (record.stationTransferRequired) {
        detailLines.push(
          'Transit Requirement: Anpara Railway Station Cab / Transfer Enquiry'
        );
      }
      if (record.specialRequests) {
        detailLines.push(`Additional Requests: ${record.specialRequests}`);
      }
      detailLines.push('', quote.quotationRequestLine);
      break;
    }

    case 'CORPORATE_STAY': {
      const quote = calculateServiceTariffQuote({
        serviceId: record.roomCategory || 'ac-double-room',
        rooms: record.rooms,
        nights: record.nights,
      });

      detailLines.push(
        '--- CORPORATE / PROJECT STAY DETAILS ---',
        `Company / Organization: ${record.companyName || 'Corporate Visitor'}`,
        `Selected Room Category: ${record.roomCategoryLabel || 'Furnished Air-Conditioned Double Room'}`,
        `Purpose of Stay: ${record.stayPurpose || 'Business / Corporate Stay'}`,
        `Check-In Date: ${record.checkIn}`,
        `Check-Out Date: ${record.checkOut}`,
        `Duration: ${record.nights} ${record.nights === 1 ? 'Night' : 'Nights'}`,
        `Expected Rooms: ${record.rooms} ${record.rooms === 1 ? 'Room' : 'Rooms'}`,
        `Expected Guests: ${record.adults} Adult(s)`
      );

      if (record.gstBillingRequired) {
        detailLines.push('Billing Requirement: Corporate / GST Billing Requested');
      }
      if (record.stationTransferRequired) {
        detailLines.push(
          'Transit Requirement: Anpara Railway Station Cab Assistance'
        );
      }
      if (record.specialRequests) {
        detailLines.push(`Special Arrangements: ${record.specialRequests}`);
      }
      detailLines.push('', quote.quotationRequestLine);
      break;
    }

    case 'DINING_ENQUIRY':
    case 'CAFE_ENQUIRY': {
      detailLines.push(
        '--- DINING ENQUIRY DETAILS ---',
        `Dining Venue Preference: ${record.diningPreference || 'On-Site Restaurant'}`,
        `Preferred Date: ${record.diningDate}`,
        `Requested Time: ${record.requestedTime || 'Flexible'}`,
        `Number of Guests: ${record.guestCount} Guest(s)`
      );

      if (record.dietaryRequests) {
        detailLines.push(`Dietary / Meal Preferences: ${record.dietaryRequests}`);
      }
      if (record.specialRequests) {
        detailLines.push(`Additional Notes: ${record.specialRequests}`);
      }
      detailLines.push(
        '',
        'Kindly confirm dining availability and meal arrangements.'
      );
      break;
    }

    case 'BANQUET_EVENT': {
      detailLines.push(
        '--- BANQUET & EVENT ENQUIRY DETAILS ---',
        `Event Type: ${record.eventType}`,
        `Preferred Event Date: ${record.eventDate}`,
        `Expected Guest Count: ${record.expectedGuests} Guests`,
        `Seating Arrangement: ${record.seatingArrangement || 'Custom Layout (Discuss with Reception)'}`,
        `Preferred Venue: ${record.preferredVenue || 'Indoor Air-Conditioned Banquet & Conference Hall'}`,
        `Requested Duration / Session: ${record.requestedDuration || 'To be discussed'}`,
        `In-House Catering Enquiry: ${record.cateringRequired ? 'Yes, please share catering options' : 'Not requested / To be discussed'}`,
        `Guest Room Block Enquiry: ${record.roomBlockRequired ? 'Yes, require guest rooms for attendees' : 'Venue only'}`
      );

      if (record.budgetRange) {
        detailLines.push(`Optional Budget Indication: ${record.budgetRange}`);
      }
      if (record.specialRequests) {
        detailLines.push(`Additional Event Requirements: ${record.specialRequests}`);
      }
      detailLines.push(
        '',
        'Kindly share banquet hall availability and a tailored event quotation.'
      );
      break;
    }

    case 'GENERAL_CONTACT': {
      detailLines.push(
        '--- GENERAL RECEPTION ENQUIRY ---',
        `Preferred Follow-Up Channel: ${record.preferredFollowUp}`,
        `Message / Enquiry Details: ${record.specialRequests}`
      );
      break;
    }
  }

  detailLines.push(
    '',
    'Please review this enquiry and share availability and applicable details.',
    'Thank you.'
  );

  return [...headerLines, ...detailLines].join('\n');
}

/**
 * Builds the properly URL-encoded WhatsApp Click-to-Chat URL (https://wa.me/...).
 */
export function buildWhatsAppUrlFromMessage(message: string): string {
  const cleanDigits = HOTEL_CONFIG.contact.whatsappNumberDigits.replace(
    /[^0-9]/g,
    ''
  );
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
