/**
 * Server-Only Email Automation Service
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Security & Architecture Guarantees:
 * - Reads server-only environment variables (RESEND_API_KEY, EMAIL_FROM, HOTEL_BOOKING_NOTIFICATION_EMAIL).
 * - Never exposes API keys in NEXT_PUBLIC_ variables or client bundles.
 * - Treats Customer Acknowledgement and Hotel Reception Notification as two independent operations.
 * - Never fabricates email delivery: returns 'NOT_CONFIGURED', 'SKIPPED_NO_CUSTOMER_EMAIL', 'SENT', or 'FAILED'.
 * - Never blocks the WhatsApp user journey if email provider is unconfigured or fails.
 */

import {
  CustomerEmailDeliveryStatus,
  HotelNotificationDeliveryStatus,
  ValidatedEnquiryRecord,
} from './enquiry-schema';
import { renderCustomerEnquiryAcknowledgementEmail } from '../emails/customer-enquiry-acknowledgement';
import { renderHotelEnquiryNotificationEmail } from '../emails/hotel-enquiry-notification';

export interface EmailDispatchOutcome {
  customerEmailStatus: CustomerEmailDeliveryStatus;
  hotelNotificationStatus: HotelNotificationDeliveryStatus;
  ownerSetupPendingNote?: string;
}

async function sendViaResendApi(params: {
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: params.from,
        to: [params.to],
        reply_to: params.replyTo || undefined,
        subject: params.subject,
        html: params.html,
        text: params.text,
      }),
      signal: controller.signal,
    });

    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Dispatches:
 * 1. Optional customer acknowledgement email (only when customer supplied a valid email).
 * 2. Hotel reception notification email (when HOTEL_BOOKING_NOTIFICATION_EMAIL is configured).
 */
export async function processEnquiryEmails(params: {
  record: ValidatedEnquiryRecord;
  whatsappMessage: string;
  whatsappUrl: string;
}): Promise<EmailDispatchOutcome> {
  const { record, whatsappMessage, whatsappUrl } = params;

  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
  const emailFrom = (process.env.EMAIL_FROM || '').trim();
  const hotelNotificationInbox = (
    process.env.HOTEL_BOOKING_NOTIFICATION_EMAIL || ''
  ).trim();

  const isProviderConfigured = Boolean(resendApiKey && emailFrom);
  const missingVars: string[] = [];
  if (!resendApiKey) missingVars.push('RESEND_API_KEY');
  if (!emailFrom) missingVars.push('EMAIL_FROM');
  if (!hotelNotificationInbox)
    missingVars.push('HOTEL_BOOKING_NOTIFICATION_EMAIL');

  // Operation 1: Customer Acknowledgement Email
  let customerEmailStatus: CustomerEmailDeliveryStatus =
    'SKIPPED_NO_CUSTOMER_EMAIL';

  if (record.customerEmail) {
    if (!isProviderConfigured) {
      customerEmailStatus = 'NOT_CONFIGURED';
    } else {
      const renderedCustomer = renderCustomerEnquiryAcknowledgementEmail({
        record,
        whatsappUrl,
      });
      const sentOk = await sendViaResendApi({
        apiKey: resendApiKey,
        from: emailFrom,
        to: record.customerEmail,
        replyTo: hotelNotificationInbox || undefined,
        subject: renderedCustomer.subject,
        html: renderedCustomer.html,
        text: renderedCustomer.text,
      });
      customerEmailStatus = sentOk ? 'SENT' : 'FAILED';
    }
  }

  // Operation 2: Hotel Reception Notification Email
  let hotelNotificationStatus: HotelNotificationDeliveryStatus =
    'NOT_CONFIGURED';

  if (isProviderConfigured && hotelNotificationInbox) {
    const renderedHotel = renderHotelEnquiryNotificationEmail({
      record,
      whatsappMessage,
    });
    const sentHotelOk = await sendViaResendApi({
      apiKey: resendApiKey,
      from: emailFrom,
      to: hotelNotificationInbox,
      replyTo: record.customerEmail || undefined,
      subject: renderedHotel.subject,
      html: renderedHotel.html,
      text: renderedHotel.text,
    });
    hotelNotificationStatus = sentHotelOk ? 'SENT' : 'FAILED';
  }

  const ownerSetupPendingNote =
    missingVars.length > 0
      ? `Automatic email dispatch requires server environment variables (${missingVars.join(', ')}) after domain SPF/DKIM verification. Your WhatsApp enquiry is ready immediately.`
      : undefined;

  return {
    customerEmailStatus,
    hotelNotificationStatus,
    ownerSetupPendingNote,
  };
}
