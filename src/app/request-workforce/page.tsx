import { Suspense } from "react";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EmployerEnquiryForm } from "@/components/forms/EmployerEnquiryForm";

export const metadata = buildPageMetadata({
  title: "Request Workforce",
  description:
    "Request contract manpower, bulk hiring, or industrial workforce solutions across India with Strategic Locus.",
  path: "/request-workforce",
});

export default function RequestWorkforcePage() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Request Workforce" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Workforce Requirement
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Request Workforce Support
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Share your headcount volume, site locations, and project timelines
              for contract, bulk, or industrial manpower requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
            <Suspense
              fallback={
                <div className="py-8 text-sm text-[var(--color-text-secondary)]">
                  Loading workforce form...
                </div>
              }
            >
              <EmployerEnquiryForm defaultService="contract-manpower" />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
