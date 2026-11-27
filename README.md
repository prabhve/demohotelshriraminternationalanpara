# Hotel Shri Ram International – Anpara, Sonbhadra (Official Web Application)

Official hospitality website, WhatsApp reservation enquiry platform, and AI travel concierge for **Hotel Shri Ram International**, located at Auri More, Near Police Station, NH-75, Anpara, Sonbhadra, Uttar Pradesh – 231225 (`24.2076875° N, 82.7676875° E`).

## Key Features
1. **Verified Property Architecture & Visual Honesty**: Built strictly around verified Anpara property data with zero fabricated tariffs, fake review counts, or stock hotel photography.
2. **Dynamic WhatsApp Click-to-Chat Booking Engine**: Validates stay dates, guest counts, stay purpose (Business/Family/Group/General), and privacy consent, dynamically formatting a structured WhatsApp enquiry to `+91 95986 14567` with popup-fallback handling and optional Firestore persistence.
3. **Firebase Authentication & Hardened Firestore Database**: Guests can sign in with Google to save and manage their reservation enquiry history under zero-trust security rules (`firestore.rules`).
4. **Google Maps Platform Location Explorer**: Interactive `@vis.gl/react-google-maps` map centered at `24.2076875, 82.7676875` with `AdvancedMarker` and instant turn-by-turn directions to Auri More, Anpara.
5. **Bilingual English & Hindi (`हिन्दी`) Experience**: Instant language toggle for regional and corporate guests visiting the Anpara–Singrauli energy corridor.
6. **Sonbhadra AI Travel Concierge & Hospitality Studio**: Server-side `@google/genai` integration offering Maps & Search grounded local travel guidance, voice note transcription, spoken audio guides (TTS), real-time Live voice concierge, media understanding, and promotional visual/video concept tools.

## Local Setup & Deployment

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Copy `.env.example` to `.env` and configure:
   - `GEMINI_API_KEY`: Server-side Gemini API key
   - `VITE_GOOGLE_MAPS_API_KEY`: Google Maps JavaScript API key
   - `VITE_HOTEL_WHATSAPP_NUMBER`: Defaults to `919598614567`

3. **Run Development Server (Express + Vite on Port 3000)**
   ```bash
   npm run dev
   ```

4. **Production Build & Start**
   ```bash
   npm run build
   npm start
   ```
