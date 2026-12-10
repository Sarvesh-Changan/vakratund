# CONTENT — Source of truth (extracted from the client PDF)

Use this for copy, seed data and structured data. Anything marked `TODO(client)` is **not** in the PDF: do not invent it.
Rewording for marketing tone is allowed, but facts (years, sizes, names, statuses) must not change.

## 1. Business identity
- **Name:** M/s. Vakratund Construction
- **Tagline:** "Quality is our first priority"
- **Established:** 2003 (PDF says 23 years of record; proprietor 25 years of experience → show "Since 2003" and avoid a hard "X years" number unless the client confirms)
- **Type:** Civil engineering concern, professionally managed with proficient civil engineers
- **Proprietor / contact person:** Engr. Salil S. Chawan (B.E. Construction)
- **Phones:** 9821502956, 9359895322 (store as +919821502956, +919359895322)
- **Website:** www.vakratundconstruction.com
- **Region:** Thane and Mumbai, Maharashtra (projects in Kharkar Ali Thane (W), Hariniwas Thane (W), Vishnunagar Thane (W), Bhandup Mumbai)
- **Registrations/credentials:** Registered with MSME, Government of India; covered by workmen's compensation insurance policy under the Maharashtra Government Act of Labour Insurance
- `TODO(client)`: office address, email, GST no., MSME registration no., business hours, social links, logo, Google Business Profile URL, WhatsApp Business number

## 2. Positioning (from PDF cover)
- Project Management Consultant & Turnkey Project Developers
- Consultant for self-development (self-redevelopment) of societies and individual property owners
- Specialized in structural repairs and structural strengthening
- Repairs and rehabilitation engineers

## 3. About text (base copy)
M/s. Vakratund Construction is a civil engineering concern specialized in project management, repairs and rehabilitation of RCC structures, and construction of new buildings. The firm was established in 2003 and has carried out turnkey construction projects as well as repair and rehabilitation projects in the region. Its aim is to provide genuine civil engineering services and solutions to corporate offices and co-operative housing societies facing problems such as terrace leakages, plaster damage and structural failure of RCC members.

The firm has an excellent record in redevelopment of buildings and societies along with repairs and rehabilitation, working in tandem with consultants and clients and executing jobs of varying magnitude within the stipulated time frame. Its civil engineers and supervisors are well versed in structural strengthening, plastering, terrace waterproofing, interior work, exterior painting and plumbing. The firm has also executed several government projects, maintenance works and road works.

## 4. Services (11) — seed with these slugs
| Slug | Title | Source notes | Estimator mode (proposed) |
|---|---|---|---|
| `building-construction` | Building Construction | New residential/commercial buildings, RCC works, brick/block work, plaster | ESTIMATE |
| `pmc-turnkey-project-development` | PMC & Turnkey Project Development | Project management consultant and turnkey developers | INSPECTION_ONLY |
| `redevelopment-project-management` | Redevelopment Project Management | PMC for redevelopment of old buildings/societies; self-redevelopment consulting | INSPECTION_ONLY |
| `structural-repairs-rehabilitation` | Structural Repairs & Rehabilitation | Repair survey/audit, execution as repair consultant, structural strengthening, polymer repairs, rebar process, reinforcement addition, restoration of old buildings | INSPECTION_ONLY |
| `piling-foundation` | Piling Work & Foundation | Piling and foundation work | INSPECTION_ONLY |
| `waterproofing-solutions` | Waterproofing Solutions | Terrace waterproofing, crack treatment, pressure/injection grouting, parapet coating, K-type terrace, membrane/coating systems | ESTIMATE (per sqft) |
| `damp-proofing` | Damp Proofing | Damp-proofing treatment at plinth/ground level (e.g., BTM buildings) | ESTIMATE (per sqft) |
| `painting-works` | Painting Works | Exterior/interior painting, raincoat application on parapet, building facades | ESTIMATE (per sqft) |
| `plumbing-drainage` | Plumbing & Drainage Works | Internal plumbing, fixtures, drainage lines, manholes/chambers | INSPECTION_ONLY |
| `interior-works` | Interior Works | Residential interiors: TV units, kitchens, false ceilings with cove lighting, partitions, wooden paneling | ESTIMATE (per sqft) |
| `road-works` | Road Works | Road laying/repair, rolling, patch works (including government works) | INSPECTION_ONLY |
| `fabrication-porta-house` | Fabrication Work & Porta House | Light-gauge steel frame fabrication, porta/portable houses, fencing/chain-link fabrication | ESTIMATE (per sqft) |

(Estimator modes are proposals; the client confirms. Spelling: use **"Porta House"** consistently.)

## 5. Team (from PDF)
| Name | Qualification | Designation | Experience |
|---|---|---|---|
| Er. Salil S. Chawan | B.E. (Construction) | Proprietor | 25 years |
| Er. Suresh Nath Gharote | B.E. (Civil), M.I.E. | Senior Associate Engineer | 45+ years |
| Adv. Amit Vyapari | B.L.S., LL.B. | Legal Associate | 15+ years |
| Mrs. Sarika S. Chawan | M.Com | Accountant | 15+ years |

