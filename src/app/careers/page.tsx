import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import { JOBS_DATA } from "@/data/jobs";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/button";

export const metadata = buildPageMetadata({
  title: "Careers & Opportunities",
  description:
    "Explore career opportunities or submit your resume to Strategic Locus for permanent, technical, and corporate roles across India.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs light items={[{ label: "Careers" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              For Candidates & Professionals
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Explore Career Opportunities Across India
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              We connect qualified professionals, engineers, and leadership
              talent with verified corporate and industrial mandates.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="accent" size="lg" asChild>
                <Link href="/submit-resume">
                  Submit Your Resume
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/jobs">View Open Mandates</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground">
            Current Published Openings
          </h2>
          {JOBS_DATA.length === 0 ? (
            <div className="mt-6 rounded-xl border border-border bg-surface p-8 text-center">
              <Briefcase className="mx-auto h-10 w-10 text-muted" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                No Active Public Listings Published Yet
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Only approved, active mandates are published here. Submit your
                resume for our talent network so our consultants can reach out
                when a matching role opens.
              </p>
              <Button variant="accent" asChild className="mt-6">
                <Link href="/submit-resume">Submit General CV</Link>
              </Button>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
