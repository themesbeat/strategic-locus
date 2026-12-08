import { buildPageMetadata } from "@/lib/seo";
import { CorporatePageTemplate } from "@/components/sections/CorporatePageTemplate";

export const metadata = buildPageMetadata({
  title: "Our Approach",
  description:
    "Explore Strategic Locus's structured recruitment methodology from role calibration and market mapping to screening and onboarding follow-up.",
  path: "/our-approach",
});

export default function OurApproachPage() {
  return (
    <CorporatePageTemplate
      breadcrumbs={[{ label: "Our Approach" }]}
      eyebrow="Methodology"
      title="A Disciplined Five-Stage Recruitment Process"
      description="Consistency in hiring outcomes comes from a repeatable, transparent delivery framework."
      sections={[
        {
          heading: "1. Role Calibration & Mandate Discovery",
          paragraphs: [
            "We align with HR and hiring managers on core deliverables, non-negotiable competencies, team dynamics, compensation bands, and target timelines.",
          ],
        },
        {
          heading: "2. Market Mapping & Multi-Channel Sourcing",
          paragraphs: [
            "We map relevant industries, competitor benchmarks, and regional talent pools to reach both active and passive professionals.",
          ],
        },
        {
          heading: "3. Structured Evaluation & Shortlisting",
          paragraphs: [
            "Candidates undergo structured screening for functional depth, domain relevance, notice period, and location alignment before shortlist presentation.",
          ],
        },
        {
          heading: "4. Interview Coordination & Feedback Loops",
          paragraphs: [
            "We coordinate interview schedules, gather timely stakeholder feedback, and keep candidates engaged throughout the evaluation process.",
          ],
        },
        {
          heading: "5. Offer Alignment & Pre-Joining Follow-Up",
          paragraphs: [
            "We support transparent offer communication and maintain structured check-ins through notice period and onboarding.",
          ],
        },
      ]}
    />
  );
}
