import { buildPageMetadata } from "@/lib/seo";
import { CorporatePageTemplate } from "@/components/sections/CorporatePageTemplate";

export const metadata = buildPageMetadata({
  title: "Why Strategic Locus",
  description:
    "Discover why organisations partner with Strategic Locus for permanent recruitment, executive search, and workforce solutions across India.",
  path: "/about-us/why-strategic-locus",
});

export default function WhyStrategicLocusPage() {
  return (
    <CorporatePageTemplate
      breadcrumbs={[
        { label: "About Us", href: "/about-us" },
        { label: "Why Strategic Locus" },
      ]}
      eyebrow="Why Strategic Locus"
      title="Recruitment Built on Alignment, Rigour & Accountability"
      description="Organisations choose Strategic Locus when shortlist relevance, structured screening, and consistent communication matter."
      sections={[
        {
          heading: "Quality Over Resume Volume",
          paragraphs: [
            "Unfiltered resume volume slows down hiring managers. We calibrate each mandate thoroughly so every shortlisted profile is evaluated against role competencies, compensation alignment, and location readiness.",
          ],
        },
        {
          heading: "Pan-India Reach Across Corporate & Industrial Markets",
          paragraphs: [
            "Whether hiring corporate specialists in major metro centres or mobilising technical engineers for regional manufacturing belts, our sourcing reach adapts to your geographic footprint.",
          ],
        },
        {
          heading: "Confidentiality & Professional Candidate Care",
          paragraphs: [
            "We treat client mandates and candidate records with strict confidentiality, ensuring transparent communication at every stage from initial screening to offer acceptance.",
          ],
        },
      ]}
    />
  );
}