## 6. Projects (partial list from PDF)
> `showClientName` defaults to **false** until the client gives permission. Use neutral titles for public display until then.

These six source records seed the separate text-only Track Record (`TrackRecordEntry`) and are not portfolio Projects. Track Record entries do not have image uploads; portfolio Projects and their media remain managed separately.

### A. PMC & Turnkey Project Developers
| # | Description | Scope | Client / Location (private until approved) | Status |
|---|---|---|---|---|
| 1 | Residential & commercial building, ~15,000 sq.ft, Ground + 5 upper floors | PMC & Turnkey | Shree Mayuresh Enterprises, Kharkar Ali, Thane — "Shree Shankar Villa" | Completed |
| 2 | Commercial building / strong room construction and strengthening of old building, ~25,000 sq.ft, Ground + 5 upper floors | Turnkey + Restoration works | Mr. Dhankumar Doshi, BTM Compound, L.B.S. Road, Bhandup, Mumbai | Completed |
| 3 | Residential building, ~17,000 sq.ft, Stilt + 7 upper floors | PMC & Turnkey | Dr. Yogesh Mahajan, "Nandigram" Bldg., Kharkar Ali, Thane (W) | Work in hand, 90% complete |

### B. PMC & Repair Consultant / Restoration Engineers
| # | Description | Client / Location (private until approved) | Status |
|---|---|---|---|
| 4 | Repair survey/audit and execution of repairs as repair consultant — Stilt + 12 storey building | Shree Ganesh Darshan Tower A2 CHSL, Hariniwas Circle, Thane (W) | Completed 2023-24 |
| 5 | Repair survey/audit and execution of repairs as repair consultant — Stilt + 9 storey building | Siddhi Tower CHSL, Bhakti Mandir Road, Hariniwas, Thane (W) | Completed 2024-25 |
| 6 | Repair survey and repair audit | Ratndeep CHSL, near Ghantali Mandir, Vishnunagar, Thane (W) | Completed 2026 |

## 7. Media inventory from the PDF (request ORIGINALS from client)
| Category | Content seen in PDF |
|---|---|
| RCC work / strong room | Building frames with scaffolding, strong room shuttering and reinforcement, concrete pouring |
| Building construction | Multi-storey concrete building exterior (photos dated Oct 2025) |
| PMC & turnkey development | Painted building under scaffolding with yellow accent bands (Jun 2026) |
| Redevelopment | Finished white/yellow redevelopment buildings |
| RCC, brick work & plaster | Foundation reinforcement, footing, trenches, light-block and brick wall construction (BTM Compound, Bhandup) |
| Piling / foundation | Tripod piling rigs, boring, concrete pouring with hopper |
| Structural repairs & rehabilitation | Column jacketing, slab/beam polymer repairs, surface prep with bond coat on reinforcement, drilled-hole cleaning, rebar anchoring, new reinforcement |
| Waterproofing | Terrace coating (red/grey), crack lines, pressure grouting, injection grouting, parapet coating, K-type terrace, membrane application, brick-bat coba |
| Restoration of old buildings | Before/after façades, scaffolding-supported restoration (2024–2025) |
| Painting | Exterior painting under scaffolding, raincoat on parapet, finished colored façades |
| Plumbing | Fixture installation, CPVC piping, AC drain pipes, wash basins |
| Interior | TV units, sofa corner, kitchens, false ceiling with cove lighting, wooden partition, color walls |
| Damp proofing | Plinth treatment at BTM A building |
| Drainage | Pipe laying, brick manholes/chambers |
| Fabrication & Porta House | Light-gauge steel frames, wall panels, roofing, finished porta houses, welding of chain-link fencing |
| Road works | Road rolling and patching |

Rules for media: strip phone-camera overlays/watermarks where possible; write meaningful alt text; avoid showing identifiable faces without consent; prefer well-lit, high-resolution originals.

## 8. Suggested FAQs (draft — client to approve)
1. What is a structural audit and when does a society need one?
2. How do you handle terrace leakage permanently?
3. What does a PMC (Project Management Consultant) do in a redevelopment project?
4. What is the difference between turnkey development and PMC services?
5. How long does structural repair of a 9–12 storey building usually take?
6. Do you work on government or society projects?
7. Are your workers insured?
8. Which areas do you serve? (`TODO(client)`)
9. How accurate is the online estimate?
10. What are the payment terms? (`TODO(client)`)
11. Do you provide warranty on waterproofing? (`TODO(client)` — do not publish a warranty claim until confirmed)
12. How do I request a site inspection?

## 9. SEO keyword themes (Thane / Mumbai)
structural audit Thane · building repair contractor Thane · terrace waterproofing Thane · society redevelopment PMC Thane · structural strengthening Mumbai · RCC repair and rehabilitation · turnkey construction Thane · porta house fabrication · painting contractor for societies Thane · piling contractor Thane.

## 10. Estimator placeholders
All rates in the seed are **PLACEHOLDERS**. Mark them in the DB (`description: "PLACEHOLDER — client to confirm"`) and show a visible banner in admin until replaced. Never present them as real prices on the public site until the client confirms the rates.
