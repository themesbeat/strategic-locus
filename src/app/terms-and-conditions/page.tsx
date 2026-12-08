import { buildPageMetadata } from "@/lib/seo";
import { CorporatePageTemplate } from "@/components/sections/CorporatePageTemplate";

export const metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description: "Terms and Conditions for using the Strategic Locus website.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <CorporatePageTemplate
      breadcrumbs={[{ label: "Terms & Conditions" }]}
      eyebrow="Legal & Governance"
      title="Terms & Conditions"
      description="Terms governing access to and use of the Strategic Locus website."
      notice="Draft Policy Structure: Final legal entity details and jurisdiction clauses are pending business confirmation."
      sections={[
        {
          heading: "Website Use",
          paragraphs: [
            "Content on this website is provided for general corporate information regarding Strategic Locus recruitment and workforce solutions. Commercial engagements are governed by separate written agreements executed between Strategic Locus and client organisations.",
          ],
        },
        {
          heading: "Intellectual Property",
          paragraphs: [
            "All trademarks, logos, text, and layout materials displayed on this website remain the property of Strategic Locus or its respective licensors.",
          ],
        },
      ]}
      ctaHeading="Need Assistance?"
      ctaDescription="Contact our team for commercial or general enquiries."
      ctaHref="/contact-us"
      ctaLabel="Contact Us"
    />
  );
}
