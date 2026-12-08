import Link from "next/link";
import { Briefcase } from "lucide-react";
import { JOBS_DATA } from "@/data/jobs";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/button";

export const metadata = buildPageMetadata({
  title: "Browse Jobs",
  description:
    "Browse published job openings or submit your CV to Strategic Locus.",
  path: "/jobs",
});

export default function JobsPage() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { label: "Careers", href: "/careers" },
              { label: "Jobs" },
            ]}
          />
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Published Job Mandates
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/80">
            Browse verified openings across industries and locations in India.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {JOBS_DATA.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-8 text-center">
              <Briefcase className="mx-auto h-10 w-10 text-muted" />
              <h2 className="mt-4 text-lg font-semibold text-foreground">
                No Published Vacancies Currently Listed
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--color-text-secondary)]">
                You can submit your resume directly to be considered for
                upcoming permanent, technical, and leadership mandates.
              </p>
              <Button variant="accent" asChild className="mt-6">
                <Link href="/submit-resume">Submit Resume</Link>
              </Button>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
