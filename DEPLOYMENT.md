# FARC website deployment notes

## Arabic first launch

The site launches in Arabic with `flags.englishEnabled` set to `false`; server HTML uses `lang="ar"` and `dir="rtl"`. Arabic service copy, project records, contact details and optional page content are centralized in `src/lib/farc/site-content.ts`.

## Adding project work and images

Add optimized WebP variants and an entry to `src/assets/projects/images.manifest.json`, including each variant's width, height and byte size, the maximum width, aspect ratio and representative background color. Use the image preparation script before updating the manifest. Add factual project details and references to those manifest keys in `site-content.ts`; select only approved images for each project's `gallery` and for service image lists. The UI image lists are built from the shared content module.

Images held for review are intentionally omitted from the public image lists in `site-content.ts`. Keep them out of all page and service image arrays until FARC approves them for publication. Never link to a held image directly in a component.

## Contact details

The address, phone, email and Instagram link come from FARC's supplied website content document. WhatsApp currently uses the office landline shown in the shared content. Update that centralized record when FARC supplies a confirmed number.

## Search and domain setup

Do not use a reference website's domain as this site's origin. Once the production HTTPS origin is known, set `VITE_SITE_URL` and run `node scripts/generate-sitemap.mjs`. The script writes the five content pages and `/privacy` to the sitemap and updates `public/robots.txt`. Do not create or attribute a sitemap before the real domain is known.

Set `VITE_SEARCH_CONSOLE_VERIFICATION` only when the production verification token is available. Canonical links are omitted until a real origin is configured.

## Consent and tracking

Marketing scripts stay disabled until the visitor accepts analytics. Vendor tags load through `activateTracking()` in `src/lib/farc/tracking.ts`; keep that gate in place. Configure `VITE_GTM_ID` or `VITE_GA4_ID`; if both are present, GTM owns analytics. Meta and TikTok tags can be configured with `VITE_META_PIXEL_ID` and `VITE_TIKTOK_PIXEL_ID`.

## Optional content to add later

- Urban planning image and approved text
- Business hours and a map link
- Additional approved projects
- English content after approval, enabled with `englishEnabled` in the shared content module
