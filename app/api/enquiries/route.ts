/**
 * Central Server-Side Enquiry API Route Handler (POST /api/enquiries)
 * Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225, India.
 *
 * Security & Reliability Features:
 * - Enforces 16 KB request body limit.
 * - Supports persistent Upstash Redis REST rate limiting (when UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN are configured) with a sliding-window fallback.
 * - Validates and sanitizes all fields via Zod + Asia/Kolkata date checks + phone normalization.
 * - Generates a unique Enquiry Reference (e.g. SRI-20261204-XXXXX).
 * - Dispatches optional guest acknowledgement email and reception notification email independently.
 * - Always returns the structured WhatsApp Click-to-Chat URL so email unavailability never blocks a customer enquiry.
 * - Never logs sensitive customer PII in production logs.
 */

import { NextRequest, NextResponse } from 'next/server';
import { generateEnquiryReference } from '../../../src/lib/enquiry-validation';
import {
  EnquiryApiResponse,
  validateEnquiryPayload,
} from '../../../src/lib/enquiry-schema';
import {
  buildStructuredWhatsAppEnquiryMessage,
  buildWhatsAppUrlFromMessage,
} from '../../../src/lib/enquiry-message';
import { processEnquiryEmails } from '../../../src/lib/email-service';

export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 10;

const NO_STORE_HEADERS: Record<string, string> = {
  'Cache-Control': 'private, no-store, no-cache, must-revalidate',
  Pragma: 'no-cache',
  Expires: '0',
};

function jsonNoStore(
  body: EnquiryApiResponse,
  status: number
): NextResponse<EnquiryApiResponse> {
  return NextResponse.json(body, {
    status,
    headers: NO_STORE_HEADERS,
  });
}

const fallbackRateLimitMap = new Map<
  string,
  { count: number; resetAt: number }
>();

async function checkRateLimit(clientKey: string): Promise<boolean> {
  const upstashUrl = (process.env.UPSTASH_REDIS_REST_URL || '').trim();
  const upstashToken = (process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();

  if (upstashUrl && upstashToken) {
    try {
      const bucket = Math.floor(Date.now() / RATE_LIMIT_WINDOW_MS);
      const redisKey = `sri_enq_rl:${clientKey}:${bucket}`;
      const res = await fetch(`${upstashUrl.replace(/\/+$/, '')}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', redisKey],
          ['EXPIRE', redisKey, 90],
        ]),
        cache: 'no-store',
      });
      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        const count = Number(data?.[0]?.result || 1);
        return count <= RATE_LIMIT_MAX_REQUESTS;
      }
    } catch {
      // Fall through to local sliding window if Redis is unreachable
    }
  }

  const now = Date.now();
  const entry = fallbackRateLimitMap.get(clientKey);
  if (!entry || now > entry.resetAt) {
    fallbackRateLimitMap.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  entry.count += 1;
  return true;
}

function getClientIdentifier(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim().slice(0, 64);
  }
  return 'anonymous';
}

export async function POST(
  req: NextRequest
): Promise<NextResponse<EnquiryApiResponse>> {
  try {
    // 1. Check Content-Length header
    const contentLengthHeader = req.headers.get('content-length');
    if (
      contentLengthHeader &&
      parseInt(contentLengthHeader, 10) > MAX_BODY_BYTES
    ) {
      return jsonNoStore(
        {
          ok: false,
          error: 'Request payload is too large (maximum 16 KB allowed).',
        },
        413
      );
    }

    // 2. Check Rate Limit
    const clientKey = getClientIdentifier(req);
    const allowed = await checkRateLimit(clientKey);
    if (!allowed) {
      return jsonNoStore(
        {
          ok: false,
          error:
            'Too many enquiry submissions in a short period. Please wait a minute or contact reception directly via phone or WhatsApp.',
        },
        429
      );
    }

    // 3. Parse JSON body safely with size limit
    const rawText = await req.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return jsonNoStore(
        {
          ok: false,
          error: 'Request payload exceeds the maximum allowed size.',
        },
        413
      );
    }

    let rawJson: unknown;
    try {
      rawJson = JSON.parse(rawText);
    } catch {
      return jsonNoStore(
        {
          ok: false,
          error: 'Malformed JSON request body.',
        },
        400
      );
    }

    // 4. Generate Unique Enquiry Reference & Validate Input
    const enquiryReference = generateEnquiryReference();
    const validation = validateEnquiryPayload(rawJson, enquiryReference);

    if (!validation.success || !validation.data) {
      return jsonNoStore(
        {
          ok: false,
          error:
            validation.error ||
            'Please verify your enquiry details and try again.',
          fieldErrors: validation.fieldErrors,
        },
        validation.isSpamHoneypot ? 400 : 422
      );
    }

    const record = validation.data;

    // 5. Build Structured WhatsApp Message & Click-to-Chat URL
    const whatsappMessage = buildStructuredWhatsAppEnquiryMessage(record);
    const whatsappUrl = buildWhatsAppUrlFromMessage(whatsappMessage);

    // 6. Process Optional Customer Email & Hotel Notification Email
    const emailOutcome = await processEnquiryEmails({
      record,
      whatsappMessage,
      whatsappUrl,
    });

    // 7. Build honest human-readable status message
    let statusMessage =
      'Your enquiry has been prepared with reference ' +
      record.enquiryReference +
      '. Please press Send inside WhatsApp so our reception team can confirm live availability and applicable tariffs.';

    if (emailOutcome.customerEmailStatus === 'SENT') {
      statusMessage = `Enquiry ${record.enquiryReference} received. An acknowledgement email has been sent to ${record.customerEmail}, and your WhatsApp message is ready to send to reception.`;
    } else if (emailOutcome.customerEmailStatus === 'NOT_CONFIGURED') {
      statusMessage = `Enquiry ${record.enquiryReference} prepared for WhatsApp. (Note: Automatic email acknowledgement is currently in pending-setup mode; please send the pre-filled WhatsApp message directly to reception.)`;
    } else if (emailOutcome.customerEmailStatus === 'FAILED') {
      statusMessage = `Enquiry ${record.enquiryReference} prepared for WhatsApp. Automatic email acknowledgement could not be delivered right now, so please send your pre-filled WhatsApp message or call reception directly.`;
    }

    return jsonNoStore(
      {
        ok: true,
        enquiryReference: record.enquiryReference,
        enquiryType: record.enquiryType,
        whatsappUrl,
        whatsappMessage,
        customerEmailStatus: emailOutcome.customerEmailStatus,
        hotelNotificationStatus: emailOutcome.hotelNotificationStatus,
        statusMessage,
        ownerSetupPendingNote: emailOutcome.ownerSetupPendingNote,
      },
      200
    );
  } catch {
    return jsonNoStore(
      {
        ok: false,
        error:
          'An unexpected error occurred while processing your enquiry. Please call or WhatsApp our reception desk directly.',
      },
      500
    );
  }
}
