# Technical SEO audit and implementation report

Audit date: 2026-12-11 (workspace date). Scope: repository implementation review. A live HTTP crawl, Search Console inspection and field Core Web Vitals check were not possible from the repository alone; production domain, database content and crawl access were not supplied. This report does not claim those checks passed.

## Before and after

| Area | Before | Change / current result |
|---|---|---|
| Canonical metadata | Shared metadata helper emitted canonicals against `NEXT_PUBLIC_SITE_URL`; no request host enforcement | Kept canonical generation and added `proxy.ts`: configured production URL redirects alternate custom hosts with 301; `.vercel.app` responses receive `X-Robots-Tag: noindex, nofollow` and canonical Link header to the configured domain. Requires production `NEXT_PUBLIC_SITE_URL` to be the chosen HTTPS canonical domain. |
| Search parameter pages | Gallery page metadata already set `noindex,follow`; other query URLs had no global response directive | Proxy adds `X-Robots-Tag: noindex, follow` and a base-path canonical Link on search-parameter responses when the canonical origin is configured. `robots.txt` does not block query URLs, so crawlers can see these directives. Test against the deployed Vercel runtime. |
| Sitemap | Included a synthetic current lastmod for static URLs and emitted frequency/priority | Static URLs without a stored content update omit `lastModified`; stored PageSeo/service/project updates retain dates; priority and change frequency removed. Sitemap still depends on live DB records. |
| Admin indexing | Admin protection was auth-gated, with no route-group-wide robots metadata | Added `noindex,nofollow,nocache` metadata to `/admin/**`. |
| Search engine verification | No Search Console/Bing verification metadata configuration | Added optional `NEXT_PUBLIC_GSC_VERIFICATION` and `NEXT_PUBLIC_BING_VERIFICATION` metadata values. |
| Metadata, breadcrumbs, schema | Existing metadata builder, service/project SEO fields, breadcrumb, FAQ, Service, LocalBusiness and Track Record ItemList builders/tests | Retained existing implementation. Verify rendered output with deployed pages and schema validator. |
| Gallery filters | Existing filtered gallery canonical/noindex behavior | Retained. Query URL directive also added at response level. |
| Legacy URLs | Redirect config existed but empty pending client input | Remains empty; client must provide old paths and destination mapping. |
| Local landing pages | Three reserved local service slugs existed, but no independent landing CMS/quality gate; paths differed from requested direct URLs | These three service detail paths now emit `noindex` and are omitted from the sitemap until the content workflow is implemented. Requested standalone landing URLs and their CMS/quality gate are not delivered. |
| Performance | Existing `docs/PERFORMANCE_REPORT.md`; performance task owns Core Web Vitals | No live LCP/CLS/INP data available here; verify production field data. |

## Repository audit findings and limitations

- Public URLs are partly database-driven (published services, projects, page SEO and gallery records), so a complete URL/status/orphan/link/image crawl requires a seeded production-like database or live host. No production crawl was run; no status-code, redirect-chain, title uniqueness, H1 count, alt text, image-byte or orphan-page result is asserted.
- A local production build served `/`, `/robots.txt`, admin login, thank-you pages and a filtered gallery URL with HTTP 200. Admin and thank-you paths returned noindex response headers; the filtered gallery returned `noindex, follow`. The local sitemap request failed because the configured Neon websocket could not connect, so dynamic sitemap/status verification remains incomplete.
- No deployed production host was provided for checking HTTPS/www versus non-www redirects. The app now relies on `NEXT_PUBLIC_SITE_URL` for the canonical host; configure it as the exact verified HTTPS production origin and also configure the domain redirect at Vercel/DNS.
- No verified office address is present in the source content. The site identifies Thane and Mumbai as a service region, not as a postal address. Do not treat it as a Google Business Profile NAP address.
- The current page content model cannot satisfy the requested structured landing-page blocks, per-page checklist, 600-word check, or 40% similarity warning. Draft data and workflow require a separate reviewed implementation before those URLs can be published.
- No production Search Console, Bing, Google Business Profile, GA4 or consent state was available for verification. No analytics event/conversion changes are claimed.

## `TODO(client)` inventory

- Confirm exact canonical production domain and set `NEXT_PUBLIC_SITE_URL` to its HTTPS origin.
- Provide every legacy URL and approved destination for `src/config/legacy-redirects.ts`.
- Provide the registered and public office addresses, exact NAP, business hours, approved service areas and coordinates (if available).
- Provide/confirm Google Business Profile URL and access, Search Console/Bing verification values, and real social profile URLs.
- Confirm WhatsApp Business number, published contact phone(s), email and GA4 property/consent policy.
- Provide client permission for named projects, photos, testimonials and review excerpts.
- Approve the six proposed local landing URL slugs and page copy; supply verified localities, process details and related work; resolve all TODO markers before publishing.
- Provide real approved original work images and meaningful descriptions where current media lacks them.

## Manual launch checks

- Set `NEXT_PUBLIC_SITE_URL` to the canonical production host and configure Vercel's domain redirect for apex/www aliases. Test HTTP/HTTPS and both host variants.
- Request a production deployment URL and a preview deployment; confirm preview HTML has a main-domain canonical and `X-Robots-Tag: noindex, nofollow`.
- Crawl the production sitemap and all discovered public routes with a crawler; check status, redirect chains, unique titles/descriptions, exactly one H1, canonical, robots, heading outline, internal links, image alt/size and response time.
- Check sitemap URLs return 200 and are indexable; confirm drafts, admin, API, thank-you and filtered query URLs are excluded.
- Measure LCP, CLS and INP with PageSpeed Insights/CrUX and Search Console field data. Fix SEO-related render blocking or layout shifts with the performance owner.
- Verify the domain in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, and inspect priority URLs.
- Validate JSON-LD with Schema Markup Validator and Rich Results Test against rendered visible content. Do not add reviews/ratings until verifiable review records exist.
