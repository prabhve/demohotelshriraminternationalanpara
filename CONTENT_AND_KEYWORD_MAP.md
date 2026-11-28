# Content, Route & Keyword Map (SEO + Local SEO + AEO + GEO)
## Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, UP 231225

---

## 1. Canonical Route & Keyword Architecture

Every indexable route targets a distinct search intent cluster with a unique `<title>`, `<meta name="description">`, single `<h1>`, self-referencing canonical URL, and linked Schema.org `@graph`.

| Route Path | Page Key | Primary Search Intent & Target Keywords | Unique H1 Heading | Schema.org `@graph` Entities |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `home` | `Hotel Shri Ram International Anpara`, `Hotel Sriram International Anpara`, `hotel in Anpara Sonbhadra`, `hotel at Auri More Anpara`, `होटल श्री राम इंटरनेशनल अनपरा` | `Hotel Shri Ram International` *(with Auri More, Near Police Station, Anpara subheading)* | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage` |
| `/about` | `about` | `about Hotel Shri Ram International Anpara`, `Hotel Sriram International Sonbhadra 231225`, `3 storey hotel in Anpara` | `About Hotel Shri Ram International — Auri More, Anpara, Sonbhadra` | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList` |
| `/accommodation` | `accommodation` | `AC rooms in Anpara`, `40 guest rooms hotel Anpara`, `corporate stay near Anpara Thermal Power Station`, `hotel near Hindalco Renusagar` | `Accommodation & Guest Rooms at Hotel Shri Ram International, Anpara` | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList` |
| `/dining` | `dining` | `Platinum Cafe Anpara`, `Hills Bar and Lounge Anpara`, `multicuisine restaurant in Anpara Auri More`, `North Indian restaurant Anpara` | `Dining at Hotel Shri Ram International — Multicuisine Restaurant, Platinum Cafe & Hills Bar` | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList` |
| `/facilities` | `facilities` | `banquet hall in Anpara`, `conference hall in Anpara Sonbhadra`, `hotel with parking and elevator in Anpara` | `Banquet Hall & Property Facilities at Hotel Shri Ram International, Anpara` | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList` |
| `/gallery` | `gallery` | `Hotel Shri Ram International Anpara photos`, `Platinum Cafe Anpara images`, `banquet hall Anpara photos` | `Photo Gallery — Hotel Shri Ram International, Auri More, Anpara` | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList` |
| `/location` | `location` | `hotel near Anpara Railway Station`, `hotel near Anpara Police Station Auri More`, `NH-75 hotel Anpara directions`, `6Q59+J83 Anpara` | `Location, Map & Directions — Hotel Shri Ram International, Anpara` | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList` |
| `/contact` | `contact` | `Hotel Shri Ram International Anpara contact number`, `Hotel Sriram International Anpara phone WhatsApp`, `book hotel in Anpara` | `Contact & Book Hotel Shri Ram International — Auri More, Anpara` | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList` |
| `/faq` | `faq` | `Hotel Shri Ram International Anpara check-in time`, `distance from Anpara Railway Station to Hotel Shri Ram International` | `Frequently Asked Questions — Hotel Shri Ram International, Anpara` | `Hotel`, `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage` |

---

## 2. AEO & GEO Conversational Query Coverage

The 10 bilingual FAQs in `/src/config/hotelConfig.ts` (rendered on `/` and `/faq` with `FAQPage` JSON-LD) directly answer the highest-frequency conversational prompts asked on Google AI Overviews, ChatGPT Search, Perplexity, and voice search:

1. **Property Location**: *"Where is Hotel Shri Ram International located?"* → Auri More, Near Police Station, NH-75, Anpara, Sonbhadra District, Uttar Pradesh 231225 (`1.0 km` from Anpara Railway Station).
2. **Entity Disambiguation**: *"Is Hotel Shri Ram International in Anpara different from similarly named hotels in Varanasi?"* → Explicit confirmation that the Anpara, Sonbhadra (PIN 231225) property is completely independent.
3. **Room Availability & Tariff Process**: *"How can I check room availability and current tariffs?"* → Direct front-desk quote via WhatsApp (`+91 95986 14567`) or landline (`05446 274049`).
4. **WhatsApp Booking Confirmation Logic**: *"Does sending a WhatsApp message automatically confirm a room reservation?"* → Clarifies that the form prepares a structured WhatsApp enquiry and reception confirms live availability.
5. **Check-In & Check-Out Schedule**: *"What are the check-in and check-out timings?"* → Check-in `11:00 AM`, check-out `11:30 AM`.
6. **Room Count & In-Room Amenities**: *"How many guest rooms does Hotel Shri Ram International have and what amenities are included?"* → `40` furnished AC rooms across `3` floors with double beds, seasonal heaters, attached hot/cold water bathrooms, TV, wardrobe, Wi-Fi, and room service.
7. **Railway Station & Power Project Proximity**: *"How far is the hotel from Anpara Railway Station and Anpara Thermal Power Station?"* → `1.0 km` (~3 mins) from Anpara Railway Station, `2.0 km` from Anpara Bus Stand, and `3.5–4.2 km` (~8–10 mins) from Anpara Thermal Power Station & Hindalco Renusagar Power Plant.
8. **On-Site Dining & Lounge**: *"Does the hotel have an in-house restaurant, Platinum Cafe, and Hills Bar & Lounge?"* → Confirms ground-floor Platinum Cafe canopy, multicuisine restaurant (North Indian & Chinese), room service, and Hills Bar & Lounge.
9. **Banquet Hall & Parking**: *"Is there a banquet hall and on-site vehicle parking at the property?"* → Confirms indoor AC banquet & conference hall with raised stage and forecourt parking at Auri More on NH-75.
10. **Building Infrastructure**: *"Does the building have an elevator and power backup generator?"* → Confirms passenger elevator across all 3 floors and backup generator.
