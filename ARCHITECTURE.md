# ARCHITECTURE.md — Strategic Locus Platform

**Project:** Strategic Locus — Corporate Website, Employer Enquiry Platform & Candidate Recruitment Portal  
**Status:** Phase 0 Proposed Architecture (Pending Review)  
**Deployment Status:** PRODUCTION DEPLOYMENT NOT AUTHORIZED

---

## 1. Technology Stack

| Layer | Technology | Notes |
|---|---|---|
| Frontend Framework | Next.js (App Router) | Server Components by default; Client Components only for interactive forms, filters, dialogs, and consent-aware analytics |
| Language | TypeScript (strict mode) | Shared types across UI, validation, services, and CMS |
| UI Library | React | Paired with Next.js App Router |
| Styling | Tailwind CSS | Centralised design tokens (CSS variables) derived from approved Stitch/logo palette |
| Component Primitives | shadcn/ui | Accessible Radix-based primitives customised to corporate recruitment brand |
| CMS | Payload CMS (v3, embedded in Next.js App Router) | Admin UI, REST/Local API, role-based access control |
| Database | PostgreSQL | Connected via Payload's `@payloadcms/db-postgres` adapter with managed migrations |
| Authentication | Payload Authentication + RBAC | 6-role server-side access control model |
| File Storage | S3-compatible private object storage | Private buckets for resumes & JD attachments; short-lived signed URLs |
| Email | Resend (with safe dev adapter) | Centralised email service, reusable templates, retry/failure logging |
| Analytics | Google Analytics 4 (GA4) | Consent-aware, zero PII in payloads, env-based measurement ID |
| SEO | Next.js Metadata API, `sitemap.ts`, `robots.ts`, JSON-LD | Dynamic metadata, canonicals, 301 redirects, verified structured data |
| Hosting | Vercel | Preview/Staging/Production separation (no production deploy without explicit approval) |
| Version Control | Git | Feature-based workflow, clean milestone commits |

---

## 2. Layered Application Structure

Frontend, CMS, data models, services, validation, and external integrations are strictly separated:

```text
src/
├── app/
│   ├── (frontend)/                 # Public corporate, solutions, industries, employer, candidate, insights, policy routes
│   ├── (payload)/                  # Payload CMS admin panel & API routes
│   ├── api/                        # Custom route handlers (enquiries, applications, file downloads, health)
│   ├── sitemap.ts                  # Dynamic XML sitemap (published, public pages only)
│   ├── robots.ts                   # Robots rules (blocks /admin, /api, private candidate endpoints)
│   └── not-found.tsx               # Custom 404 page
├── collections/                    # Payload CMS collection definitions & access policies
├── components/
│   ├── ui/                         # shadcn/ui primitives
│   ├── layout/                     # Header, Footer, Breadcrumbs, Navigation
│   ├── templates/                  # 13 reusable page templates (incl. ServiceDetailTemplate)
│   ├── forms/                      # Employer enquiry, candidate application, contact forms
│   └── seo/                        # JSON-LD structured data helpers
├── lib/
│   ├── validation/                 # Centralised Zod schemas (client + server shared)
│   ├── services/                   # Business logic (enquiry service, application service, audit logger)
│   ├── storage/                    # S3-compatible private storage client, MIME/magic-byte validation, signed URLs
│   ├── email/                      # Resend client, dev adapter, templates, retry/failure logging
│   ├── integrations/               # Isolated CRM adapter interface (future Zoho CRM, disabled by default)
│   ├── analytics/                  # Consent-aware GA4 event dispatcher
│   └── security/                   # Rate limiting, input sanitisation, RBAC helpers
└── styles/                         # Tailwind config & design tokens
```

---

## 3. Information Architecture & Reusable Templates

### 3.1 Route Map

- **Corporate:** `/`, `/about-us`, `/about-us/leadership`, `/about-us/why-strategic-locus`, `/our-approach`, `/contact-us`
- **Solutions:** `/solutions`, `/solutions/permanent-recruitment`, `/solutions/executive-search`, `/solutions/contract-manpower`, `/solutions/bulk-hiring`, `/solutions/industrial-manpower`, `/solutions/recruitment-process-outsourcing` (RPO publishable only upon operational confirmation)
- **Industries:** `/industries`, `/industries/manufacturing-industrial`, `/industries/hospitality`, `/industries/bfsi`, `/industries/logistics-supply-chain`, `/industries/sales-fmcg`, `/industries/healthcare`, `/industries/construction-infrastructure`, `/industries/agriculture`, `/industries/other-industries`
- **Employer:** `/hire-talent`, `/request-workforce`, `/employer-enquiry`, `/thank-you/employer`
- **Candidate:** `/careers`, `/jobs`, `/jobs/[slug]`, `/submit-resume`, `/candidate-registration`, `/thank-you/application`
- **Content & Policy:** `/insights`, `/insights/[slug]`, `/privacy-policy`, `/terms-and-conditions`, `/candidate-privacy-policy`, `/cookie-policy`

