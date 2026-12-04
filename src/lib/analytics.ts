/**
 * Privacy-Safe Conversion Event Tracking Helper
 * Supports Google Analytics 4 (gtag / dataLayer) when configured by the hotel owner.
 * Never transmits personal guest PII (names, phone numbers, emails, or custom message text).
 */

export type HotelConversionEventName =
  | 'whatsapp_click'
  | 'whatsapp_booking_click'
  | 'booking_form_submission'
  | 'phone_call_click'
  | 'telephone_click'
  | 'directions_click'
  | 'get_directions_click'
  | 'email_click'
  | 'gallery_engagement'
  | 'room_category_select';

export interface ConversionEventMeta {
  section?: string;
  cta_location?: string;
  phone_type?: string;
  room_category?: string;
  room_preference?: string;
  room_id?: string;
  room_label?: string;
  stay_purpose?: string;
  stay_nights?: number;
  nights_count?: number;
  rooms_count?: number;
  adults_count?: number;
  photo_category?: string;
  category?: string;
  action?: string;
  photo_id?: string;
}

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      eventName: string,
      eventParams?: Record<string, string | number | boolean | undefined>
    ) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackConversionEvent(
  eventName: HotelConversionEventName,
  meta?: ConversionEventMeta
): void {
  if (typeof window === 'undefined') return;

  const safePayload: Record<string, string | number | boolean | undefined> = {
    property_location: 'Anpara_Sonbhadra_231225',
    ...meta,
  };

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, safePayload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...safePayload,
      });
    }
  } catch {
    // Ignore analytics errors if blocked by browser privacy extensions
  }
}
