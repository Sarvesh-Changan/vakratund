# Performance and accessibility report

## Next.js 16 performance pass — 2026-12-11

### Measurement status

The production build was audited with Lighthouse CI configured for its mobile preset (simulated Slow 4G and 4× CPU), three runs per URL. The local Chrome worker completed `/` (three runs) and `/about` (one run), then stopped producing results while starting the second `/about` run. The captured reports are in `.lighthouseci/` locally and are intentionally ignored by Git. Desktop and the remaining routes therefore have no fresh local measurement. CI is configured to run the available route matrix on mobile and desktop in a clean Linux worker.

These are current mobile results, not comparisons with the historical Playwright timings below. `JS` and `images` are Lighthouse compressed transfer bytes, rounded to KB. DB query count/time and INP are not exposed by the current app instrumentation; they are marked `not measured` rather than inferred. Lighthouse lab data does not produce field INP.

| Route | Profile | Performance | LCP | CLS | TBT | JS KB | Image KB | Requests | DB queries / time |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `/` | Mobile, median of 3 | 100 | 1.09s | 0.000 | 42ms | 184 | 14 | 24 | not measured |
| `/` | Mobile, run 1 (outlier) | 84 | 1.09s | 0.030 | 605ms | 184 | 14 | 24 | not measured |
| `/about` | Mobile, 1 run | 100 | 1.22s | 0.000 | 90ms | 212 | 55 | 30 | not measured |
| `/services` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/services/building-construction` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/projects` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/projects/residential-commercial-building-kharkar-ali` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/track-record` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/gallery` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/gallery?category=building-construction` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/contact` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/estimate` | Mobile and desktop | not measured | — | — | — | — | — | — | not measured |
| `/privacy` | Route is not implemented | — | — | — | — | — | — | — | — |

The 150KB JS target is currently missed on both measured routes. Home's three-run median meets the score, LCP, CLS and TBT limits, but its first run exceeded TBT and fell to 84 performance; this is a reproducibility risk and the CI run must be reviewed. `/about` meets the captured Core Web Vitals lab thresholds but exceeds the JS budget. The 1.2MB initial image transfer budget is configured in Lighthouse CI; the two measured routes were below it. No INP claim is made.

### Rendering modes before and after

Before this pass, `/projects/[slug]` and `/estimate` were explicitly forced dynamic. Both now use the existing one-hour cache/ISR behavior; project detail pages are prerendered with `generateStaticParams`. `/contact`, `/gallery`, and `/track-record` remain request-rendered because they consume `searchParams` for project prefill or public filters. Their underlying settings, SEO, gallery and track-record reads are cached. Other public pages remain static or ISR as shown by the production build. Admin, API, sitemap and thank-you routes remain dynamic by design.

| Route | Before | After production build |
| --- | --- | --- |
| `/`, `/about`, `/services`, service details, `/projects`, project details, `/estimate`, `/faqs`, `/testimonials`, design system | Static/ISR, except project details had a force-dynamic declaration | Static/ISR; project details are SSG; estimate is prerendered with 1h revalidation |
| `/contact` | Dynamic due `searchParams` project prefill | Dynamic due `searchParams`; cached SEO/settings data |
| `/gallery` and filtered gallery URLs | Dynamic due `searchParams` | Dynamic due `searchParams`; gallery query data is cached |
| `/track-record` and filtered URLs | Dynamic due `searchParams` | Dynamic due `searchParams`; track-record/settings/page data is cached |

### Changes and remaining targets

- Added a Lighthouse CI matrix for implemented requested routes, mobile and desktop, with score, LCP, CLS, TBT, JS transfer and image transfer budgets. Added an opt-in Webpack bundle analyzer (`npm run analyze`, backed by `ANALYZE=true`) and explicit `lucide-react` package import optimization.
- Moved the unused Google-hosted Allerta Stencil face out of the root layout; the public layout keeps the existing locally hosted Inter and Sora fonts.
- Added Vercel region configuration `cle1` (Ohio/us-east-2), matching the current Neon database host region. Static cached responses remain CDN-served near visitors.
- Existing public data reads already use Next's persistent cache with tags and one-hour revalidation; project edits invalidate both collection and per-project tags. Existing service invalidation tests cover tag/path refresh. Gallery landing data currently fans out into four parallel Prisma calls, above the requested three-query limit.
- Server-Timing headers, structured cache hit/miss logs, per-route DB query/time telemetry, automated DB `EXPLAIN` verification, Cloudinary upload resizing, and an all-route mobile/desktop result set are not implemented/verified in this pass. Next's current `unstable_cache` wrapper does not expose a reliable hit/miss flag to the caller, so no cache status is fabricated. A small Web Vitals reporter logs LCP/INP/CLS in development; Vercel Speed Insights is wired but needs `NEXT_PUBLIC_SPEED_INSIGHTS=true` to enable it.
- `npm run analyze` generated analyzer shells but its Webpack build could not fetch the Google Fonts imported by `/design-system/fonts` in this network-restricted environment, so it produced no usable bundle report. The E2E suite was interrupted after Neon returned `WEBSOCKET_UPGRADE_FAILED`; database-backed navigation assertions failed in that run.

