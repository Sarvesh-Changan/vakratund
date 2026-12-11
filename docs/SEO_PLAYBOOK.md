# Local SEO playbook

## Keyword to URL map

One primary intent belongs to one indexable URL. The proposed landing URLs below remain drafts until their facts and quality checks are approved. Keep the existing service detail pages as the canonical target until the landing workflow and page content are ready; do not publish duplicate service/landing pairs.

| Primary search intent | Primary URL | State |
|---|---|---|
| construction company in Thane | `/construction-company-thane` | Draft required |
| structural audit in Thane | `/structural-audit-thane` | Draft required; current service URL `/services/structural-repairs-rehabilitation` |
| waterproofing contractor in Thane | `/waterproofing-contractor-thane` | Draft required; current service URL `/services/waterproofing-solutions` |
| building repair contractor Thane | `/building-repair-contractor-thane` | Draft required; current service URL `/services/structural-repairs-rehabilitation` |
| redevelopment PMC Thane | `/redevelopment-pmc-thane` | Draft required; current service URL `/services/redevelopment-project-management` |
| turnkey construction Thane | `/turnkey-construction-thane` | Draft required; current service URL `/services/pmc-turnkey-project-development` |
| porta house fabrication Thane | `/porta-house-fabrication-thane` | Draft required; current service URL `/services/fabrication-porta-house` |

Do not activate both URLs for the same intent without a documented distinction and a deliberate canonical/internal-link plan. The client must confirm locality coverage before naming any areas beyond Thane and Mumbai.

## Monthly checklist

- Review Search Console Performance by query and page for the last 28 days and compare with the prior period.
- Review indexing, excluded pages, duplicate canonical reports, crawl errors and sitemap processing.
- Inspect branded and service queries separately; compare impressions, clicks, CTR and average position without treating average position as a guarantee.
- Check real lead quality against landing page and UTM source; preserve `gbp` as the source for Google Business Profile links.
- Verify published service/project facts, image alt text, internal links and last-updated dates after real edits.
- Check Core Web Vitals field data in Search Console and CrUX/PageSpeed Insights. Performance work is tracked in `PERFORMANCE_REPORT.md`.
- Remove draft or no-longer-valid URLs from internal links and confirm sitemap membership follows indexability.

## Reading Search Console

Use the Performance report with a 28-day comparison. Filter by query to see demand and by page to see which URL owns that intent. A rising impression count with low CTR can indicate a title/snippet mismatch; impressions without clicks do not prove qualified demand. Inspect the URL in URL Inspection to see Google's selected canonical, crawl/render state and last crawl. Use Page indexing to distinguish deliberate exclusions (draft, thank-you, filtered views) from errors. Submit the production sitemap only after the production domain is verified.

## Adding a local page

1. Confirm that the client can substantiate the service, locality and related work; get permission for named clients, photos and testimonials.
2. Choose one primary intent and check Search Console and the URL map for an existing owner.
3. Draft original copy from `CONTENT.md`, approved Track Record entries and client-approved process details. Do not use city-name substitutions or generic filler to reach a word count.
4. Keep the page draft/noindex and out of the sitemap until the CMS checklist reports: at least 600 unique words; no `TODO(client)` markers; unique title and description; one related project/track-record entry; at least three visible FAQs; and two or more useful internal links. Run the 40% text similarity warning against other local pages.
5. Confirm one H1, descriptive headings, useful image alt text, breadcrumb, self canonical, appropriate Service/Breadcrumb JSON-LD, CTA and mobile rendering.
6. Publish only after client approval. Confirm the page returns 200, is indexable and appears in the sitemap, then add contextual internal links and inspect it in Search Console.

The current application has service records and page-level SEO fields, but does not yet implement the structured local-landing content type or this quality gate. Do not mark these draft steps complete until that capability is delivered.

## Editorial rules

- Use one page title and description per URL. Put the main service phrase near the beginning and the brand at the end; preview rendered titles to avoid duplicated brand suffixes.
- Keep headings useful to visitors. Use one H1 and a logical H2/H3 outline.
- Use visible business facts only. No invented address, hours, coordinates, awards, ratings, reviews, service areas or guarantees.
- Keep client names private unless the explicit project permission flag is enabled.
- Use related-service and related-work links based on real records. Every priority page should be reachable within three clicks.
- Keep query/filter views out of the index; canonicalize them to the base collection page.
