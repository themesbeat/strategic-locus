import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarCheck,
  CheckSquare,
  ClipboardList,
  FileCheck,
  Handshake,
  Headphones,
  Info,
  Layers,
  MapPin,
  Network,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import type { ServiceItem } from "@/types/service";
import { getServicesBySlugs } from "@/data/services";
import { INDUSTRIES_DATA, getIndustriesBySlugs } from "@/data/industries";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ServiceDetailTemplateProps {
  service: ServiceItem;
}

const CAPABILITY_ICONS = [
  ClipboardList,
  Search,
  CheckSquare,
  CalendarCheck,
  Handshake,
  Headphones,
];

const ADVANTAGE_CARDS = [
  {
    icon: MapPin,
    title: "Pan-India Recruitment Reach",
    description:
      "Talent sourcing across metropolitan centres, industrial corridors, and regional markets throughout India.",
  },
  {
    icon: Layers,
    title: "Multi-Industry Understanding",
    description:
      "Sector familiarity spanning manufacturing, services, financial institutions, healthcare, and infrastructure.",
  },
  {
    icon: SlidersHorizontal,
    title: "Flexible Hiring Solutions",
    description:
      "Adaptable engagement models aligned to single-role mandates or multi-department hiring plans.",
  },
  {
    icon: Handshake,
    title: "Dedicated Hiring Coordination",
    description:
      "Structured communication and interview management aligned with your hiring managers.",
  },
  {
    icon: FileCheck,
    title: "Quality-Focused Candidate Screening",
    description:
      "Careful evaluation of role competencies, domain experience, and organisational fit.",
  },
  {
    icon: Users,
    title: "Long-Term Business Partnerships",
    description:
      "Consultative relationships built on accountability, transparency, and sustained workforce support.",
  },
];