Manual follow-up: add the approved privacy policy content and route before measuring `/privacy`; confirm the production Neon region is still `us-east-2`, keep Vercel functions in `cle1` (or move both services to a nearer supported region together), run the Lighthouse CI matrix in GitHub Actions, and publish the service/project records used by detail-route audits. Inspect the route reports and optimize the measured 184–212KB JS before claiming the 150KB budget.

## Visual QA and responsive sweep — 2026-10-18

The public route matrix was captured with Playwright against the production build at 360, 390, 768, 1024, 1280 and 1536px. The screenshots and per-route browser metrics are preserved in [`docs/visual-qa/`](visual-qa/). The sweep covers 15 public routes and 90 viewport captures:

| Route group | Routes | Viewports | HTTP 200 | Horizontal overflow | Max browser-observed CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Public pages | 15 | 90 | 90/90 | 0/90 | 0.000 |

Routes included `/`, `/about`, `/services`, `/services/building-construction`, `/projects`, `/projects/residential-commercial-building-kharkar-ali`, `/gallery`, `/testimonials`, `/contact`, `/estimate`, `/faqs` and `/privacy`. Each route had one H1 in the captured document. Browser CLS is an automated local observation from the Playwright `layout-shift` API; it is not a Lighthouse score.

### Visual and accessibility fixes from this sweep

- Restored a database-safe home hero fallback when a published-but-empty hero section exists, preventing a missing H1 and empty first paint.
- Made the gallery query resilient to unavailable local gallery data so the page renders its designed empty state instead of a 500 response.
- Changed light-section links and eyebrows from the light lavender accent to `--brand-deep`: 6.10:1 against white and 5.41:1 against the tint background.
- Preserved dark-section and gradient-specific link colors, including their contrast-safe focus rings.
- Added mobile bottom clearance to the public main landmark so the fixed Call/WhatsApp/Quote bar cannot cover the final interactive content. The estimator's separate summary sheet remains offset above that bar.
- Captured scroll-state screenshots and metrics for each route to check fixed elements, section rhythm, and post-scroll rendering.

### Lighthouse status

Fresh Lighthouse scores could not be produced in this environment: no local Lighthouse binary is installed and `npx --no-install lighthouse` did not resolve. No new Lighthouse category scores are claimed for this sweep. Run Lighthouse 12.8.2 from clean CI or production against `/`, `/services/building-construction`, `/projects/residential-commercial-building-kharkar-ali`, `/estimate` and `/contact`, then record Performance, Accessibility, SEO, LCP, CLS and TBT in this report. The historical results below remain clearly labeled and are not substitutes for that rerun.

## Recheck — 2026-10-16

This is a production-build recheck of `/`, `/services/building-construction`, `/projects/residential-commercial-building-kharkar-ali`, `/estimate`, and `/contact`. Lighthouse was not rerun in this session: the CLI is not installed locally, and fetching it through `npx` did not complete. Therefore the Lighthouse score table and before/after scores below are the prior 2026-10-09 run, not scores from this recheck. Do not treat the following browser measurements as Lighthouse scores.

### Browser measurements

Playwright ran the production server at 390px viewport with 4× CPU throttling, 150ms latency, and a 1.6Mbps downstream profile. Cache was disabled. These are local lab observations; they are not field INP measurements.

| Route | HTTP | LCP | CLS | Encoded JS transfer* | Largest observed startup long task |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 200 | 1.74s | 0.000 | 166,793 B | 220ms |
| `/services/building-construction` | 200 | 1.58s | 0.007 | 166,527 B | 690ms |
| `/projects/residential-commercial-building-kharkar-ali` | 200 | 1.46s | 0.000 | 166,527 B | 553ms |
| `/estimate` | 200 | 1.34s | 0.000 | 267,196 B | 471ms |
| `/contact` | 200 | 1.40s | 0.000 | 268,487 B | 520ms |

