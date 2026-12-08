import { buildPageMetadata } from "@/lib/seo";
import { CorporatePageTemplate } from "@/components/sections/CorporatePageTemplate";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for the Strategic Locus corporate website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <CorporatePageTemplate
      breadcrumbs={[{ label: "Privacy Policy" }]}
      eyebrow="Legal & Governance"
      title="Privacy Policy"
      description="How Strategic Locus handles website enquiries and business contact information."
      notice="Draft Policy Structure: Legal entity name, registered address, and grievance officer contact details will be populated once verified business details are confirmed."
      sections={[
        {
          heading: "Information Collected",
          paragraphs: [
            "When you submit an employer enquiry or contact request, we collect business contact details such as your name, company name, business email, phone number, and hiring requirements solely to respond to your request.",
          ],
        },
        {
          heading: "Purpose & Confidentiality",
          paragraphs: [
            "Submitted information is used exclusively for evaluating and responding to recruitment or business enquiries. We do not sell personal or corporate contact information to third parties.",
          ],
        },
        {
          heading: "Candidate Information",
          paragraphs: [
            "Information submitted by job seekers and candidates is governed additionally by our Candidate Privacy Policy.",
          ],
        },
      ]}
      ctaHeading="Questions About Data Privacy?"
      ctaDescription="Reach out to our team via the Contact Us page."
      ctaHref="/contact-us"
      ctaLabel="Contact Us"
    />
  );
}
