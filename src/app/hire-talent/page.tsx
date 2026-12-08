import { Suspense } from "react";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EmployerEnquiryForm } from "@/components/forms/EmployerEnquiryForm";

export const metadata = buildPageMetadata({
  title: "Hire Talent — Employer Enquiry",
  description:
    "Submit your hiring mandate or workforce requirement to Strategic Locus across permanent recruitment, executive search, contract manpower, bulk hiring, or industrial staffing.",
  path: "/hire-talent",
});

export default function HireTalentPage() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Hire Talent" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              For Employers & HR Decision-Makers
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Discuss Your Hiring Requirements
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Share your open roles, target locations, and hiring timeline. Our
              recruitment team will review your mandate and connect with you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <Suspense
                fallback={
                  <div className="py-8 text-sm text-[var(--color-text-secondary)]">
                    Loading enquiry form...
                  </div>
                }
              >
                <EmployerEnquiryForm />
              </Suspense>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="text-lg font-bold text-foreground">
                What Happens Next
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
                <li>
                  <strong className="text-foreground">1. Mandate Review:</strong>{" "}
                  We review your role scope, industry context, and location
                  needs.
                </li>
                <li>
                  <strong className="text-foreground">
                    2. Calibration Call:
                  </strong>{" "}
                  A consultant aligns on competencies, timelines, and engagement
                  terms.
                </li>
                <li>
                  <strong className="text-foreground">
                    3. Targeted Sourcing:
                  </strong>{" "}
                  Structured screening and curated shortlist delivery begin.
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
