# Mobile v2 visual QA

Reference: image A is the current mobile gallery; image B is the target gallery layout supplied with the request. The screenshot artifacts below are produced by `tests/e2e/mobile-v2.spec.ts` at CSS pixel dimensions.

| Difference from image A to image B | Implementation | Review artifact |
|---|---|---|
| Tall, inset pill header becomes a flat 56px header spanning the viewport; brand font and existing logo remain. | `src/components/site/site-header.tsx`, `src/components/site/site-shell.tsx`, `src/app/globals.css` | `gallery-390x844.png` |
| One full-width collection card per row becomes a compact two-column 4:3 grid with count badge, gradient, two-line title, and Browse collection action. | `src/components/site/gallery-lightbox.tsx` | `gallery-390x844.png`, `gallery-category-390x844.png` |
| A lone Filters control becomes a Filters sheet and horizontally scrolling category chips; year and media type live in the sheet and filter URLs retain their state. | `src/components/site/gallery-filter-rail.tsx`, `src/app/(site)/gallery/page.tsx` | `gallery-390x844.png` |
| Category detail view keeps a compact back link, title, item count, and two-column image grid. | `src/app/(site)/gallery/page.tsx`, `src/components/site/gallery-lightbox.tsx` | `gallery-category-390x844.png` |
| The floating WhatsApp shortcut is replaced on phones by a safe-area-aware Call, WhatsApp, and Get Quote bar. It hides for the estimator, keyboard, overlays, and downward scroll. | `src/components/site/global-ctas.tsx`, `src/app/globals.css` | `gallery-390x844.png`, `estimate-390x844.png` |
| Large vertical gaps and oversized section padding are reduced for phone screens. | `src/app/globals.css`, `src/components/site/site-shell.tsx` | all `*-390x844.png` artifacts |
| Long footer columns become compact Browse, Services, Contact, and Credentials disclosures; legal details stay stacked. | `src/components/site/site-footer-reference.tsx` | `footer-390x844.png` |
| Related visual content uses two columns; text-heavy project, Track Record, FAQ, form, and legal content stays single-column. | `src/components/site/services-filter-grid.tsx`, `src/components/site/about-page.tsx`, `src/components/site/home-leadership.tsx`, `src/components/site/track-record-page.tsx`, `src/components/site/projects-filter-grid.tsx` | `services-390x844.png`, `projects-390x844.png`, `track-record-390x844.png`, `about-390x844.png` |

## Required captures

The E2E visual pass saves `/gallery`, a gallery category, `/services`, `/projects`, `/track-record`, `/about`, `/contact`, `/estimate`, and the footer at 390x844. It also saves all seven page routes at 320x640 and 430x932. If a category is not published in the test database, the category capture falls back to a representative category query and may show the empty state.

## Acceptance checks

The mobile v2 E2E suite checks 2/3/4 gallery grid columns at 390/768/1024px when gallery data exists, filter dialog keyboard dismissal and URL state, bottom bar visibility, and horizontal overflow at 320x640 and 430x932. The existing responsive matrix continues to cover 320, 360, 390, 430, 768, 1024, 1280, and 1536px, and runs axe on the mobile drawer.

Gallery has no Interior/Exterior field in its current content model, so that filter is intentionally omitted. The rail and sheet expose Category, Year, and Media type.
