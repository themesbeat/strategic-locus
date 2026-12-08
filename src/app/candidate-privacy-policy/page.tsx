import { buildPageMetadata } from "@/lib/seo";
import { CorporatePageTemplate } from "@/components/sections/CorporatePageTemplate";

export const metadata = buildPageMetadata({
  title: "Candidate Privacy Policy",
  description:
    "How Strategic Locus handles candidate profiles, resumes, consent, and data deletion requests.",
  path: "/candidate-privacy-policy",
});

export default function CandidatePrivacyPolicyPage() {
  return (
    <CorporatePageTemplate
      breadcrumbs={[{ label: "Candidate Privacy Policy" }]}
      eyebrow="Candidate Data Protection"
      title="Candidate Privacy Policy"
      description="Our commitment to protecting candidate personal details, resumes, and application records."
      notice="Draft Policy Structure: Designated Data Protection / Grievance Officer contact details will be added once verified."
      sections={[
        {
          heading: "Strict Non-Public Handling",
          paragraphs: [
            "Candidate resumes, contact details, and application records are never published publicly or indexed by search engines. Access is restricted to authorised recruitment personnel.",
          ],
        },
        {
          heading: "Consent, Correction & Deletion",
          paragraphs: [
            "Candidates submit profiles with explicit consent for recruitment evaluation. Candidates may request correction or deletion of their profile and resume records at any time.",
          ],
        },
      ]}
      ctaHeading="Ready to Share Your Profile?"
      ctaDescription="Submit your resume through our candidate submission page."
      ctaHref="/submit-resume"
      ctaLabel="Submit Resume"
    />
  );
}
