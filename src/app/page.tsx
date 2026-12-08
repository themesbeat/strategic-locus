import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Handshake,
  HeartPulse,
  Layers,
  ShieldCheck,
  Sprout,
  Store,
  Target,
  Truck,
  Users,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { INSIGHTS_DATA } from "@/data/insights";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = buildPageMetadata({
  title: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.tagline}`,
  description: `${SITE_CONFIG.positioning} ${SITE_CONFIG.tagline}`,
  path: "/",
});

const CAPABILITY_STRIP = [
  {
    label: "Talent Acquisition",
    icon: Target,
    href: "/solutions/permanent-recruitment",
  },
  {
    label: "Executive Search",
    icon: Award,
    href: "/solutions/executive-search",
  },
  {
    label: "Contract Workforce",
    icon: Layers,
    href: "/solutions/contract-manpower",
  },
  {
    label: "Bulk Hiring",
    icon: Users,
    href: "/solutions/bulk-hiring",
  },
];

const WHY_STRATEGIC_LOCUS = [
  {
    icon: Compass,
    title: "Pan-India Talent Reach",
    description:
      "Sourcing capabilities spanning metropolitan hubs, industrial corridors, and emerging Tier-2 and Tier-3 business centres across India.",
  },
  {
    icon: Layers,
    title: "Multi-Industry Recruitment Expertise",
    description:
      "Specialised sector understanding across manufacturing, services, financial institutions, and infrastructure enterprises.",
  },
  {
    icon: Handshake,
    title: "Dedicated Recruitment Approach",
    description:
      "Account-focused delivery teams aligned with your hiring managers, timelines, and organisational priorities.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Focused Candidate Screening",
    description:
      "Structured evaluation against role competencies, domain experience, and cultural alignment before shortlisting.",
  },
  {
    icon: Target,
    title: "Flexible Workforce Solutions",
    description:
      "Adaptable engagement models covering executive search, permanent hiring, contract staffing, and RPO.",
  },
  {
    icon: Users,
    title: "Long-Term Business Partnerships",
    description:
      "Built on accountability, responsiveness, and consistent delivery across evolving workforce cycles.",
  },
];

const APPROACH_STEPS = [
  {
    step: "01",
    title: "Understand",
    description:
      "Understand the organisation, role requirements and workforce objectives.",
  },
  {
    step: "02",
    title: "Source",
    description:
      "Identify and attract suitable talent through relevant sourcing channels.",
  },
  {
    step: "03",
    title: "Evaluate",
    description:
      "Screen, assess and shortlist candidates against agreed criteria.",
  },
  {
    step: "04",
    title: "Select",
    description: "Coordinate interviews, feedback and selection.",
  },
  {
    step: "05",
    title: "Deliver",
    description:
      "Support offer coordination, onboarding and workforce deployment as applicable.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section (Deep Navy #132C42) */}
      <section className="border-b border-white/10 bg-[#132C42] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D5B982]">
                <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
                Pan-India Corporate Recruitment Consultancy
              </p>
              <h1 className="mt-4 text-[34px] font-bold leading-[42px] tracking-[-0.02em] text-white lg:text-[52px] lg:leading-[60px]">
                People Solutions
                <br />
                That Power
                <br />
                <span className="text-[#D5B982]">Business Growth.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-[26px] text-white/80 lg:text-[18px] lg:leading-[28px]">
                Connecting exceptional talent with ambitious organisations.
                Strategic Locus delivers intelligent recruitment, executive
                search and contract workforce solutions across India.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  variant="accent"
                  size="lg"
                  className="text-black"
                  asChild
                >
                  <Link href="/hire-talent">
                    Find the Right Talent
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/careers">Explore Opportunities</Link>
                </Button>
              </div>
              <ul className="mt-8 flex max-w-xl flex-wrap gap-x-8 gap-y-2.5 border-t border-white/15 pt-6 text-xs font-medium text-white/80 sm:text-sm">
                <li className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Compass className="h-4 w-4 shrink-0 text-[#D5B982]" />
                  Pan-India Recruitment Reach
                </li>
                <li className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Building2 className="h-4 w-4 shrink-0 text-[#D5B982]" />
                  Multi-Industry Expertise
                </li>
                <li className="inline-flex items-center gap-2 whitespace-nowrap">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#D5B982]" />
                  Permanent &amp; Contract Staffing
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-white/15 border-b-4 border-b-[#D5B982] bg-[#1A3248] shadow-xl">
                <Image
                  src="/images/hero-corporate.jpg"
                  alt="Strategic Locus corporate recruitment consultation"
                  width={800}
                  height={600}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Capability Strip */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
          {CAPABILITY_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-4 py-5 transition-colors hover:bg-background sm:px-6"
              >
                <Icon className="h-5 w-5 shrink-0 text-[#132C42]" />
                <span className="text-sm font-semibold text-foreground">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. About Strategic Locus */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-border shadow-sm">
              <Image
                src="/images/about-consultation.jpg"
                alt="Strategic Locus talent acquisition methodology"
                width={800}
                height={600}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              Your Strategic Partner in Talent Acquisition.
            </h2>
            <p className="mt-4 text-base leading-[26px] text-[var(--color-text-secondary)]">
              At Strategic Locus, we understand that the right people are the
              foundation of every successful organisation. We partner with
              businesses to identify, attract and deliver talent that drives
              performance and sustainable growth.
            </p>
            <ul className="mt-7 space-y-5">
              {[
                {
                  icon: Briefcase,
                  title: "Understanding Business Needs",
                  description:
                    "Aligned to your organisational structure, operational timelines, and leadership culture.",
                },
                {
                  icon: Users,
                  title: "Access to Quality Talent",
                  description:
                    "Curated talent networks across leadership, functional, and technical disciplines.",
                },
                {
                  icon: CheckCircle2,
                  title: "Reliable Recruitment Delivery",
                  description:
                    "Consistent, transparent execution from initial mandate to successful onboarding.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-[#132C42]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#132C42]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-[22px] text-[var(--color-text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8">
              <Button variant="default" size="lg" asChild>
                <Link href="/about-us">
                  Discover Strategic Locus
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Recruitment & Workforce Solutions (#F5F6F7) */}
      <section className="border-y border-border bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#535F70]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Our Recruitment &amp; Workforce Solutions
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              Comprehensive Workforce Solutions.
            </h2>
            <p className="mt-3 text-base leading-[26px] text-[var(--color-text-secondary)]">
              From individual leadership appointments to large-scale workforce
              deployment, we deliver recruitment solutions aligned with your
              business objectives.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, index) => {
              const serviceIcons = [
                Users,
                Award,
                Briefcase,
                Layers,
                Building2,
                Compass,
              ];
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <Card
                  key={service.id}
                  className="flex flex-col justify-between bg-background transition-shadow hover:shadow-md"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#EEF1F8] bg-surface text-[#132C42]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      {service.isDraftNotice && (
                        <Badge variant="outline">Configurable</Badge>
                      )}
                    </div>
                    <CardTitle className="pt-4 text-[18px] font-semibold leading-[26px] text-[#132C42]">
                      {service.name}
                    </CardTitle>
                    <CardDescription className="pt-1 text-[14px] leading-[22px]">
                      {service.shortDescription}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border-t border-[#EEF1F8] pt-4">
                      <Link
                        href={`/solutions/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132C42] hover:underline"
                      >
                        Explore Solution
                        <ArrowRight className="h-3.5 w-3.5 text-[#8B6F38]" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Industries We Serve (#FFFFFF) */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#535F70]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Industries We Serve
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              Industry Expertise. One Recruitment Partner.
            </h2>
            <p className="mt-3 text-base leading-[26px] text-[var(--color-text-secondary)]">
              Deep understanding of industry-specific hiring requirements across
              India&apos;s diverse business landscape.
            </p>
          </div>

          {/* 3 Featured Dark-Overlay Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                slug: "manufacturing-industrial",
                eyebrow: "Industrial Sector",
                name: "Manufacturing & Industrial",
                hasImage: true,
              },
              {
                slug: "hospitality",
                eyebrow: "Service Excellence",
                name: "Hospitality",
                hasImage: false,
              },
              {
                slug: "bfsi",
                eyebrow: "Financial Leadership",
                name: "BFSI & Financial Services",
                hasImage: false,
              },
            ].map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-xl border border-[#132C42] bg-[#0B2239] p-6 text-white transition-transform hover:-translate-y-0.5"
              >
                {industry.hasImage && (
                  <>
                    <Image
                      src="/images/industry-card-bg.jpg"
                      alt=""
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B2239]/95 via-[#0B2239]/65 to-[#0B2239]/35"
                      aria-hidden="true"
                    />
                  </>
                )}
                <div className="relative z-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D5B982]">
                    {industry.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-[20px] font-semibold leading-[28px] text-white">
                    {industry.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* 6 Secondary Industry Icon-Box Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                slug: "logistics-supply-chain",
                name: "Logistics & Supply Chain",
                subtitle: "Warehousing, fleet, and operations talent",
                icon: Truck,
              },
              {
                slug: "sales-fmcg",
                name: "Sales & FMCG",
                subtitle: "Commercial, distribution, and retail leadership",
                icon: Store,
              },
              {
                slug: "healthcare",
                name: "Healthcare",
                subtitle: "Clinical, hospital administration, and life sciences",
                icon: HeartPulse,
              },
              {
                slug: "construction-infrastructure",
                name: "Construction & Infrastructure",
                subtitle: "Project engineering, EPC, and site management",
                icon: Building2,
              },
              {
                slug: "agriculture",
                name: "Agriculture",
                subtitle: "Agri-business, processing, and rural operations",
                icon: Sprout,
              },
              {
                slug: "other-industries",
                name: "Other Industries",
                subtitle: "Tailored mandates across emerging sectors",
                icon: Layers,
              },
            ].map((industry) => {
              const Icon = industry.icon;
              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group flex items-start gap-4 rounded-lg border border-border bg-surface p-5 transition-colors hover:border-[#132C42] hover:bg-background"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-[#132C42]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#132C42] group-hover:underline">
                      {industry.name}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[20px] text-[var(--color-text-secondary)]">
                      {industry.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Why Strategic Locus (Deep Navy #132C42) */}
      <section className="border-y border-white/10 bg-[#132C42] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D5B982]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              The Strategic Locus Advantage
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-white lg:text-[40px] lg:leading-[48px]">
              Why Leading Businesses
              <br />
              Choose Strategic Locus.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_STRATEGIC_LOCUS.map((item) => {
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

      {/* 7. Our Recruitment Approach (5-Step Horizontal Timeline) */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#535F70]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Our Recruitment Approach
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              A Structured Approach to Better Hiring.
            </h2>
          </div>

          <div className="relative mt-12">
            {/* Horizontal connecting line on desktop */}
            <div
              className="absolute top-5 right-0 left-0 hidden h-px bg-[#DFE2E9] lg:block"
              aria-hidden="true"
            />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {APPROACH_STEPS.map((item) => (
                <div key={item.step} className="relative">
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B982] bg-[#132C42] text-xs font-bold text-[#D5B982]">
                    {item.step}
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#132C42]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[22px] text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Employer Conversion Section */}
      <section className="border-y border-border bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-border border-t-2 border-t-[#D5B982] bg-background p-8 shadow-xs sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
                For Employers &amp; Decision-Makers
              </p>
              <h2 className="mt-2.5 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[36px] lg:leading-[44px]">
                Looking for the Right Talent?
              </h2>
              <p className="mt-3 text-base leading-[26px] text-[var(--color-text-secondary)]">
                Tell us about your hiring requirements. Our team will work with
                you to identify the right recruitment or workforce solution.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-3 lg:items-center">
              <Button variant="default" size="lg" asChild>
                <Link href="/hire-talent">
                  Discuss Your Hiring Requirements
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

      {/* 9. Candidate Conversion Section (2-Column) */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#535F70]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Careers &amp; Opportunities
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              Your Next Career Opportunity Starts Here.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-[26px] text-[var(--color-text-secondary)]">
              Connect with opportunities across industries and take the next
              step in your professional journey.
            </p>
            <div className="mt-8">
              <Button
                variant="outline"
                size="lg"
                className="border-[#132C42]/40 text-[#132C42] hover:bg-surface"
                asChild
              >
                <Link href="/careers">
                  Explore Career Opportunities
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border shadow-sm">
              <Image
                src="/images/careers-workplace.jpg"
                alt="Indian professionals collaborating in a bright modern corporate office"
                width={800}
                height={600}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Insights & Resources */}
      <section className="border-t border-border bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#535F70]">
                <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
                Insights &amp; Resources
              </p>
              <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
                Insights That Move Businesses Forward.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132C42] hover:underline"
            >
              View all insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {INSIGHTS_DATA.map((article) => (
              <Card
                key={article.id}
                className="flex flex-col justify-between overflow-hidden bg-background"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8B6F38]">
                      {article.category}
                    </p>
                    <CardTitle className="pt-1.5 text-[18px] font-semibold leading-[26px] text-[#132C42]">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="pt-1 text-[14px] leading-[22px]">
                      {article.excerpt}
                    </CardDescription>
                  </CardHeader>
                </div>
                <CardContent>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132C42] hover:underline"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 text-[#8B6F38]" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
