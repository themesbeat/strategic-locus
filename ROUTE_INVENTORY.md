# ROUTE_INVENTORY.md — Strategic Locus (Phase 1)

All routes below are implemented as static-first Next.js App Router pages.

## Corporate Routes
| Route | File | Sitemap | Status |
|---|---|---|---|
| `/` | `src/app/page.tsx` | Yes | Implemented |
| `/about-us` | `src/app/about-us/page.tsx` | Yes | Implemented |
| `/about-us/leadership` | `src/app/about-us/leadership/page.tsx` | Excluded (pending bios) | Implemented (Placeholder Notice) |
| `/about-us/why-strategic-locus` | `src/app/about-us/why-strategic-locus/page.tsx` | Yes | Implemented |
| `/our-approach` | `src/app/our-approach/page.tsx` | Yes | Implemented |
| `/contact-us` | `src/app/contact-us/page.tsx` | Yes | Implemented (Simulated Form) |

## Solutions Routes
| Route | File | Sitemap | Status |
|---|---|---|---|
| `/solutions` | `src/app/solutions/page.tsx` | Yes | Implemented |
| `/solutions/permanent-recruitment` | `src/app/solutions/[slug]/page.tsx` | Yes | Implemented (Priority Service) |
| `/solutions/executive-search` | `src/app/solutions/[slug]/page.tsx` | Yes | Implemented |
| `/solutions/contract-manpower` | `src/app/solutions/[slug]/page.tsx` | Yes | Implemented |
| `/solutions/bulk-hiring` | `src/app/solutions/[slug]/page.tsx` | Yes | Implemented |
| `/solutions/industrial-manpower` | `src/app/solutions/[slug]/page.tsx` | Yes | Implemented |
| `/solutions/recruitment-process-outsourcing` | `src/app/solutions/[slug]/page.tsx` | Excluded (configurable/draft) | Implemented (Configurable Notice) |

## Industries Routes
| Route | File | Sitemap | Status |
|---|---|---|---|
| `/industries` | `src/app/industries/page.tsx` | Yes | Implemented |
| `/industries/manufacturing-industrial` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |
| `/industries/hospitality` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |
| `/industries/bfsi` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |
| `/industries/logistics-supply-chain` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |
| `/industries/sales-fmcg` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |
| `/industries/healthcare` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |
| `/industries/construction-infrastructure` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |
| `/industries/agriculture` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |
| `/industries/other-industries` | `src/app/industries/[slug]/page.tsx` | Yes | Implemented |

## Employer & Candidate Frontend Routes
| Route | File | Sitemap | Status |
|---|---|---|---|
| `/hire-talent` | `src/app/hire-talent/page.tsx` | Yes | Implemented (Simulated Form) |
| `/request-workforce` | `src/app/request-workforce/page.tsx` | Yes | Implemented (Simulated Form) |
| `/careers` | `src/app/careers/page.tsx` | Yes | Implemented (Empty-state + CV CTA) |
| `/jobs` | `src/app/jobs/page.tsx` | Yes | Implemented (Empty-state + CV CTA) |
| `/submit-resume` | `src/app/submit-resume/page.tsx` | Yes | Implemented (Simulated Form) |

## Insights, Policy & Technical SEO Routes
| Route | File | Sitemap | Status |
|---|---|---|---|
| `/insights` | `src/app/insights/page.tsx` | Yes | Implemented |
| `/insights/[slug]` | `src/app/insights/[slug]/page.tsx` | Yes | Implemented (2 articles) |
| `/privacy-policy` | `src/app/privacy-policy/page.tsx` | Yes | Implemented (Draft Notice) |
| `/terms-and-conditions` | `src/app/terms-and-conditions/page.tsx` | Yes | Implemented (Draft Notice) |
| `/candidate-privacy-policy` | `src/app/candidate-privacy-policy/page.tsx` | Yes | Implemented (Draft Notice) |
| `/cookie-policy` | `src/app/cookie-policy/page.tsx` | Yes | Implemented |
| `/sitemap.xml` | `src/app/sitemap.ts` | — | Implemented |
| `/robots.txt` | `src/app/robots.ts` | — | Implemented |
| `404` | `src/app/not-found.tsx` | — | Implemented |
