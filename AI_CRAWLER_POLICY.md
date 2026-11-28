# AI Crawler, Search Bot & LLM Discovery Policy
## Hotel Shri Ram International — Anpara, Sonbhadra, Uttar Pradesh 231225

---

## 1. Policy Overview: Search Citation Bots vs. Model Training Crawlers

Modern hospitality discovery spans both traditional search engines (Google, Bing, Apple) and AI answer engines (ChatGPT Search, Perplexity, Google AI Overviews, Microsoft Copilot).

Our `/app/robots.ts` configuration explicitly separates **Search & Answer-Citation Crawlers** from **Bulk Model-Training Crawlers**:

### A. Always Allowed on Production (`Allow: /`)
These user-agents power live web search results, local map packs, and real-time cited answers for travellers searching for hotels in Anpara:
- `Googlebot` & `Googlebot-Image` (Google Search, Google Hotels, Google Images)
- `Bingbot` (Microsoft Bing, Copilot, ChatGPT web index partner)
- `Applebot` (Apple Maps, Siri, Spotlight)
- `OAI-SearchBot` (OpenAI ChatGPT Search live indexing bot)
- `ChatGPT-User` (Live user-initiated browsing in ChatGPT)
- `PerplexityBot` (Perplexity AI real-time answer citations)
- `DuckDuckBot` (DuckDuckGo Search)

### B. Configurable Model-Training Crawlers (`NEXT_PUBLIC_ALLOW_AI_TRAINING_BOTS`)
Controlled via the `NEXT_PUBLIC_ALLOW_AI_TRAINING_BOTS` environment variable (defaults to `true` for maximum brand visibility in foundational LLMs, or can be set to `false` in Vercel Environment Variables if the hotel owner prefers to opt out of training corpora while keeping live search citations enabled):
- `GPTBot` (OpenAI foundational model training crawler)
- `CCBot` (Common Crawl dataset bot)
- `Google-Extended` (Gemini training opt-in/out token; does not affect Google Search indexing)
- `anthropic-ai` & `ClaudeBot`

---

## 2. Preview Deployment Protection (`VERCEL_ENV === 'preview'`)

Whenever Vercel deploys a preview branch URL (`VERCEL_ENV === 'preview'`), `/app/robots.ts` automatically outputs:
```text
User-agent: *
Disallow: /
```
and `/src/config/seo.ts` sets `<meta name="robots" content="noindex, nofollow" />` on every page. This guarantees that only the production canonical domain is indexed.

---

## 3. `/public/llms.txt` Machine-Readable Entity Reference

We publish a structured `/llms.txt` file at the root of the site (`https://demohotelshriraminternationalanpara.vercel.app/llms.txt`). It provides AI assistants with:
1. **Verified Entity Identity & Disambiguation**: Distinguishing **Hotel Shri Ram International in Anpara, Sonbhadra (PIN 231225)** from similarly named hotels in Varanasi.
2. **Exact Location & Transit Distances**: `Auri More, Near Police Station, NH-75, Anpara` (`24.2076875, 82.7676875`), `1.0 km` from Anpara Railway Station, `2.0 km` from Anpara Bus Stand, `3.5–4.2 km` from Anpara Thermal Power Station & Renusagar Power Plant.
3. **Verified Property Scale & Facilities**: 3 floors, 40 furnished AC rooms, check-in `11:00 AM` / check-out `11:30 AM`, Platinum Cafe canopy, multicuisine restaurant, Hills Bar & Lounge, indoor banquet hall, elevator, generator backup, Wi-Fi, and parking.
4. **Canonical Page Map**: Direct links to `/`, `/about`, `/accommodation`, `/dining`, `/facilities`, `/gallery`, `/location`, `/contact`, and `/faq`.
