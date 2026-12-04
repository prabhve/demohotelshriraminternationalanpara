# HOTEL SOURCE AUDIT
## Hotel Shri Ram International — Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, UP 231225

This document records the complete multi-source research audit conducted for **Hotel Shri Ram International (Anpara, Sonbhadra)**, detailing what was discovered on each external platform, what conflicted across sources, what third-party data was excluded due to cross-city contamination or lack of verification, and how the Next.js codebase enforces data integrity.

---

## 1. Audited Public Sources (Anpara Property Only)

### A. Google Maps
- **URL**: `https://www.google.com/maps/place/Hotel+Shri+Ram+International/@24.1981993,82.7670737,3230m/`
- **Findings**:
  - Confirms exact highway intersection location at **Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh 231225**.
  - Confirms geospatial coordinates `24.2076875, 82.7676875` and Google Plus Code `6Q59+33M Anpara, Uttar Pradesh`.
  - Confirms proximity to **Anpara Police Station**, **NH-75 / Singrauli–Varanasi Highway Corridor**, and the **Anpara Thermal Power Station Township**.

### B. Google Hotels
- **URL**: `https://www.google.co.in/travel/hotels/entity/ChgIvoiPspH-v_oKGgwvZy8xaGYxMjRwZGsQAQ`
- **Findings**:
  - Reports public guest rating of `~3.7 / 5` across `859–862` guest reviews.
  - Lists amenities including **Free Wi-Fi**, **Free Parking**, **Air Conditioning**, **Restaurant**, **Bar / Lounge**, **Room Service**, **Full-Service Laundry**, **Child-Friendly**, **Smoke-Free Property**, **No Pets**, and **No Pool / No Spa / No Fitness Center**.
  - Reports **Chandra Shekhar Azad Eco Park, Bina** at approximately a `10–11 minute drive`.
  - Displays an automated "5-star hotel" label that lacks Ministry of Tourism (HRACC) certification; this star claim is **excluded** from all website copy and JSON-LD schema.

### C. Tripadvisor
- **URL**: `https://www.tripadvisor.in/Hotel_Review-g7132598-d13576408-Reviews-Hotel_Shri_Ram_International-Anpara_Sonbhadra_District_Uttar_Pradesh.html`
- **Findings**:
  - Confirms property listing in Anpara, Sonbhadra District, Uttar Pradesh (`d13576408`).
  - Lists `43` rooms in property metadata (conflicts with Bharatibiz `40` and Justdial `41`).
  - Currently shows `0` published written reviews on Tripadvisor.

### D. Bharatibiz
- **URL**: `https://www.bharatibiz.com/en/hotel-sriram-international-05446-274-049`
- **Findings**:
  - Lists alternate spelling **Hotel Sriram International** at Auri More, Near Police Station, Anpara, 231225.
  - Confirms primary landline telephone `05446 274 049` (`+91-5446-274049`).
  - Reports `Open 24 Hours` across all days of the week.
  - Reports `40` rooms and a `2009` establishment year (both flagged as `CONFLICTED` due to differing Justdial/Tripadvisor figures).
  - Lists `https://hotelshriraminternational.com/` as an associated domain (marked `DIRECTORY_REPORTED` / pending owner confirmation).

### E. Restaurant Guru
- **URL**: `https://restaurant-guru.in/Hotel-sriram-international-Anpara`
- **Findings**:
  - Confirms on-site dining and restaurant operations at Hotel Shri Ram International, Anpara.
  - Displays an algorithmic price-per-person estimate (`₹920–₹2,300`); this estimate is **excluded** from the website until the hotel owner supplies the official printed menu.

### F. Justdial
- **URL**: `https://www.justdial.com/Sonbhadra/Restaurants-with-Available-for-Functions-in-Dalla/nct-10408936-att-res410`
- **Findings**:
  - Reports a public rating of `3.7 / 5` based on `851` ratings.
  - Confirms availability of restaurant and function/event facilities.
  - Reports `41` rooms and a `2015` establishment year in directory metadata (flagged as `CONFLICTED`).

---

## 2. Documented Conflicts & Resolution Policy

| Attribute | Source A | Source B | Source C | Website Resolution |
| :--- | :--- | :--- | :--- | :--- |
| **Total Room Count** | Bharatibiz: `40 rooms` | Justdial: `41 rooms` | Tripadvisor: `43 rooms` | Marked `CONFLICTED`. Removed all fixed `"40 rooms"` claims from hero, pages, meta tags, and Schema.org `numberOfRooms`. Disclosed transparently in `/src/data/hotel/room-inventory.ts` and the Accommodation / FAQ pages. |
| **Establishment Year** | Bharatibiz: `2009` | Justdial: `2015` | — | Marked `CONFLICTED`. Removed single-year founding assertions; documented in `/src/data/hotel/history.ts` and About / FAQ sections. |
| **Star Classification** | Google Hotels: `5-star badge` | HRACC Registry: `Unlisted` | — | Marked `CONFLICTED`. Excluded all star-rating claims and Schema.org `starRating` properties. |

---

## 3. Excluded Third-Party & Cross-City Data (Zero-Fabrication Guardrails)

1. **Varanasi Property Room Tiers Excluded**:
   - Room names such as *Executive Room*, *Super Deluxe Room*, *Family Room (4 Bedded)*, and *Maharaja Suite* belong to a similarly named hotel in Varanasi and were **completely excluded** from the Anpara website.
   - Until the Anpara owner confirms internal room tier names, accommodation is presented under the honest, photo-backed category **Air-Conditioned Guest Room (General Accommodation)**.
2. **Lucknow / Unrelated Banquet Portal Figures Excluded**:
   - Banquet hall capacity estimates (`100 / 200 / 250 guests`) and per-plate catering estimates (`₹600–₹700`) found on unrelated regional portals (such as Lucknow listings) were **excluded**.
   - The Banquet section instead provides an interactive **Banquet & Event Enquiry Workflow** capturing event type, expected guest count, preferred date, and seating arrangement (*Theatre Style*, *Cluster / Round Table*, *Classroom / Conference*, *Reception / Floating*, *Custom Layout*).
3. **Unverified Exact Kilometre Claims Removed**:
   - Earlier hardcoded claims of `"1.0 km from Anpara Railway Station"` and `"2.0 km from Anpara Bus Stand"` were removed across all pages, emails, WhatsApp summaries, and SEO descriptions because exact road distance depends on the selected approach route.
   - Replaced with verified landmark references (**Auri More, Near Police Station, NH-75**, Plus Code `6Q59+33M`, and Google Hotels' reported `~10–11 min drive` to **Chandra Shekhar Azad Eco Park, Bina**).
4. **Fabricated Guest Testimonials Excluded**:
   - The website displays **zero invented personal review quotes**. Instead, `GuestExperiencesSection.tsx` presents separate source-attributed cards for **Google Hotels & Google Maps** (`~3.7/5`, `859–862` reviews), **Justdial** (`3.7/5`, `851` ratings), and **Tripadvisor** (`0` written reviews), alongside direct outbound verification links.
