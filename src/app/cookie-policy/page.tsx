import { buildPageMetadata } from "@/lib/seo";
import { CorporatePageTemplate } from "@/components/sections/CorporatePageTemplate";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  description: "Cookie and analytics consent policy for the Strategic Locus website.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <CorporatePageTemplate
      breadcrumbs={[{ label: "Cookie Policy" }]}
      eyebrow="Legal & Governance"
      title="Cookie Policy"
      description="Information on essential cookies and consent-aware analytics on the Strategic Locus website."
      sections={[
        {
          heading: "Essential Functionality",
          paragraphs: [
            "Essential cookies may be used to support basic site navigation, security, and form session integrity.",
          ],
        },
        {
          heading: "Consent-Aware Analytics",
          paragraphs: [
            "Non-essential analytics tracking (such as Google Analytics 4) is configured to respect user consent preferences and never transmits personal data or resume URLs.",
          ],
        },
      ]}
      ctaHeading="Questions?"
      ctaDescription="Contact our team for any privacy or cookie enquiries."
      ctaHref="/contact-us"
      ctaLabel="Contact Us"
    />
  );
}
