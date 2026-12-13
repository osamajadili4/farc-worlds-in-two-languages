# FARC website deployment notes

## Arabic first launch

The site launches in Arabic with `flags.englishEnabled` set to `false`. Server HTML uses `lang="ar"` and `dir="rtl"`. Arabic page copy, contact details, project records and service data live in `src/lib/farc/site-content.ts`.

## Contact details

The address, phone, email and Instagram link come from FARC's supplied website content document. The WhatsApp link currently uses the office landline, `+966 13 808 2521`, because a mobile number is pending confirmation. Confirm that WhatsApp is registered on this landline or provide the approved mobile number before publishing.

## Search and domain setup

Do not use the reference website's domain as this site's origin. Once the real HTTPS origin is known, set `VITE_SITE_URL` and run `node scripts/generate-sitemap.mjs`. The script writes only `/`, `/about`, `/services`, `/projects`, `/contact` and `/privacy` to the sitemap and updates `public/robots.txt`.

Set `VITE_SEARCH_CONSOLE_VERIFICATION` only when the production verification token is available. Canonical links are omitted until a real origin is configured.

## Consent and tracking

Marketing scripts stay disabled until the visitor accepts analytics. Vendor tags load through `activateTracking()` in `src/lib/farc/tracking.ts`; keep that gate in place. Supported click events include WhatsApp and email placements in the header, hero, home final block, services and projects CTA, contact page and footer.

Set `VITE_GTM_ID` or `VITE_GA4_ID`; if both are present, GTM owns analytics. Meta and TikTok tags can be configured with `VITE_META_PIXEL_ID` and `VITE_TIKTOK_PIXEL_ID`. Avoid configuring the same vendor both directly and through GTM.

No contact form, backend storage or third-party embeds are used.
