# DESIGN_SYSTEM.md — Strategic Locus

**Status:** Aligned with Approved Google Stitch Design System (`node_2237235445419925783`)  
**Logo Asset Status:** Brand lockup styled to match Stitch wordmark (`STRATEGIC` + `— LOCUS —`); awaiting exported emblem SVG/PNG file (chess knight + shield + compass rose) for `public/logo/`.  
**Source of Truth:** `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/*`

---

## 1. Colour Palette (from Google Stitch Design System)

| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#132C42` | Deep Navy — hero bands, dark sections, footer, primary buttons, headings/links on light surfaces |
| `--color-primary-20` | `#1A3248` | Dark Navy Surface — elevated cards on dark navy backgrounds |
| `--color-accent` | `#D5B982` | Champagne Gold — headline highlights on navy, section dividers, step badges, primary accent CTAs (`#132C42` text) |
| `--color-accent-hover` | `#E0C38B` | Hover state for Champagne Gold accent buttons |
| `--color-background` | `#FFFFFF` | Primary light page surface |
| `--color-surface` | `#F5F6F7` | Alternating light-grey section background |
| `--color-surface-elevated` | `#EEF1F8` | Subtle badges & elevated neutral surfaces |
| `--color-text-primary` | `#252B32` | Charcoal — primary body & heading text on light surfaces |
| `--color-text-secondary` | `#697586` | Muted Grey — secondary descriptions & captions |
| `--color-border` | `#DFE2E9` | 1px hairline card & input borders |
| `--color-success` | `#15803D` | Validated form preview state |
| `--color-error` | `#B91C1C` | Form validation errors |

## 2. Typography (`src/app/layout.tsx`)
- **Headings / Display:** `Manrope` (`--font-manrope`, weights 600–700, tight negative tracking)
- **Body & UI Labels:** `Inter` (`--font-inter`, weights 400–600)
- Loaded via `next/font/google` with `display: "swap"`.

## 3. Layout, Spacing & Accessibility
- **Container:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (`1280px` max within `1440px` desktop reference).
- **UI Primitives (`src/components/ui/`):** `Button`, `Card`, `Input`, `Textarea`, `Label`, `Badge`, `Accordion`.
- **Contrast Discipline:** Champagne Gold (`#D5B982`) is used on Deep Navy (`#132C42`) backgrounds or as button fills with Deep Navy (`#132C42`) text; text links on `#FFFFFF`/`#F5F6F7` use Deep Navy (`#132C42`) for WCAG AA contrast.