const RELATED_ICON_MAP: Record<string, typeof Award> = {
  "executive-search": Award,
  "contract-manpower": Briefcase,
  "recruitment-process-outsourcing": Network,
  "permanent-recruitment": Users,
  "bulk-hiring": Layers,
  "industrial-manpower": ClipboardList,
};

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const industriesList =
    service.relevantIndustrySlugs.length > 0
      ? getIndustriesBySlugs(service.relevantIndustrySlugs)
      : INDUSTRIES_DATA;
  const relatedServices = getServicesBySlugs(service.relatedServiceSlugs);
  const heroImageSrc = service.heroImage.endsWith(".svg")
    ? "/images/about-consultation.jpg"
    : service.heroImage;

  return (
    <div>
      {/* Section 1: Breadcrumb & Hero Banner */}
      <section className="border-b border-white/10 bg-[#132C42] text-white">
        <div className="border-b border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-3.5">
            <Breadcrumbs
              light
              separator="slash"
              className="mb-0"
              items={[
                { label: "Solutions", href: "/solutions" },
                { label: service.name },
              ]}
            />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5B982]">
                <span className="h-px w-6 bg-[#D5B982]" aria-hidden="true" />
                {service.name}
              </p>
              <h1 className="mt-4 max-w-[540px] text-[34px] font-bold leading-[42px] tracking-[-0.02em] text-white lg:text-[50px] lg:leading-[56px]">
                {service.heroHeading}
                {service.heroHeadingHighlight && (
                  <>
                    {" "}
                    <span className="text-[#D5B982]">
                      {service.heroHeadingHighlight}
                    </span>
                  </>
                )}
              </h1>
              <p className="mt-5 max-w-[530px] text-base leading-[26px] text-[#BBC7DA]">
                {service.heroDescription}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  variant="accent"
                  size="lg"
                  className="bg-black text-white hover:bg-black/90"
                  asChild
                >
                  <Link href={service.ctaHref}>
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="#approach">Explore Our Approach</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 border-b-4 border-b-[#D5B982] bg-[#1A3248] shadow-xl">
                <Image
                  src={heroImageSrc}
                  alt={service.heroImageAlt}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Configurable / Draft Notice (e.g., RPO) */}
      {service.isDraftNotice && (
        <div className="border-b border-border bg-surface-elevated">
          <div className="mx-auto flex max-w-7xl items-start gap-3 px-6 py-4 text-sm text-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#132C42]" />
            <p>{service.isDraftNotice}</p>
          </div>
        </div>
      )}

      {/* Section 2: Overview */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
                <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
                Overview
              </p>
              <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[36px] lg:leading-[44px]">
                {service.overviewHeading ??
                  `How We Support Your ${service.name} Goals`}
              </h2>
            </div>
            <div className="space-y-5 text-base leading-[26px] text-[var(--color-text-secondary)] lg:col-span-7">
              {service.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Key Capabilities ("What Our Service Covers") */}
      <section className="border-y border-border bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Key Capabilities
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[36px] lg:leading-[44px]">
              What Our Service Covers
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <div
                  key={cap.title}
                  className="rounded-xl border border-border bg-background p-7 shadow-xs"
                >
                  <Icon
                    className="h-5 w-5 text-[#132C42]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-[18px] font-semibold leading-[26px] text-[#132C42]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[22px] text-[var(--color-text-secondary)]">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Our Service Delivery Approach */}
      <section id="approach" className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Our Service Delivery Approach
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[36px] lg:leading-[44px]">
              A Structured Approach to Better Hiring.
            </h2>
          </div>

          <div className="relative mt-12">
            <div
              className="absolute top-5 right-0 left-0 hidden h-px bg-[#DFE2E9] lg:block"
              aria-hidden="true"
            />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {service.deliveryProcess.map((step) => (
                <div key={step.stepNumber} className="relative">
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B982] bg-[#132C42] text-xs font-bold text-[#D5B982]">
                    {step.stepNumber}
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#132C42]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[22px] text-[var(--color-text-secondary)]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Industries We Serve */}
      <section
        id="industries"
        className="border-y border-border bg-surface py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Industries We Serve
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[36px] lg:leading-[44px]">
              Industry-Focused Recruitment Solutions
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industriesList.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex items-center justify-between rounded-lg border border-border bg-background px-5 py-4 transition-colors hover:border-[#132C42]"
              >
                <span className="text-base font-semibold text-[#132C42]">
                  {industry.name}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#697586] transition-transform group-hover:translate-x-0.5 group-hover:text-[#132C42]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: The Strategic Locus Advantage */}
      <section className="border-b border-white/10 bg-[#132C42] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D5B982]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              The Strategic Locus Advantage
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-white lg:text-[36px] lg:leading-[44px]">
              Why Organisations Choose Strategic Locus
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGE_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-white/10 bg-[#1A3248]/60 p-7"
                >
                  <Icon
                    className="h-5 w-5 text-[#D5B982]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-[18px] font-semibold leading-[26px] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[22px] text-white/75">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Related Services */}
      {relatedServices.length > 0 && (
        <section className="border-b border-border bg-surface py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
                <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
                Related Services
              </p>
              <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[36px] lg:leading-[44px]">
                Explore Our Other Recruitment Solutions
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {relatedServices.map((rel) => {
                const RelIcon = RELATED_ICON_MAP[rel.slug] ?? Briefcase;
                return (
                  <div
                    key={rel.slug}
                    className="flex flex-col justify-between rounded-xl border border-border bg-background p-7 shadow-xs"
                  >
                    <div>
                      <RelIcon
                        className="h-5 w-5 text-[#132C42]"
                        aria-hidden="true"
                      />
                      <h3 className="mt-4 text-[18px] font-semibold leading-[26px] text-[#132C42]">
                        {rel.name}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[22px] text-[var(--color-text-secondary)]">
                        {rel.shortDescription}
                      </p>
                    </div>
                    <div className="mt-6 pt-2">
                      <Link
                        href={`/solutions/${rel.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132C42] hover:underline"
                      >
                        Explore Service
                        <ArrowRight className="h-3.5 w-3.5 text-[#8B6F38]" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Section 8: FAQs */}
      {service.faqs.length > 0 && (
        <section className="bg-background py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
                <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
                FAQs
              </p>
              <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[36px] lg:leading-[44px]">
                Frequently Asked Questions
              </h2>
            </div>

            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className="mt-10"
            >
              {service.faqs.map((faq, idx) => (
                <AccordionItem key={faq.question} value={`faq-${idx}`}>
                  <AccordionTrigger className="text-[#132C42]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* Section 9: Bottom Employer Enquiry CTA Card */}
      <section className="border-t border-border bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-border border-t-4 border-t-[#D5B982] bg-background p-8 shadow-xs sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
                Employer Enquiry
              </p>
              <h2 className="mt-2.5 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[34px] lg:leading-[42px]">
                Looking for the Right Talent for Your Organisation?
              </h2>
              <p className="mt-3 text-base leading-[26px] text-[var(--color-text-secondary)]">
                Let&apos;s understand your workforce requirements and explore a
                recruitment solution aligned with your business goals.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-3 lg:items-center">
              <Button variant="default" size="lg" asChild>
                <Link href={service.ctaHref}>
                  {service.ctaLabel}
                  <ArrowRight className="h-4 w-4 text-[#D5B982]" />
                </Link>
              </Button>
              <Link
                href="/contact-us"
                className="text-sm font-semibold text-[#132C42] underline underline-offset-4 hover:text-[#1A3248]"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
