import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/button";

interface CorporateSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface CorporatePageTemplateProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  notice?: string;
  sections: CorporateSection[];
  ctaHeading?: string;
  ctaDescription?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function CorporatePageTemplate({
  breadcrumbs,
  eyebrow,
  title,
  description,
  notice,
  sections,
  ctaHeading = "Discuss Your Hiring Requirements",
  ctaDescription = "Connect with Strategic Locus to explore how our recruitment capabilities can support your organisation.",
  ctaHref = "/hire-talent",
  ctaLabel = "Hire Talent",
}: CorporatePageTemplateProps) {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs light items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              {description}
            </p>
          </div>
        </div>
      </section>

      {notice && (
        <div className="border-b border-border bg-surface-elevated">
          <div className="mx-auto max-w-7xl px-4 py-4 text-sm text-foreground sm:px-6 lg:px-8">
            {notice}
          </div>
        </div>
      )}

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
          {sections.map((section) => (
            <div key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[var(--color-text-secondary)]"
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-foreground">{ctaHeading}</h2>
            <p className="mt-2 text-base text-[var(--color-text-secondary)]">
              {ctaDescription}
            </p>
          </div>
          <Button variant="accent" size="lg" asChild className="shrink-0">
            <Link href={ctaHref}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
