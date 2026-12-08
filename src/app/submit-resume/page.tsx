import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CandidateResumeForm } from "@/components/forms/CandidateResumeForm";

export const metadata = buildPageMetadata({
  title: "Submit Resume",
  description:
    "Submit your resume to Strategic Locus for relevant corporate, technical, and industrial career opportunities across India.",
  path: "/submit-resume",
});

export default function SubmitResumePage() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { label: "Careers", href: "/careers" },
              { label: "Submit Resume" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Candidate Profile Submission
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Submit Your Resume
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Share your experience, skills, and preferred locations. Candidate
              profiles are kept strictly confidential and never published
              publicly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
            <CandidateResumeForm />
          </div>
        </div>
      </section>
    </div>
  );
}
