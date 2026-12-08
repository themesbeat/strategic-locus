import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { IndustryItem } from "@/types/industry";
import { getServicesBySlugs } from "@/data/services";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface IndustryDetailTemplateProps {
  industry: IndustryItem;
}

export function IndustryDetailTemplate({
  industry,
}: IndustryDetailTemplateProps) {
  const relevantServices = getServicesBySlugs(industry.relevantServiceSlugs);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs
            light
            items={[
              { label: "Industries", href: "/industries" },
              { label: industry.name },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Industry Practice — {industry.name}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {industry.heroHeading}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              {industry.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="accent" size="lg" asChild>
                <Link href={`/hire-talent?industry=${industry.slug}`}>
                  Discuss {industry.name} Hiring
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/solutions">Explore Solutions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Sector Context
            </p>
            <h2 className="mt-2 text-2xl font-bold text-foreground">
              Talent Acquisition in {industry.name}
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)] lg:col-span-8">
            {industry.overview.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Challenges & Roles */}
      <section className="border-y border-border bg-surface py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Hiring Challenges
            </p>
            <h2 className="mt-2 text-2xl font-bold text-foreground">
              Sector-Specific Workforce Realities
            </h2>
            <div className="mt-6 space-y-4">
              {industry.industryChallenges.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-border bg-background p-5"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground">
                Roles We Recruit
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                Key functional and operational roles across {industry.name}:
              </p>
              <ul className="mt-5 space-y-3">
                {industry.rolesSupported.map((role) => (
                  <li
                    key={role}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Services */}
      {relevantServices.length > 0 && (
        <section className="py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground">
              Recommended Recruitment Solutions
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {relevantServices.map((service) => (
                <Card key={service.slug}>
                  <CardHeader>
                    <CardTitle className="text-base">{service.name}</CardTitle>
                    <CardDescription className="pt-1">
                      {service.shortDescription}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link
                      href={`/solutions/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {industry.faqs.length > 0 && (
        <section className="border-t border-border bg-surface py-14 lg:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="mt-6">
              {industry.faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-border bg-primary py-14 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Hiring for {industry.name}?
            </h2>
            <p className="mt-2 text-base text-white/80">
              Connect with our recruitment team to discuss your active roles,
              locations, and workforce timelines.
            </p>
          </div>
          <Button variant="accent" size="lg" asChild className="shrink-0">
            <Link href={`/hire-talent?industry=${industry.slug}`}>
              Submit Hiring Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
