# GSC, GA4 & IndexNow Deployment Runbook — Evenza Hospitality Services

## 1. Google Analytics 4 (`VITE_GA4_ID`)
The codebase includes a Consent Mode v2-safe GA4 & Core Web Vitals telemetry loader at `src/lib/analytics.ts`. It stays completely dormant (zero third-party tracker scripts injected) unless `VITE_GA4_ID` is defined at build time.

**To enable live GA4 tracking in Vercel:**
1. Create a GA4 Web Stream for `https://evenzaa-sable.vercel.app` and copy the Measurement ID (e.g. `G-XXXXXXXXXX`).
2. In **Vercel Project Settings -> Environment Variables**, add:
   - Name: `VITE_GA4_ID`
   - Value: `G-XXXXXXXXXX`
3. Trigger a production redeploy so `import.meta.env.VITE_GA4_ID` is bundled.
4. Tracked events emitted automatically:
   - `form_submit` (`contact_quote_form`, `contact_page_form`, `join_our_team_form`, `volunteer_quick_register`)
   - `whatsapp_click` (`hero`, `floating_widget`, `contact_*`)
   - `phone_click`, `email_click`
   - `web_vital` (`LCP`, `CLS`, `INP` with metric rating)
   - UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`) & `gclid` first-touch session attribution via `sessionStorage`.

## 2. Supabase Lead Capture (`public.leads`)
All quote and talent registration forms write directly to the Supabase `public.leads` table via `src/lib/leads.ts`, returning an immediate user-facing ticket (`EVZ-XXXXXX`). If offline or Supabase returns an error, submissions safely fall back to `localStorage` (`evenza_leads_fallback_v1`) so zero user leads are lost while still handing off cleanly to WhatsApp without forced `setTimeout` redirects.

## 3. Google Search Console (`mcp-gsc` Batched Workflow)
Use `scripts/gsc-batches.mjs` to inspect all canonical URLs in <=10-URL URL Inspection API batches (respecting GSC quota limits) and verify redirect consolidation (`71 -> 64` SEO pages):

```powershell
node scripts/gsc-batches.mjs --json
```

**Recommended GSC Verification Checklist:**
1. Submit updated sitemap: `https://evenzaa-sable.vercel.app/sitemap.xml` (93 canonical URLs, 0 noindex/redirected URLs).
2. Run `inspect_url_batch` over Batch 1 through Batch 10 (`node scripts/gsc-batches.mjs`).
3. Verify the 7 consolidated legacy slugs return **301 Moved Permanently** to their canonical targets (`vercel.json`) and have been removed from `sitemap.xml`:
   - `/hospitality-staff-jaipur` -> `/hospitality-team-jaipur`
   - `/wedding-event-staff-jaipur` -> `/wedding-staff-jaipur`
   - `/corporate-event-staff-jaipur` -> `/corporate-event-staffing-jaipur`
   - `/hospitality-manpower-jaipur` -> `/hospitality-team-jaipur`
   - `/event-staffing-rajasthan` -> `/event-manpower-rajasthan`
   - `/volunteer-in-jaipur` -> `/volunteering-jaipur`
   - `/volunteering-rajasthan` -> `/volunteering-jaipur`
4. Query GSC Search Analytics (`search_analytics`) with regex `(jaipur|hospitality|wedding|corporate|volunteer|2027|vendor|manpower)` to monitor impressions and confirm zero cannibalization overlap across consolidated pairs.

## 4. IndexNow Instant Ping (Bing / Yandex / Seznam / Naver)
1. Generate a 32-character hex key (e.g. `node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"`).
2. Save that plain key text inside `public/<YOUR_KEY>.txt` so `https://evenzaa-sable.vercel.app/<YOUR_KEY>.txt` serves HTTP 200 with exact key contents.
3. POST updated canonical URLs after deploy:
```powershell
node scripts/gsc-batches.mjs --indexnow-key "<YOUR_KEY>"
```

## 5. Offline Digital PR & Authority Priorities (No Fabricated Claims)
- Register official **Google Business Profile** in Jaipur (`Choti Chaupad, Jaipur, Rajasthan 302002`) as **Event Management Company / Employment Agency** (Service Area Business across Jaipur, Udaipur, Jodhpur, Ajmer, Kota, Delhi NCR).
- Publish verified profiles on **WedMeGood, WeddingWire India, Clutch, Justdial, Sulekha, IndiaMART, and EventFAQs** using identical NAP (`Evenza Hospitality Services`, `+91 91617 10849`, `Choti Chaupad, Jaipur, Rajasthan 302002`).
- Request post-event client reviews from verified wedding planners, JECC exhibitors, and corporate procurement teams rather than fabricating ratings or third-party media badges.
