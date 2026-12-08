import { buildPageMetadata } from "@/lib/seo";
import { CorporatePageTemplate } from "@/components/sections/CorporatePageTemplate";
import { SITE_CONFIG } from "@/data/site";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Strategic Locus — a Pan-India recruitment, talent acquisition, and contract workforce solutions partner.",
  path: "/about-us",
});

export default function AboutUsPage() {
  return (
    <CorporatePageTemplate
      breadcrumbs={[{ label: "About Us" }]}
      eyebrow="About Strategic Locus"
      title={SITE_CONFIG.tagline}
      description="Strategic Locus is a Pan-India recruitment, talent acquisition, and workforce solutions partner helping corporates, MNCs, and growing organisations build dependable teams."
      sections={[
        {
          heading: "Who We Are",
          paragraphs: [
            "Hiring the right people is foundational to operational execution and long-term business resilience. Strategic Locus works closely with HR leaders, plant heads, and business decision-makers across India to deliver structured, role-calibrated recruitment.",
            "Rather than operating as a transactional resume forwarder, we focus on understanding your organisational context, functional expectations, and timeline priorities before activating targeted talent sourcing.",
          ],
        },
        {
          heading: "What We Do",
          paragraphs: [
            "Our service portfolio spans Permanent Recruitment, Executive Search, Contract Manpower & Staffing, Bulk & Volume Hiring, Industrial & Technical Manpower, and configurable Recruitment Process Outsourcing (RPO) frameworks.",
          ],
          bullets: [
            "Pan-India sourcing across corporate metros, regional commercial hubs, and industrial belts.",
            "Dedicated employer enquiry and candidate evaluation workflows.",
            "Sector-aligned recruitment practices across manufacturing, BFSI, logistics, sales, healthcare, hospitality, infrastructure, and agribusiness.",
          ],
        },
      ]}
    />
  );
}
