# IMPLEMENTATION_PLAN.md — Strategic Locus Phased Backlog

**Execution Mode:** Controlled, phased implementation with mandatory verification gates.  
**Production Deployment:** NOT AUTHORIZED without explicit approval.

---

## Phase 0 — Discovery and Architecture (Current)
- **Tasks:** Inspect repository, environment, design assets; document discovery, architecture, backlog, and missing business decisions.
- **Deliverables:** `PROJECT_DISCOVERY_REPORT.md`, `ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md`, `PROJECT_STATUS.md`.
- **Gate:** Review discovery findings, resolve or confirm handling of missing business inputs/Stitch assets, approve Phase 1 start.

## Phase 1 — Project Foundation and Design System (Recommended First Milestone)
- **Tasks:**
  - Initialise Git repository (`main` branch + feature branch workflow) and `.gitignore`.
  - Scaffold Next.js App Router + TypeScript + Tailwind CSS + ESLint + Prettier.
  - Install and configure `shadcn/ui` primitives.
  - Implement typography (`Manrope` / `Inter` via `next/font`), design tokens (pending final Stitch/logo palette confirmation, structured via CSS variables so tokens swap cleanly), and logo component slot.
  - Build responsive `Header`, `Footer`, and base layout shell.
- **Acceptance Criteria:**
  - `tsc --noEmit` passes.
  - `npm run lint` passes.
  - `npm run build` passes.
  - Header and footer verified across desktop (1440px) and mobile (360px/390px) with no horizontal overflow.

## Phase 2 — CMS and Database Foundation
- **Tasks:**
  - Install and configure Payload CMS v3 with `@payloadcms/db-postgres`.
  - Configure local development PostgreSQL connection and environment template (`.env.example`).
  - Implement all 12 core collections and `Website Settings` global.
  - Implement 6-role server-side RBAC access controls and field-level permissions (e.g., salary range, candidate PII).
  - Configure database migrations and development-only seed script (no fabricated production claims).
- **Acceptance Criteria:**
  - CMS login works; all 6 roles enforced server-side.
  - Authorised CRUD works; unauthorised access is denied (verified by tests).
  - Migrations apply cleanly against development PostgreSQL.

## Phase 3 — Corporate Website and Design Implementation
- **Tasks:**
  - Build reusable templates: Homepage, Corporate Info, Solutions Hub, `ServiceDetailTemplate`, Industries Hub, Industry Detail, Contact.
  - Complete `/solutions/permanent-recruitment` first with approved hero headline, supporting text, and `/hire-talent` CTA.
  - Populate remaining 5 services (keeping RPO configurable/unpublished until confirmed) and 9 industry pages from CMS content.
  - Build About Us, Leadership (draft/placeholder until verified), Why Strategic Locus, Our Approach, Contact Us, and Policy pages.
- **Acceptance Criteria:**
  - All approved routes render from CMS data using shared templates.
  - Responsive checks pass at 1440px, 1024px, 768px, 390px, 360px.
  - Zero fabricated statistics, addresses, or client claims.

## Phase 4 — Employer Enquiry System
- **Tasks:**
  - Build `/hire-talent`, `/request-workforce`, `/employer-enquiry`, and `/thank-you/employer`.
  - Implement conditional form fields (e.g., bulk hiring vacancies & locations).
  - Implement server-side validation, sanitisation, rate limiting, UTM/source capture, unique enquiry reference generation.
  - Implement private S3 storage adapter for JD attachments (MIME + magic-byte validation).
  - Implement Resend email service + dev adapter + retry/failure logging (enquiry saved even if email fails).
  - Build protected internal Employer Enquiry Dashboard (search, filters, pipeline status, assignment, notes, history, attachment access, RBAC CSV export).
- **Acceptance Criteria:**
  - End-to-end submission persists enquiry, handles duplicates/validation errors, logs email behaviour, and restricts dashboard/attachments to authorised roles.

## Phase 5 — Candidate Recruitment System
- **Tasks:**
  - Build `/careers`, `/jobs`, `/jobs/[slug]`, `/submit-resume`, `/candidate-registration`, `/thank-you/application`.
  - Implement job search and filters (location, industry, experience, employment type).
  - Enforce `Published`-only visibility and general CV fallback when no vacancies exist.
  - Implement candidate profile + job application persistence, private resume upload (PDF/DOCX, magic-byte verified), short-lived signed download URLs, consent/deletion/retention & audit logging.
  - Build protected Recruiter Dashboard for application status workflow.
- **Acceptance Criteria:**
  - Unpublished jobs never leak; candidate PII and resumes are inaccessible publicly; signed URLs require authorised session.

## Phase 6 — SEO, Analytics and Content
- **Tasks:**
  - Implement dynamic metadata, canonical URLs, Open Graph, `sitemap.ts`, `robots.ts`, 301 redirect support, custom 404.
  - Implement conditional JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `Service`, `Article`, `JobPosting`, `ContactPage`) strictly backed by verified page data.
  - Build `/insights` and `/insights/[slug]`.
  - Implement consent-aware GA4 event tracking for all 12 required events with zero PII in payloads.
- **Acceptance Criteria:**
  - Metadata unique and valid; sitemap excludes private/draft routes; GA4 events fire only after consent with no PII.

## Phase 7 — Security, Performance and Final QA
- **Tasks:**
  - Security & RBAC audit, file-storage audit, rate-limit/XSS/CSRF verification.
  - Performance & Core Web Vitals optimisation (`next/image`, font loading, bundle audit).
  - Full responsive verification (1440, 1024, 768, 390, 360px) and accessibility review (WCAG 2.2 AA).
  - Automated test suite + production build verification.
  - Produce final reports: `SECURITY_AUDIT_REPORT.md`, `QA_TEST_REPORT.md`, `SEO_AUDIT_REPORT.md`, `PERFORMANCE_REPORT.md`, `RELEASE_READINESS_REPORT.md`, `DEPLOYMENT_RUNBOOK.md`, `ROLLBACK_PLAN.md`.
- **Acceptance Criteria:**
  - Zero unresolved critical security or functional defects; production build passes; all gaps explicitly documented.
