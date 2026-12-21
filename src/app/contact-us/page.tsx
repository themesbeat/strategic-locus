import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Strategic Locus for corporate recruitment enquiries, partnerships, or general questions.",
  path: "/contact-us",
});

export default function ContactUsPage() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Contact Us" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Contact Strategic Locus
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Connect With Our Team
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Reach out for general corporate enquiries, or use our dedicated
              employer and candidate portals below.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
              <h2 className="mb-6 text-xl font-bold text-foreground">
                General Enquiry Form
              </h2>
              <ContactEnquiryForm />
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="text-lg font-bold text-foreground">
                Corporate Contact Details
              </h2>
              <div className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
                <p>
                  <strong className="text-foreground">Office:</strong>
                  <span className="mt-1 block whitespace-pre-line">
                    {SITE_CONFIG.contactPlaceholders.address}
                  </span>
                </p>
                <p>
                  <strong className="text-foreground">Email:</strong>{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.contactPlaceholders.email}`}
                    className="hover:text-foreground hover:underline"
                  >
                    {SITE_CONFIG.contactPlaceholders.email}
                  </a>
                </p>
                <p>
                  <strong className="text-foreground">Phone:</strong>{" "}
                  <a
                    href={`tel:${SITE_CONFIG.contactPlaceholders.phone}`}
                    className="hover:text-foreground hover:underline"
                  >
                    {SITE_CONFIG.contactPlaceholders.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <h2 className="text-lg font-bold text-foreground">
                Dedicated Portals
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    href="/hire-talent"
                    className="font-medium text-primary hover:underline"
                  >
                    Employer Hiring Enquiry →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/submit-resume"
                    className="font-medium text-primary hover:underline"
                  >
                    Candidate Resume Submission →
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