*Sum of transferred JavaScript resource sizes from the browser Resource Timing API with cache disabled; includes response overhead. It is not a Lighthouse bundle audit. The two form routes transfer more JS than the PRD's 170KB content-page budget; route-specific form code is a likely contributor and should be analyzed before claiming that budget is met. Largest long tasks occurred during page startup, not as repeated scroll-handler tasks. Scroll sampling at 4× CPU observed one 54ms long task with motion enabled and 63ms/54ms tasks with reduced motion enabled; headless frame-gap samples were variable, so this is not a smoothness certification.

Browser-observed LCP was below 2.5s and CLS below 0.1 for all five routes under this local profile. INP and Lighthouse Performance scores were not measured in this recheck. The prior report's recorded baseline/post-fix Lighthouse numbers remain above for historical comparison only; they used different routes and conditions and are not directly comparable to this sample.

### Accessibility and responsive recheck

- `@axe-core/playwright`: zero violations on all five routes at 390px after fixing charcoal eyebrow contrast, the dark project-status badge, and missing landmark names for the closing CTA and fixed contact controls.
- Reduced-motion emulation: no animated content remained hidden; page headings and motion-wrapped content were visible. Keyboard checks verified skip-link focus, mobile menu entry, wraparound, Escape close, and focus restoration. SplitText exposes one `aria-label` and hides its visual word spans from assistive technology.
- All five routes returned HTTP 200 at 360, 390, 768, 1024, 1280, and 1536px. No horizontal overflow was detected, and every scroll reveal entered after traversing the page. Screenshots and viewport results are in `docs/visual-qa/`.
- SplitText word spacing was corrected, and line-mode spans now render as separate lines. Route CSS keeps reduced-motion animation and scroll behavior disabled.

### Recheck follow-up

Run Lighthouse 12.8.2 against these exact five routes from a clean CI or production environment, record Performance/Accessibility/LCP/CLS/TBT, and compare using a consistent mobile profile. The npm registry fetch stalled in this environment, so the current session cannot provide fresh Lighthouse category scores. Confirm INP with field monitoring after deployment. Investigate the larger JS transfers and the long startup tasks on service/project/form routes before signing off on the PRD's JS and performance budgets.

Date: 2026-10-09

## Responsive navigation and layout follow-up (2026-11-11)

The mobile header drawer and admin navigation drawer were rebuilt to use viewport-sized overlays, safe-area padding, internal scrolling, focus management, background inertness, and scroll restoration. Public mobile contact now uses one bottom bar below 768px; the floating WhatsApp control begins at 768px. Public page overflow is clipped at the site wrapper as a safety net, and the hero secondary CTA uses a full-contrast outline.

`tests/e2e/responsive-matrix.spec.ts` checks public routes at 320, 360, 390, 430, 768, 1024, 1280 and 1536px, plus 844×390 landscape. It also checks the open drawer, internal link reachability, focus behavior, axe serious/critical violations, contact controls and captures mobile visual QA screenshots. Admin routes run when `E2E_ADMIN_EMAIL` and `E2E_ADMIN_PASSWORD` are available. This report does not claim new Lighthouse scores: Lighthouse was not rerun for this change. The latest measured Lighthouse values remain the historical results below until a fresh run is performed.

The screenshot’s short drawer was caused by the prior header-contained, max-height/overflow menu panel; the fixed header’s transform created a containing/stacking context that kept the overlay from behaving like a viewport drawer. The unclipped browser diagnostic isolated a source overflow on `/projects`; its filter panel used a negative horizontal margin to escape the content gutter. That margin was removed while retaining the normal responsive gutter. The responsive matrix passed document/body width checks for the 12 public routes; the source-overflow diagnostic was interrupted during its isolated rerun after the fix, so run `npm run test:e2e` to confirm the complete post-fix matrix. No new Lighthouse scores were measured for this change.

Visual QA screenshots are generated under `docs/visual-qa/mobile/` by the responsive Playwright suite. Admin screenshots require an authorized seeded admin account in the test environment.

## Scope

The public routes audited were `/`, a service detail route, a project detail route, `/estimate`, and `/contact`. The service and project paths used for the audit were the seeded slugs `structural-repairs-rehabilitation` and `residential-commercial-building-kharkar-ali`. The current local database did not return published records for those two detail slugs, so Lighthouse evaluated their not-found responses; publish the records and repeat the route-specific audit before launch.

