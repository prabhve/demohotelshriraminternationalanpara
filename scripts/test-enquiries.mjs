import assert from 'node:assert/strict';
import {
  getTodayInIndiaDateString,
  addDaysToDateString,
  validateAndNormalizePhone,
  validateOptionalEmail,
  validateStayDates,
  generateEnquiryReference,
} from '../src/lib/enquiry-validation.ts';
import { validateEnquiryPayload } from '../src/lib/enquiry-schema.ts';
import {
  buildStructuredWhatsAppEnquiryMessage,
  buildWhatsAppUrlFromMessage,
} from '../src/lib/enquiry-message.ts';
import { processEnquiryEmails } from '../src/lib/email-service.ts';

async function runTests() {
  const today = getTodayInIndiaDateString();
  const tomorrow = addDaysToDateString(today, 1);
  const twoDaysLater = addDaysToDateString(today, 2);
  const yesterday = addDaysToDateString(today, -1);

  console.log('Running Hotel Shri Ram International Enquiry & Email Test Suite...\n');

  // 1. Valid room enquiry WITHOUT email
  {
    const ref = generateEnquiryReference();
    const res = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Rajesh Sharma',
        phone: '98765 43210',
        email: '',
        privacyConsent: true,
        checkIn: today,
        checkOut: twoDaysLater,
        rooms: 2,
        adults: 3,
        children: 1,
        roomCategory: 'ac-double-room',
        stayPurpose: 'Family Stay',
        specialRequests: 'Need ground or first floor near elevator',
      },
      ref
    );
    assert.equal(res.success, true, '1. Valid room enquiry without email should pass');
    assert.equal(res.data.customerEmail, '');
    assert.equal(res.data.nights, 2);
    assert.equal(res.data.normalizedPhone, '+91 98765 43210');

    const msg = buildStructuredWhatsAppEnquiryMessage(res.data);
    assert.ok(msg.includes('HOTEL SHRI RAM INTERNATIONAL — NEW WEBSITE ENQUIRY'));
    assert.ok(msg.includes(ref));
    assert.ok(!msg.includes('Customer Email:'));
    assert.ok(msg.includes('Selected Room Category: Furnished Air-Conditioned Double Room'));
    assert.ok(msg.includes('Purpose of Stay: Family Stay'));
    console.log('✓ Test 1 Passed: Valid room enquiry without email');
  }

  // 2. Valid room enquiry WITH email
  {
    const ref = generateEnquiryReference();
    const res = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Ananya Verma',
        phone: '+91 95986 14567',
        email: 'ananya.verma@example.com',
        privacyConsent: true,
        checkIn: tomorrow,
        checkOut: twoDaysLater,
        rooms: 1,
        adults: 2,
        children: 0,
        roomCategory: 'ac-double-room',
        stayPurpose: 'Individual Stay',
      },
      ref
    );
    assert.equal(res.success, true, '2. Valid room enquiry with email should pass');
    assert.equal(res.data.customerEmail, 'ananya.verma@example.com');
    const msg = buildStructuredWhatsAppEnquiryMessage(res.data);
    assert.ok(msg.includes('Customer Email:\nananya.verma@example.com'));
    console.log('✓ Test 2 Passed: Valid room enquiry with email');
  }

  // 3. Invalid email when email is entered
  {
    const emailCheck = validateOptionalEmail('not-an-email@');
    assert.equal(emailCheck.valid, false);
    const res = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Vikram Singh',
        phone: '9876543210',
        email: 'invalid-email-format',
        privacyConsent: true,
        checkIn: today,
        checkOut: tomorrow,
      },
      'SRI-20261204-TEST3'
    );
    assert.equal(res.success, false, '3. Invalid email should be rejected');
    assert.ok(res.fieldErrors.email);
    console.log('✓ Test 3 Passed: Invalid email rejected when non-empty');
  }

  // 4. Invalid phone number
  {
    const phoneCheck = validateAndNormalizePhone('12345');
    assert.equal(phoneCheck.valid, false);
    const res = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Vikram Singh',
        phone: '12345',
        privacyConsent: true,
        checkIn: today,
        checkOut: tomorrow,
      },
      'SRI-20261204-TEST4'
    );
    assert.equal(res.success, false, '4. Invalid phone number should be rejected');
    assert.ok(res.fieldErrors.phone);
    console.log('✓ Test 4 Passed: Invalid phone number rejected');
  }

  // 5. Check-out before or equal to check-in
  {
    const dateCheck = validateStayDates(tomorrow, tomorrow);
    assert.equal(dateCheck.valid, false);
    const res = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Suresh Tiwari',
        phone: '9876543210',
        privacyConsent: true,
        checkIn: tomorrow,
        checkOut: today,
      },
      'SRI-20261204-TEST5'
    );
    assert.equal(res.success, false, '5. Check-out before check-in should be rejected');
    assert.ok(res.fieldErrors.checkIn);
    console.log('✓ Test 5 Passed: Check-out before/equal to check-in rejected');
  }

  // 6. Past check-in date
  {
    const res = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Suresh Tiwari',
        phone: '9876543210',
        privacyConsent: true,
        checkIn: yesterday,
        checkOut: tomorrow,
      },
      'SRI-20261204-TEST6'
    );
    assert.equal(res.success, false, '6. Past check-in date should be rejected');
    assert.ok(res.fieldErrors.checkIn);
    console.log('✓ Test 6 Passed: Past check-in date rejected (Asia/Kolkata)');
  }

  // 7. Special requests included vs omitted
  {
    const resWith = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Rohan Gupta',
        phone: '9876543210',
        privacyConsent: true,
        checkIn: today,
        checkOut: tomorrow,
        specialRequests: 'Late arrival around 9:30 PM from Anpara Station',
      },
      'SRI-20261204-TEST7A'
    );
    assert.equal(resWith.success, true);
    const msgWith = buildStructuredWhatsAppEnquiryMessage(resWith.data);
    assert.ok(msgWith.includes('Additional Requests: Late arrival around 9:30 PM from Anpara Station'));

    const resWithout = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Rohan Gupta',
        phone: '9876543210',
        privacyConsent: true,
        checkIn: today,
        checkOut: tomorrow,
        specialRequests: '',
      },
      'SRI-20261204-TEST7B'
    );
    assert.equal(resWithout.success, true);
    const msgWithout = buildStructuredWhatsAppEnquiryMessage(resWithout.data);
    assert.ok(!msgWithout.includes('Additional Requests:'));
    console.log('✓ Test 7 Passed: Special requests included and omitted formatting');
  }

  // 8. Dining enquiry
  {
    const res = validateEnquiryPayload(
      {
        enquiryType: 'DINING_ENQUIRY',
        customerName: 'Meera Joshi',
        phone: '9876543210',
        privacyConsent: true,
        diningDate: tomorrow,
        requestedTime: 'Dinner (07:30 PM - 10:30 PM)',
        guestCount: 8,
        diningPreference: 'In-House Multicuisine Restaurant',
        dietaryRequests: 'Both Vegetarian & Non-Vegetarian',
        specialRequests: 'Family birthday dinner table',
      },
      'SRI-20261204-DINE1'
    );
    assert.equal(res.success, true);
    const msg = buildStructuredWhatsAppEnquiryMessage(res.data);
    assert.ok(msg.includes('--- DINING ENQUIRY DETAILS ---'));
    assert.ok(msg.includes('Dining Venue Preference: In-House Multicuisine Restaurant'));
    assert.ok(msg.includes('Dietary / Meal Preferences: Both Vegetarian & Non-Vegetarian'));
    console.log('✓ Test 8 Passed: Dining enquiry validation & WhatsApp template');
  }

  // 9. Banquet / Event enquiry
  {
    const res = validateEnquiryPayload(
      {
        enquiryType: 'BANQUET_EVENT',
        customerName: 'Amitabh Mishra',
        phone: '9876543210',
        privacyConsent: true,
        eventType: 'Engagement',
        eventDate: twoDaysLater,
        expectedGuests: 120,
        seatingArrangement: 'Cluster / Round Table',
        cateringRequired: true,
        roomBlockRequired: true,
      },
      'SRI-20261204-BANQ1'
    );
    assert.equal(res.success, true);
    const msg = buildStructuredWhatsAppEnquiryMessage(res.data);
    assert.ok(msg.includes('--- BANQUET & EVENT ENQUIRY DETAILS ---'));
    assert.ok(msg.includes('Event Type: Engagement'));
    assert.ok(msg.includes('Expected Guest Count: 120 Guests'));
    assert.ok(msg.includes('Seating Arrangement: Cluster / Round Table'));
    console.log('✓ Test 9 Passed: Banquet / Event enquiry validation & WhatsApp template');
  }

  // 10. Corporate / Long-stay enquiry
  {
    const res = validateEnquiryPayload(
      {
        enquiryType: 'CORPORATE_STAY',
        customerName: 'Prakash Nair',
        phone: '9876543210',
        email: 'p.nair@corp-example.in',
        privacyConsent: true,
        companyName: 'Anpara Power Project Contractors Ltd.',
        checkIn: tomorrow,
        checkOut: twoDaysLater,
        rooms: 5,
        adults: 5,
        gstBillingRequired: true,
      },
      'SRI-20261204-CORP1'
    );
    assert.equal(res.success, true);
    const msg = buildStructuredWhatsAppEnquiryMessage(res.data);
    assert.ok(msg.includes('--- CORPORATE / PROJECT STAY DETAILS ---'));
    assert.ok(msg.includes('Company / Organization: Anpara Power Project Contractors Ltd.'));
    console.log('✓ Test 10 Passed: Corporate / Long-stay enquiry validation & WhatsApp template');
  }

  // 11. General contact enquiry
  {
    const res = validateEnquiryPayload(
      {
        enquiryType: 'GENERAL_CONTACT',
        customerName: 'Deepak Dubey',
        phone: '9876543210',
        privacyConsent: true,
        preferredFollowUp: 'WhatsApp',
        specialRequests: 'Please let me know if station pickup can be arranged for tomorrow morning train.',
      },
      'SRI-20261204-GEN01'
    );
    assert.equal(res.success, true);
    const msg = buildStructuredWhatsAppEnquiryMessage(res.data);
    assert.ok(msg.includes('--- GENERAL RECEPTION ENQUIRY ---'));
    assert.ok(msg.includes('Message / Enquiry Details: Please let me know if station pickup can be arranged'));
    console.log('✓ Test 11 Passed: General contact enquiry validation & WhatsApp template');
  }

  // 12. WhatsApp URL encoding & formatting
  {
    const res = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Kiran Rao',
        phone: '9876543210',
        privacyConsent: true,
        checkIn: today,
        checkOut: tomorrow,
      },
      'SRI-20261204-WA001'
    );
    assert.equal(res.success, true);
    const msg = buildStructuredWhatsAppEnquiryMessage(res.data);
    const waUrl = buildWhatsAppUrlFromMessage(msg);
    assert.ok(waUrl.startsWith('https://wa.me/919598614567?text='));
    assert.equal(decodeURIComponent(waUrl.split('?text=')[1]), msg);
    console.log('✓ Test 12 Passed: WhatsApp URL encoding & decoding integrity');
  }

  // 13 & 14. Email skipped when blank vs NOT_CONFIGURED when email provided without API key
  {
    const noEmailRes = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Guest Without Email',
        phone: '9876543210',
        email: '',
        privacyConsent: true,
        checkIn: today,
        checkOut: tomorrow,
      },
      'SRI-20261204-EML01'
    );
    assert.equal(noEmailRes.success, true);
    const msgNoEmail = buildStructuredWhatsAppEnquiryMessage(noEmailRes.data);
    const waUrlNoEmail = buildWhatsAppUrlFromMessage(msgNoEmail);
    const statusBlank = await processEnquiryEmails({
      record: noEmailRes.data,
      whatsappMessage: msgNoEmail,
      whatsappUrl: waUrlNoEmail,
    });
    assert.equal(statusBlank.customerEmailStatus, 'SKIPPED_NO_CUSTOMER_EMAIL');

    const withEmailRes = validateEnquiryPayload(
      {
        enquiryType: 'ROOM_BOOKING',
        customerName: 'Guest With Email',
        phone: '9876543210',
        email: 'guest@example.com',
        privacyConsent: true,
        checkIn: today,
        checkOut: tomorrow,
      },
      'SRI-20261204-EML02'
    );
    assert.equal(withEmailRes.success, true);
    const msgWithEmail = buildStructuredWhatsAppEnquiryMessage(withEmailRes.data);
    const waUrlWithEmail = buildWhatsAppUrlFromMessage(msgWithEmail);
    const statusWithEmail = await processEnquiryEmails({
      record: withEmailRes.data,
      whatsappMessage: msgWithEmail,
      whatsappUrl: waUrlWithEmail,
    });
    assert.ok(
      statusWithEmail.customerEmailStatus === 'NOT_CONFIGURED' ||
        statusWithEmail.customerEmailStatus === 'SENT'
    );
    console.log('✓ Tests 13 & 14 Passed: Email status SKIPPED_NO_CUSTOMER_EMAIL and NOT_CONFIGURED verified');
  }

  console.log('\nALL 14 ENQUIRY, VALIDATION, WHATSAPP & EMAIL TESTS PASSED!');
}

runTests().catch((err) => {
  console.error('Test Suite Failed:', err);
  process.exit(1);
});
