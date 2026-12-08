# PROJECT_DISCOVERY_REPORT.md — Strategic Locus

**Date:** 2026-12-07  
**Workspace:** `d:\Antigravity\strategic-locus`  
**Phase:** Phase 0 — Discovery and Architecture  
**Status:** READY FOR REVIEW (No destructive or infrastructure changes made)

---

## 1. Existing Project Structure

The workspace directory `d:\Antigravity\strategic-locus` is **completely empty** (greenfield).

- **Git Repository:** Not initialized (`fatal: not a git repository`). No branch or commit history exists.
- **Application Files:** None (`package.json`, `next.config.*`, `tsconfig.json`, `src/`, `public/` do not exist).
- **Package Manager / Lockfile:** None present in the repository.
- **Database Configuration:** None present in the repository.
- **Environment Variables:** No `.env`, `.env.local`, or `.env.example` files exist.
- **Integrations & Authentication:** None configured.
- **Deployment Configuration:** No `vercel.json` or CI/CD workflows exist.
- **Design Assets & Logo:** No logo files, brand guidelines, or Google Stitch screenshots/exports/source files are present in the workspace.

---

## 2. Local Environment & Technology Inventory

| Tool / Runtime | Observed Status | Notes |
|---|---|---|
| OS | Windows | PowerShell 5.1 shell |
| Node.js | `v24.21.0` | Installed; verify Next.js + Payload CMS v3 compatibility during Phase 1/2 setup |
| npm | `11.19.0` | Installed and available as the primary package manager |
| pnpm | Not installed | Not available globally unless installed or Corepack-enabled |
| Git | `2.56.0.windows.2` | Installed; ready for repository initialization in Phase 1 |
| PostgreSQL CLI (`psql`) | `PostgreSQL 19.0` | `psql` client installed locally (local server status/credentials not probed or assumed) |
| Docker | Not installed | Local DB must use local PostgreSQL or a dedicated dev PostgreSQL instance |

---

## 3. Existing Implementation Status

- **Codebase Status:** Greenfield (0% implemented).
- **Existing Functionality to Preserve:** None (workspace was empty prior to Phase 0 documentation).
- **Deployment Status:** `PRODUCTION DEPLOYMENT NOT AUTHORIZED`.

---

## 4. Risks and Dependencies

1. **Missing Google Stitch Designs & Official Logo (High Impact on Phase 1 & 3):**
   - No Stitch exports, screenshots, or Strategic Locus logo assets exist in the workspace.
   - *Mitigation:* Phase 1 will implement a clean, tokenised CSS variable design system (`Manrope`/`Inter`) and a dedicated logo slot so the exact Stitch palette and original logo can be dropped in without refactoring layout or templates. We cannot claim faithful Stitch design implementation until these assets are supplied.
2. **Unconfirmed Business Decisions A–E (High Impact on Copy & Publishing):**
   - Contract manpower payroll/compliance model, Pan-India office/delivery footprint, RPO operational readiness, and verified company contact/leadership/case-study details are not yet confirmed.
   - *Mitigation:* Build all service/company/office/case-study content in Payload CMS with `draft`/unpublished defaults and configurable fields; do not publish unverified claims.
3. **Node.js v24 Compatibility:**
   - Node.js `v24.21.0` is newer than some LTS baselines; Next.js, Payload CMS v3, and `@payloadcms/db-postgres` peer dependencies must be verified during Phase 1/2 installation.
4. **External Service Credentials (Phase 2, 4, 5, 6):**
   - Local/dev PostgreSQL connection string, S3-compatible private bucket credentials, Resend API key, and GA4 measurement ID are not yet configured.
   - *Mitigation:* Use safe development adapters (e.g., Resend dev adapter) and `.env.example` documentation where external credentials are not yet provided.
5. **No Docker Locally:**
   - Since Docker is not installed, Phase 2 will rely on the local PostgreSQL installation (or a dedicated dev database URL supplied by the project owner).

---

## 5. Recommended Architecture

A greenfield, layered **Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui + Payload CMS v3 + PostgreSQL** architecture is recommended and detailed in [ARCHITECTURE.md](file:///d:/Antigravity/strategic-locus/ARCHITECTURE.md). Key pillars:

- Server Components by default; Client Components only where interactivity is required.
- Centralised Zod validation shared between client forms and server route handlers.
- Payload CMS v3 embedded in Next.js with 12 core collections, 1 global (`Website Settings`), and 6 server-side RBAC roles.
- Private S3-compatible object storage for resumes and JD attachments with magic-byte validation and short-lived signed URLs.
- Decoupled Resend email service (with safe dev adapter) and isolated future CRM adapter boundary (Zoho CRM disabled by default).

---

## 6. Missing Information & Business Inputs Required

Before publishing production content or finalizing brand styling, the following inputs are needed from the Project Owner:

1. **Google Stitch Designs & Official Logo:**
   - Approved Stitch screenshots, exported design tokens/files, and original Strategic Locus logo files (light & dark background variants, SVG/PNG).
2. **Decision A — Contract Manpower Employment Model:**
   - Confirm whether Strategic Locus employs/deploys workers on its own payroll or sources candidates employed directly by the client. (Until confirmed, payroll/PF/ESI/statutory compliance claims remain omitted.)
3. **Decision B — Pan-India Delivery Footprint:**
   - Confirm whether delivery is across all Indian states or a national candidate network with selective deployment coverage.
4. **RPO Operational Confirmation:**
   - Confirm whether Recruitment Process Outsourcing (`/solutions/recruitment-process-outsourcing`) is operationally supported and ready to publish, or should remain in `draft`.
5. **Decision C — Candidate Portal Scope:**
   - Confirm whether Phase 5 scope remains public job browsing + job application + general CV submission, or requires additional candidate self-service features later.
6. **Decision D — CRM & External Integrations:**
   - Confirm native Payload CRM first, and whether/when Zoho CRM credentials will be provided.
7. **Decision E — Verified Company Information:**
   - Legal entity/registration details, verified office addresses, phone numbers, email addresses, enquiry notification recipients, leadership bios, verified client testimonials/case studies (with permission), and policy text (`Privacy Policy`, `Terms`, `Candidate Privacy`, `Cookie Policy`).
8. **Development Infrastructure Inputs (for Phase 2+):**
   - Local/dev PostgreSQL database credentials/URL, S3-compatible dev bucket details, Resend dev/test API key (optional — dev adapter works without it), and GA4 measurement ID.

---

## 7. Proposed Implementation Sequence

Detailed in [IMPLEMENTATION_PLAN.md](file:///d:/Antigravity/strategic-locus/IMPLEMENTATION_PLAN.md):

- **Phase 0:** Discovery & Architecture *(Current — Ready for Review)*
- **Phase 1:** Project Foundation & Design System *(Recommended First Implementation Milestone)*
- **Phase 2:** CMS & Database Foundation
- **Phase 3:** Corporate Website & Design Implementation (starting with `/solutions/permanent-recruitment`)
- **Phase 4:** Employer Enquiry System
- **Phase 5:** Candidate Recruitment System
- **Phase 6:** SEO, Analytics & Content
- **Phase 7:** Security, Performance & Final QA
