# Hotel Shri Ram International – Anpara, Sonbhadra (Official Web Application)

Official hospitality website and WhatsApp reservation enquiry platform for **Hotel Shri Ram International**, located at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh – 231225 (`24.2076875° N, 82.7676875° E`).

## Architecture & Selective Integration Highlights
1. **Lightweight, Zero-Cloud-Dependency Architecture**: Built with React, TypeScript, Tailwind CSS, and Motion with zero Cloud SQL, Firebase, or paid API dependencies.
2. **Selective Reuse Integration (`demohotelshriraminternational.vercel.app` vs. Current Project)**:
   - **Integrated UX Strengths**: Hero Quick-Availability Bar (synchronized with the main booking form), Accommodation Category Filter Tabs + Room Details Inspection Modal, Interactive Tabbed Culinary Specialties Showcase, Dedicated Banquet & Corporate Conference Section, Expanded Sonbhadra Industrial & Railway Proximity Cards (with distances and drive times), Interactive Bilingual FAQ Accordion, Top Scroll Progress Bar, Floating Desktop Action Dock, and Mobile Sticky Bottom Conversion Bar.
   - **Strict Visual Honesty & Identity Disambiguation**: Rejected the old deployment's third-party Unsplash stock photography (`images.unsplash.com`), unverified 4-star claim, and fabricated room tariffs (`₹1,899–₹4,999`). Retained strictly verified Anpara contact details (`+91 95986 14567`, `05446 274049`, `hotelsriraminternational2009@gmail.com`) and locally stored first-party architectural schematics under `/public/assets/hotel/`.
3. **Dynamic WhatsApp Click-to-Chat Booking Engine**: Full client-side validation, one-click Corporate Billing / Railway Station Transfer toggles, dynamic WhatsApp message generation (`https://wa.me/919598614567?text=...`), copy-to-clipboard fallback, and local browser (`localStorage`) enquiry preservation.
4. **Verified Guest Experiences Carousel**: Responsive review carousel with an interactive **"Authentic Positive Only (4.0★+ Active)"** filter and category tabs.
5. **Bilingual English & Hindi (`हिन्दी`) Support**: Instant toggle across navigation, hero, accommodation, dining, FAQs, reviews, and booking form.

## Local Setup & Commands
- `npm install` — Install dependencies
- `npm run dev` — Start development server on port 3000
- `npm run build` — Production build verification
