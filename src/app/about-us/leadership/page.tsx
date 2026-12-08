import { buildPageMetadata } from "@/lib/seo";
import { CorporatePageTemplate } from "@/components/sections/CorporatePageTemplate";

export const metadata = buildPageMetadata({
  title: "Leadership",
  description:
    "Leadership profiles for Strategic Locus (pending verified executive biographies).",
  path: "/about-us/leadership",
});

export default function LeadershipPage() {
  return (
    <CorporatePageTemplate
      breadcrumbs={[
        { label: "About Us", href: "/about-us" },
        { label: "Leadership" },
      ]}
      eyebrow="Leadership"
      title="Organisational Leadership"
      description="Strategic Locus is guided by recruitment and workforce advisory leadership committed to ethical hiring standards and client accountability."
      notice="Note: Verified leadership names, designations, and biographies are pending final business confirmation and are intentionally omitted here."
      sections={[
        {
          heading: "Leadership Profiles (Pending Verified Details)",
          paragraphs: [
            "This section is structured to display verified executive profiles, functional practice leads, and governance credentials once approved by Strategic Locus.",
          ],
        },
      ]}
    />
  );
}
