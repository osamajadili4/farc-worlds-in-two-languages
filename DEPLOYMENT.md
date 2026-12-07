# FARC website configuration

## Company content
- Replace the generated illustrative images and concept records in `src/lib/farc/content.ts` with authorized FARC portfolio content.
- Official WhatsApp and Instagram were verified from https://www.farc.com.sa/en on 6 December 2026.
- Supply the official email, office address and opening hours; none were invented.
- Construction and execution are omitted because they were not confirmed by the official reference.
- Homepage partner links match the official site's M Designs and Jinan Fadak links. No certifications or affiliation claims were inferred.

## Publishing and search
- Set `VITE_SITE_URL` to the actual published HTTPS origin. Canonical URLs remain omitted until it is known.
- Run `VITE_SITE_URL=https://your-actual-domain node scripts/generate-sitemap.mjs` before deployment to generate the absolute XML sitemap and its robots reference. The shipped sitemap is deliberately empty until then, with no invented domain.
- Set `VITE_SEARCH_CONSOLE_VERIFICATION` for the real verification code.
- Each content page has independent title, description and social metadata. Relative asset URLs are not emitted as social-image tags; hosting can supply its preview.
- Review the privacy notice with the company before enabling advertising tools.

## Consent and tracking
- All tracking is off until analytics consent. Language and consent preferences are essential browser storage.
- Set either `VITE_GTM_ID` or `VITE_GA4_ID`. When both are set, GTM owns analytics to prevent duplicate loading.
- Set `VITE_META_PIXEL_ID` / `VITE_TIKTOK_PIXEL_ID` to load those pixels directly after consent; do not also add them in GTM, or events double-count.
- Supported events: `page_view`, `whatsapp_click`, `email_click`, `contact_cta_click`, `ViewContent` (project detail views and category filters; content_name, content_category).
- Revoking consent reloads the page to unload previously initialized vendor scripts.
- No backend, enquiry storage or external service credentials are needed.