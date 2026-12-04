# Full-Stack Verification & Testing Report — Hotel Shri Ram International (Anpara)

## 1. Automated Enquiry, WhatsApp & Email Test Suite (`npm test`)
Executed via `node scripts/test-enquiries.mjs` covering all 14 required test scenarios:
1. **Valid Room Enquiry Without Email**: Passes validation, computes stay nights in `Asia/Kolkata`, normalizes Indian mobile to `+91...`, formats `"Email: Not provided"` in WhatsApp message.
2. **Valid Room Enquiry With Email**: Passes validation, normalizes lowercase email, includes email in WhatsApp message.
3. **Invalid Email When Entered**: Rejects malformed email address when non-empty with field-level error on `email`.
4. **Invalid Phone Number**: Rejects short/malformed phone numbers with field-level error on `phoneNumber`.
5. **Check-out Before or Equal to Check-in**: Rejects invalid date range with field-level error on `checkOutDate`.
6. **Past Check-in Date**: Rejects dates prior to today in `Asia/Kolkata` timezone with field-level error on `checkInDate`.
7. **Special Requests Included vs Omitted**: Includes sanitized special requests when provided; outputs `"None specified"` when blank.
8. **Dining Enquiry (`DINING_ENQUIRY`)**: Validates preferred date, time slot, guest count, and dining preference (`Vegetarian`, `Non-Vegetarian`, `Both Vegetarian & Non-Vegetarian`, `Group Meal / Corporate Lunch`).
9. **Banquet / Event Enquiry (`BANQUET_EVENT`)**: Validates event type, event date, expected guests (`1–1000`), catering preference, and room block requirement.
10. **Corporate / Long-Stay Enquiry (`CORPORATE_STAY`)**: Validates company/organisation name, check-in/out dates, rooms, guests, and GST billing preference.
11. **General Contact Enquiry (`GENERAL_CONTACT`)**: Validates subject and enquiry message length (`5–1000` characters).
12. **WhatsApp URL Encoding Integrity**: Verifies `https://wa.me/919598614567?text=...` URL encoding and exact round-trip decoding.
13. **Blank Customer Email Status**: Verifies `processEnquiryEmails` returns `customerEmailStatus: "SKIPPED_NO_CUSTOMER_EMAIL"` when customer email is blank.
14. **Unconfigured Provider Honest Status**: Verifies `processEnquiryEmails` returns `customerEmailStatus: "NOT_CONFIGURED"` when customer email is provided but `RESEND_API_KEY` / `EMAIL_FROM` are not set.

---

## 2. Route & API Endpoint Verification
- `GET /` — Homepage (Hero 4-second slideshow, verified 40-room property facts, single verified physical room category + 5 Stay Purpose cards, Dining & Banquet enquiry CTAs, multi-category enquiry form) -> **HTTP 200**
- `GET /about` — Property Overview & Varanasi Disambiguation -> **HTTP 200**
- `GET /accommodation` — Verified Furnished AC Double Room & Stay Purpose Selector -> **HTTP 200**
- `GET /dining` — Multicuisine Restaurant, Platinum Cafe & Hills Bar + Embedded Dining Enquiry Form -> **HTTP 200**
- `GET /facilities` — Indoor Banquet & Conference Hall + Embedded Banquet Enquiry Form -> **HTTP 200**
- `GET /gallery` — Categorized Property Photo Gallery -> **HTTP 200**
- `GET /location` — Exact Coordinates (`24.2076875, 82.7676875`), NH-75 & Anpara Railway Station Directions -> **HTTP 200**
- `GET /faq` — Verified Property FAQs -> **HTTP 200**
- `GET /contact` — Direct Reception Desk & Multi-Category Enquiry Form -> **HTTP 200**
- `POST /api/enquiries` — Central Server-Side Enquiry & Optional Email Automation Endpoint -> **HTTP 200** (valid payloads) / **HTTP 400** (invalid payloads)
