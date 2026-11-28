# Google Search Console, Bing Webmaster Tools & IndexNow Setup Guide
## Hotel Shri Ram International — Anpara, Sonbhadra, Uttar Pradesh 231225

---

## 1. Environment Variables Configuration (Vercel Project Settings)

Configure the following environment variables in **Vercel Dashboard → Project Settings → Environment Variables** (and see `/.env.example`):

| Variable Name | Recommended Production Value | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://demohotelshriraminternationalanpara.vercel.app` *(or `https://hotelshriraminternational.com` once custom domain is live)* | Sets canonical URLs, Open Graph URLs, Schema.org `@id` base, `robots.txt` host, and `sitemap.xml` URLs. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | *(Your Google Search Console HTML tag code)* | Automatically renders `<meta name="google-site-verification" content="..." />` on all pages. |
| `NEXT_PUBLIC_BING_VERIFICATION` | *(Your Bing Webmaster Tools `msvalidate.01` code)* | Automatically renders `<meta name="msvalidate.01" content="..." />` on all pages. |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | *(e.g. `G-XXXXXXXXXX`)* | Enables privacy-safe Google Analytics 4 conversion tracking (`whatsapp_click`, `booking_form_submission`, `phone_call_click`, `directions_click`). |
| `NEXT_PUBLIC_ALLOW_AI_TRAINING_BOTS` | `true` *(or `false`)* | Controls whether bulk AI training bots (`GPTBot`, `CCBot`, `Google-Extended`) are allowed in `/robots.txt` while keeping `OAI-SearchBot` and `PerplexityBot` enabled. |
| `INDEXNOW_KEY` | *(32-character hex key)* | Enables `/api/indexnow` instant URL submission to Bing and IndexNow partners. |

---

## 2. Google Search Console (GSC) Verification & Sitemap Submission

1. Go to [Google Search Console](https://search.google.com/search-console).
2. Add a **URL Prefix** property for `https://demohotelshriraminternationalanpara.vercel.app/` (or a **Domain** property via DNS TXT record when your custom domain is active).
3. Copy the verification token from the **HTML tag** method and add it as `NEXT_PUBLIC_GSC_VERIFICATION` in Vercel, then redeploy.
4. Once verified, open **Sitemaps** in the left sidebar and submit:
   ```text
   https://demohotelshriraminternationalanpara.vercel.app/sitemap.xml
   ```
5. Use the **URL Inspection Tool** to request indexing for all 9 canonical routes:
   - `/`
   - `/about`
   - `/accommodation`
   - `/dining`
   - `/facilities`
   - `/gallery`
   - `/location`
   - `/contact`
   - `/faq`

---

## 3. Bing Webmaster Tools & IndexNow Instant Notification

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters) and import your verified site directly from Google Search Console (or verify via `NEXT_PUBLIC_BING_VERIFICATION`).
2. Submit `https://demohotelshriraminternationalanpara.vercel.app/sitemap.xml`.
3. **Triggering IndexNow (`/api/indexnow`)**:
   - Inspect current canonical URLs queued for IndexNow:
     ```bash
     curl https://demohotelshriraminternationalanpara.vercel.app/api/indexnow
     ```
   - Push all 9 canonical URLs to IndexNow after a deployment (requires `INDEXNOW_KEY` set in environment variables and the corresponding `/public/<INDEXNOW_KEY>.txt` file):
     ```bash
     curl -X POST https://demohotelshriraminternationalanpara.vercel.app/api/indexnow \
       -H "Content-Type: application/json" \
       -d '{}'
     ```

---

## 4. Custom Domain Migration Checklist (`hotelshriraminternational.com`)

When migrating from `https://demohotelshriraminternationalanpara.vercel.app` to a custom domain:
1. Add the custom domain in **Vercel → Settings → Domains**.
2. Update `NEXT_PUBLIC_SITE_URL=https://hotelshriraminternational.com` in Vercel Environment Variables and trigger a production build.
3. Verify that `/robots.txt`, `/sitemap.xml`, canonical tags, and JSON-LD `@id` values automatically reflect the new domain.
4. Add the new domain property in Google Search Console and Bing Webmaster Tools and submit the updated `/sitemap.xml`.