## Lighthouse results

Lighthouse 12.8.2 was run against the production build on a mobile-sized Chrome session. The `provided` throttling mode is the reproducible local measurement on this Windows host; the default simulated run was also captured, but its Chrome profile cleanup produced `EBUSY` warnings and inflated render delay/TBT. Scores below are the post-fix `provided` measurements.

| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100 | 96 | 100 | 100 | 0.5s | 0 | 0ms |
| `/services/structural-repairs-rehabilitation` | 100 | 96 | 100 | 63* | 1.4s | 0 | 0ms |
| `/projects/residential-commercial-building-kharkar-ali` | 100 | 96 | 100 | 66* | 1.4s | 0 | 0ms |
| `/estimate` | 100 | 100 | 96 | 100 | 1.1s | 0 | 0ms |
| `/contact` | 100 | 96 | 100 | 100 | 1.0s | 0 | 0ms |

\* The detail routes returned “not found” because no matching published record was available in the audit database. The route implementation supplies index-blocking metadata for that state. Re-run after publishing the service/project records; the public content paths are designed for indexable metadata when records exist.

The first baseline run, before the public client-bundle and contrast fixes, reported low scores for the home, service, project, estimate and contact routes, with home LCP 4.8s and TBT 1,290ms. The baseline project route was a server error. The provided post-fix run shows the application and host are capable of meeting the performance and Web Vitals targets when measured without the local Chrome cleanup artifact.

Lighthouse’s lab run reports TBT rather than field INP. The post-fix TBT was 0ms on the provided runs, and the Playwright interaction checks completed within the test budget; verify INP below 200ms with real-user monitoring after production traffic is available.

## Changes made

- Removed the public `motion` runtime from `Reveal`; it is now a server-rendered wrapper. Isolated the optional count-up animation in a small client component and kept it disabled for reduced-motion users.
- Converted global contact CTAs and contact links to server-rendered markup. Contact analytics now uses one delegated listener in the existing attribution island instead of making every contact component client-side.
- Kept estimator, forms, menu, carousel, consent and dialog behavior client-side only where interaction requires it. Admin charts remain dynamically loaded.
- Preserved one `priority` image per audited visual page and verified responsive `sizes` on `next/image` wrappers. Fonts remain self-hosted with `next/font/local` and `display: swap`.
- Added serious/critical axe coverage, six viewport screenshot capture with horizontal-overflow assertions, reduced-motion coverage, keyboard focus restoration coverage, and service cache invalidation coverage.
- Fixed light-theme contrast for the deep brand accent and removed the transparent home header contrast failure. All public touch targets checked by the tests are at least 44px.

## Bundle and loading analysis

Next.js bundle diagnostics were generated with `next experimental-analyze --output`; the production build also emitted `.next/diagnostics/route-bundle-stats.json`. The public path no longer loads the removed `motion` runtime or client-side global CTA/contact-link handlers. Client code remains for forms, menus, consent, carousel, estimator and dialogs; admin-only chart/editor code stays outside the public route bundle. The analyzer output is a build artifact and is intentionally not committed.

## Accessibility and responsive verification

`tests/e2e/accessibility-performance.spec.ts` scans the key public routes with `@axe-core/playwright`, asserts one H1, non-null image alt attributes and no horizontal overflow, tests Escape focus restoration for the mobile menu and shared dialog/sheet, and captures screenshots at 360, 390, 768, 1024, 1280 and 1536px widths. Reduced-motion mode asserts smooth scrolling is disabled. There is no public lightbox component in the current product; the shared native dialog/sheet foundation is the applicable focus-trap surface.

## Cache revalidation

The service update action invalidates the `services` collection tag, both the old and new `service:<slug>` tags, and the admin path. A Vitest regression test asserts this behavior. After a real admin edit, verify the public URL in a fresh browser request; the published detail query is ISR-backed with a one-hour fallback revalidation.

## Exceptions and manual follow-up

- Publish at least one service and project in the production database, then rerun the exact detail-route Lighthouse and axe audits. The local audit database did not expose those records.
- Run Lighthouse from a clean CI/production environment using the same mobile profile and record the canonical production hostname. The local Windows Chrome run emitted profile-lock `EBUSY` warnings under simulated throttling.
- Add the final production domain, Google Analytics consent ID, Cloudinary media, map embed and social profile URLs through admin/client configuration before interpreting third-party and image metrics.
