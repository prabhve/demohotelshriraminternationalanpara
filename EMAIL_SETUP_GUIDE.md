# Transactional Email Setup Guide — Hotel Shri Ram International (Anpara)

This guide explains how to configure optional customer enquiry acknowledgement emails and internal reception notification emails for `POST /api/enquiries`.

---

## 1. How Email Handling Works (`src/lib/email-service.ts`)

1. **Customer Email is Optional**:
   - Customers are **never forced** to enter an email address to submit a room, dining, banquet, corporate, or general enquiry.
   - If the customer leaves the email field blank, the server returns:
     - `customerEmailStatus: "SKIPPED_NO_CUSTOMER_EMAIL"`
   - The enquiry is immediately validated, assigned a unique Enquiry Reference (`SRI-YYYYMMDD-XXXXX`), and opened directly in WhatsApp.

2. **When the Customer Enters an Email Address**:
   - The server validates the email format.
   - If `RESEND_API_KEY` and `EMAIL_FROM` are configured on the server:
     - Sends a branded HTML + plain-text acknowledgement email (`src/emails/customer-enquiry-acknowledgement.tsx`) to the customer.
     - Explicitly states in both the email banner and footer that the email is an **Enquiry Receipt Only — Not a Confirmed Reservation** until reception verifies live availability.
     - Returns `customerEmailStatus: "SENT"`.
   - If `RESEND_API_KEY` or `EMAIL_FROM` is not configured:
     - Returns `customerEmailStatus: "NOT_CONFIGURED"`.
     - The UI honestly informs the customer that automatic email acknowledgement is not active and directs them to send the pre-filled WhatsApp message.
   - If the email provider returns an error or times out:
     - Returns `customerEmailStatus: "FAILED"`.
     - **Never blocks the enquiry or WhatsApp redirection.**

3. **Internal Hotel Reception Notification (`hotelNotificationStatus`)**:
   - Independent of whether the customer provided an email address, if `RESEND_API_KEY` and `EMAIL_FROM` are configured, the server sends a structured reception notification email (`src/emails/hotel-enquiry-notification.tsx`) to `HOTEL_BOOKING_NOTIFICATION_EMAIL` (defaulting to `shriraminternational.info@gmail.com`) with `Reply-To` set to the customer's email when available.

---

## 2. Step-by-Step Resend & Domain Verification Setup

1. **Create a Resend Account**:
   - Sign up at [https://resend.com](https://resend.com).
2. **Verify Your Custom Domain (SPF, DKIM & DMARC)**:
   - In the Resend dashboard, navigate to **Domains → Add Domain** (e.g., `hotelshriraminternational.com`).
   - Add the provided **DKIM** (`TXT`), **SPF** (`TXT` / `MX`), and **DMARC** (`TXT`) DNS records at your domain registrar.
   - Wait for the domain status in Resend to show **Verified**.
   - *Important*: Free consumer addresses (`@gmail.com`, `@yahoo.com`) cannot be used as `EMAIL_FROM` with transactional email providers due to DMARC policy enforcement.
3. **Generate a Server API Key**:
   - Navigate to **API Keys → Create API Key** with `Sending access`.
4. **Configure Environment Variables in Vercel**:
   - In your Vercel project settings (**Settings → Environment Variables**), add:
     ```env
     RESEND_API_KEY="re_xxxxxxxxxxxxxxxxxxxxxxxxx"
     EMAIL_FROM="Hotel Shri Ram International <reservations@yourdomain.com>"
     HOTEL_BOOKING_NOTIFICATION_EMAIL="shriraminternational.info@gmail.com"
     ```
   - Redeploy the production deployment.