### 3.2 Reusable Templates (13)

1. Homepage
2. Corporate Information Page
3. Solutions Hub Page
4. Individual Service Detail Page (`ServiceDetailTemplate` — first complete target: `/solutions/permanent-recruitment`)
5. Industries Hub Page
6. Individual Industry Detail Page
7. Employer Enquiry Page
8. Careers Listing Page
9. Job Detail Page
10. Candidate Application Page
11. Insights Listing Page
12. Insights Detail Page
13. Contact Page

Pages awaiting verified business content remain unpublished (`draft`) rather than displaying fabricated claims.

---

## 4. Payload CMS & Database Schema

### 4.1 RBAC Roles (Server-Side Enforced)

1. `super-admin` — Full system, user, and settings administration
2. `admin` — Full content, leads, jobs, and recruitment operations
3. `content-editor` — Services, Industries, Insights, Testimonials, Case Studies, Corporate content
4. `recruitment-manager` — Jobs, Candidate Profiles, Applications, Employer Enquiries, exports
5. `recruitment-executive` — Assigned enquiries, job applications, candidate notes/status updates
6. `viewer` — Read-only access to permitted collections (no PII export or mutation)

### 4.2 Core Collections (12)

1. **Users** — Auth-enabled, role, active status, last login
2. **Services** — Slug, hero fields, overview, challenges, capabilities, process steps, supported roles, related industries/services, FAQs, SEO, featured, display order, publish status
3. **Industries** — Slug, hero image, challenges, roles supported, relevant services, FAQs, SEO, publish status
4. **Job Openings** — Slug, reference, department, industry, employment type, experience min/max, optional permission-controlled salary range, location, vacancies, description, responsibilities, qualifications, skills, benefits, deadline, featured, status (`Draft`, `Pending Approval`, `Published`, `Closed`, `Archived`), published date
5. **Candidate Profiles** — Name, email, phone, current/preferred locations, experience, designation, preferred categories, skills, education, private resume reference, consent timestamp, profile status, created date (strictly non-public)
6. **Job Applications** — Reference, candidate rel, job rel, cover letter, resume ref, status (`Applied` → `Joined`/`Rejected`/`Withdrawn`/`Talent Pool`), internal notes, assigned recruiter, date, status history
7. **Employer Enquiries** — Reference, company, contact, designation, email, phone, industry, service required, job title(s), vacancies, qualifications, experience, locations, timeline, optional budget, JD attachment ref, message, consent, source page, UTM attribution, lead status (`New` → `Won`/`Lost`/`Nurture`), assigned owner, notes, timestamps
8. **Insights** — Title, slug, excerpt, featured image, rich text, author, categories, tags, SEO, published date, status
9. **Testimonials** — Client name, designation, company, quote, optional image, order, publish status (verified only)
10. **Case Studies** — Title, slug, industry, optional client, challenge, approach, outcome, image, SEO, publish status (verified only)
11. **Office Locations** — Name, address, phone, email, map URL, order, publish status (verified only)
12. **Website Settings (Global)** — Company name, logo variants, contact details, social links, header/footer nav, default SEO, GA4 measurement ID, notification recipients

---

## 5. Key Workflows & Security Boundaries

### 5.1 Employer Enquiry Flow (`/hire-talent`)
- Conditional fields (e.g., vacancy count & multi-location for bulk hiring).
- Server-side validation & sanitisation → consent check → rate limiting/abuse check → JD file validation → DB persistence with unique reference + UTM/source → async Resend notifications (internal + employer acknowledgement).
- **Resilience:** Enquiry persistence is atomic and independent of email delivery; email failures are logged and queued for retry.
- Protected internal dashboard supports search, filters, status pipeline, assignment, notes, activity history, protected attachment download, and RBAC-gated CSV export.

### 5.2 Candidate Recruitment Flow (`/careers`, `/jobs/[slug]`, `/submit-resume`)
- Publicly renders only `Published` jobs; falls back to general CV submission when no vacancies are published.
- **Privacy & Storage Security:**
  - Resumes & JD attachments stored in private S3-compatible bucket with randomised keys.
  - Server-side file validation: extension, size limit, and magic-byte/MIME signature verification (PDF, DOCX).
  - Never stored in `public/` or exposed via predictable URLs.
  - Downloads require server-side RBAC authorisation and issue short-lived signed URLs with audit logging.
  - Consent timestamps, data correction, deletion requests, and configurable retention policies supported.

### 5.3 Future CRM Integration Boundary
- Native Payload CRM first.
- `lib/integrations/crm/` defines an isolated adapter interface (`syncEmployerEnquiry`) with idempotency keys, retry/error logging, and duplicate prevention. Zoho CRM remains disabled until credentials and explicit approval are provided.

---

## 6. Environment & Deployment Governance

- Strict separation: **Local Development**, **Staging**, **Production**.
- No secrets committed; `.env.example` documents required keys without values.
- Production database migrations require explicit pre-flight checklist and approval.
- **Default Production Deployment Status: NOT AUTHORIZED.**
