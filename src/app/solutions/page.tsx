import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckSquare,
  Handshake,
  HeartPulse,
  Layers,
  MapPin,
  Network,
  SlidersHorizontal,
  Sprout,
  Store,
  Target,
  TrendingUp,
  Truck,
  UserCheck,
  Users,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = buildPageMetadata({
  title: "Solutions & Services Hub",
  description:
    "Workforce solutions designed around your business: Permanent Recruitment, Executive Search, Contract Manpower & Staffing, Bulk & Volume Hiring, Industrial & Technical Manpower, and RPO.",
  path: "/solutions",
});

const CAPABILITY_STRIP = [
  {
    label: "Permanent Hiring",
    href: "/solutions/permanent-recruitment",
    icon: UserCheck,
  },
  {
    label: "Leadership Hiring",
    href: "/solutions/executive-search",
    icon: Award,
  },
  {
    label: "Contract Workforce",
    href: "/solutions/contract-manpower",
    icon: Briefcase,
  },
  {
    label: "Volume Hiring",
    href: "/solutions/bulk-hiring",
    icon: Users,
  },
  {
    label: "Recruitment Operations",
    href: "/solutions/recruitment-process-outsourcing",
    icon: Network,
  },
];

const CORE_SOLUTIONS = [
  {
    title: "Permanent Recruitment",
    slug: "permanent-recruitment",
    icon: UserCheck,
    description:
      "Identify and attract skilled professionals for permanent positions across operational, technical, functional and leadership roles.",
    bullets: [
      "Role and requirement understanding",
      "Candidate sourcing and screening",
      "Shortlisting and interview coordination",
      "Offer and joining coordination",
    ],
    ctaLabel: "Explore Permanent Recruitment",
  },
  {
    title: "Executive Search",
    slug: "executive-search",
    icon: Award,
    description:
      "Find experienced leaders and senior professionals who can influence business performance, strategy and organisational growth.",
    bullets: [
      "Senior leadership search",
      "Confidential talent mapping",
      "Leadership candidate assessment",
      "Interview and selection support",
    ],
    ctaLabel: "Explore Executive Search",
  },
  {
    title: "Contract Manpower & Staffing",
    slug: "contract-manpower",
    icon: Briefcase,
    description:
      "Flexible workforce solutions for businesses that require operational agility, workforce scalability and reliable manpower support.",
    bullets: [
      "Contract workforce sourcing",
      "Skilled and semi-skilled manpower",
      "Workforce deployment coordination",
      "Contract staffing administration, where applicable",
    ],
    ctaLabel: "Explore Contract Manpower",
  },
  {
    title: "Bulk & Volume Hiring",
    slug: "bulk-hiring",
    icon: Users,
    description:
      "Structured recruitment programmes for businesses with high-volume, multi-location or time-sensitive hiring requirements.",
    bullets: [
      "Mass recruitment campaigns",
      "Multi-location hiring",
      "Recruitment drives",
      "Screening and interview coordination",
    ],
    ctaLabel: "Explore Bulk Hiring",
  },
  {
    title: "Industrial & Technical Manpower",
    slug: "industrial-manpower",
    icon: Building2,
    description:
      "Recruitment solutions for manufacturing facilities, industrial operations, engineering businesses and infrastructure projects.",
    bullets: [
      "Technical and engineering recruitment",
      "Skilled and semi-skilled workforce",
      "Production and maintenance roles",
      "Industrial operational manpower",
    ],
    ctaLabel: "Explore Industrial Manpower",
  },
  {
    title: "Recruitment Process Outsourcing (RPO)",
    slug: "recruitment-process-outsourcing",
    icon: Network,
    description:
      "Structured recruitment support to help organisations improve hiring processes, sourcing efficiency and recruitment coordination.",
    bullets: [
      "Recruitment process support",
      "Candidate pipeline management",
      "Hiring coordination",
      "Recruitment reporting",
    ],
    ctaLabel: "Explore RPO Solutions",
  },
];

const BUSINESS_CHALLENGES = [
  {
    badge: "PERMANENT RECRUITMENT",
    title: "When You Need to Hire Specialists",
    description:
      "Build core functional, technical, and operational capability with vetted professionals committed to long-term organisational roles.",
    recommended: "Permanent Recruitment",
    href: "/solutions/permanent-recruitment",
    icon: Target,
  },
  {
    badge: "EXECUTIVE SEARCH",
    title: "When You Need Experienced Leaders",
    description:
      "Appoint senior executives, business unit heads, and directors through discreet market mapping and rigorous leadership evaluation.",
    recommended: "Executive Search",
    href: "/solutions/executive-search",
    icon: Award,
  },
  {
    badge: "CONTRACT STAFFING",
    title: "When You Need Workforce Flexibility",
    description:
      "Respond to project surges, seasonal demand, or shifting plant schedules with dependable contract manpower and deployment coordination.",
    recommended: "Contract Manpower & Staffing",
    href: "/solutions/contract-manpower",
    icon: ArrowLeftRight,
  },
  {
    badge: "BULK & VOLUME HIRING",
    title: "When You Need to Scale Hiring Quickly",
    description:
      "Launch new facilities, expand regional teams, or staff multi-city operations with organised recruitment drives and structured screening.",
    recommended: "Bulk & Volume Hiring",
    href: "/solutions/bulk-hiring",
    icon: TrendingUp,
  },
];

const FEATURED_INDUSTRIES = [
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
];

const SECONDARY_INDUSTRIES = [
  {
    slug: "logistics-supply-chain",
    name: "Logistics & Supply Chain",
    icon: Truck,
  },
  {
    slug: "sales-fmcg",
    name: "Sales & FMCG",
    icon: Store,
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
  },
  {
    slug: "construction-infrastructure",
    name: "Construction & Infrastructure",
    icon: Building2,
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    icon: Sprout,
  },
  {
    slug: "other-industries",
    name: "Other Industries",
    icon: Layers,
  },
];

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Understand",
    description:
      "Understand the business, job requirements, skills and workforce expectations.",
  },
  {
    step: "02",
    title: "Source",
    description:
      "Identify and attract suitable candidates through relevant sourcing channels.",
  },
  {
    step: "03",
    title: "Evaluate",
    description:
      "Screen, assess and shortlist candidates against agreed requirements.",
  },
  {
    step: "04",
    title: "Select",
    description:
      "Coordinate interviews, feedback and candidate selection.",
  },
  {
    step: "05",
    title: "Deliver",
    description:
      "Support offer coordination, joining and workforce deployment as applicable.",
  },
];

const WHY_POINTS = [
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
      "Domain familiarity across manufacturing, services, financial institutions, healthcare, and infrastructure.",
  },
  {
    icon: SlidersHorizontal,
    title: "Flexible Recruitment Solutions",
    description:
      "Tailored engagement models covering executive search, permanent hiring, contract staffing, and RPO.",
  },
  {
    icon: Handshake,
    title: "Dedicated Hiring Coordination",
    description:
      "Structured communication and interview management aligned with your hiring managers and timelines.",
  },
  {
    icon: CheckSquare,
    title: "Quality-Focused Screening",
    description:
      "Careful evaluation of skills, domain background, and role fit prior to presenting shortlisted candidates.",
  },
  {
    icon: Users,
    title: "Long-Term Business Partnerships",
    description:
      "Consultative relationships built on accountability, transparency, and sustained workforce support.",
  },
];

const SOLUTIONS_FAQS = [
  {
    question: "What recruitment services does Strategic Locus offer?",
    answer:
      "Strategic Locus provides Permanent Recruitment, Executive Search, Contract Manpower & Staffing, Bulk & Volume Hiring, Industrial & Technical Manpower, and configurable Recruitment Process Outsourcing (RPO) support.",
  },
  {
    question:
      "Does Strategic Locus provide permanent and contract recruitment?",
    answer:
      "Yes. We support both permanent full-time hiring across corporate and technical functions as well as flexible contract workforce sourcing aligned to project durations and client engagement models.",
  },
  {
    question:
      "Can Strategic Locus support bulk recruitment requirements?",
    answer:
      "Yes. Our Bulk & Volume Hiring practice executes structured multi-location recruitment campaigns, batch screening, and coordinated hiring drives.",
  },
  {
    question: "Which industries does Strategic Locus serve?",
    answer:
      "We serve Manufacturing & Industrial, Hospitality, BFSI & Financial Services, Logistics & Supply Chain, Sales & FMCG, Healthcare, Construction & Infrastructure, Agriculture, and cross-sector corporate functions.",
  },
  {
    question: "Does Strategic Locus provide Pan-India recruitment support?",
    answer:
      "Yes. Our talent sourcing network spans major metropolitan hubs, tier-2 and tier-3 cities, and industrial corridors across India.",
  },
  {
    question: "How can an organisation submit a hiring requirement?",
    answer:
      "You can share your open roles, target locations, and timeline directly through our Hire Talent enquiry form or contact our team via the Contact Us page.",
  },
  {
    question:
      "Can businesses request recruitment support for multiple locations?",
    answer:
      "Yes. We regularly coordinate simultaneous hiring mandates and volume drives across multiple cities, branches, and plant sites.",
  },
];

export default function SolutionsHubPage() {
  return (
    <div>
      {/* Section 1: Hero */}
      <section className="border-b border-white/10 bg-[#132C42] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D5B982]">
                <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
                Our Solutions &amp; Services
              </p>
              <h1 className="mt-4 text-[34px] font-bold leading-[42px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[56px]">
                Workforce Solutions Designed Around{" "}
                <span className="text-[#D5B982]">Your Business.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-[26px] text-white/80 lg:text-[18px] lg:leading-[28px]">
                From strategic leadership hiring to large-scale workforce
                deployment, Strategic Locus delivers flexible, reliable and
                industry-focused talent solutions that help organisations build
                stronger teams.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button variant="accent" size="lg" asChild>
                  <Link href="/hire-talent">
                    Discuss Your Hiring Requirements
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="#solutions-grid">Explore Our Solutions</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-white/15 border-b-4 border-b-[#D5B982] bg-[#1A3248] shadow-xl">
                <Image
                  src="/images/hero-corporate.jpg"
                  alt="Senior Indian HR leaders and business executives in a workforce planning discussion"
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

      {/* Section 2: Capability Navigation Strip */}
      <section className="border-b border-border bg-background py-10">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-[#697586]">
            How We Help Businesses Build Better Teams
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CAPABILITY_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3.5 transition-colors hover:border-[#132C42] hover:bg-surface"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#132C42]">
                    <Icon className="h-4 w-4 shrink-0 text-[#132C42]" />
                    {item.label}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#697586] transition-transform group-hover:translate-x-0.5 group-hover:text-[#132C42]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Core Capabilities (#solutions-grid) */}
      <section
        id="solutions-grid"
        className="border-b border-border bg-surface py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Our Capabilities
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              Recruitment &amp; Workforce Solutions.
            </h2>
            <p className="mt-3 text-base leading-[26px] text-[var(--color-text-secondary)]">
              One recruitment partner. Multiple workforce capabilities.
              Solutions aligned to your business requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.slug}
                  className="flex flex-col justify-between rounded-xl border border-border bg-background p-7 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#EEF1F8] bg-surface text-[#132C42]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-[20px] font-semibold leading-[28px] text-[#132C42]">
                      {sol.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[22px] text-[var(--color-text-secondary)]">
                      {sol.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#EEF1F8] pt-5">
                      {sol.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[13px] leading-[20px] text-foreground"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6F38]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-[#EEF1F8] pt-4">
                    <Link
                      href={`/solutions/${sol.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132C42] hover:underline"
                    >
                      {sol.ctaLabel}
                      <ArrowRight className="h-4 w-4 text-[#8B6F38]" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Solutions by Business Requirement */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Solutions by Business Requirement
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              Different Hiring Challenges. The Right Recruitment Approach.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {BUSINESS_CHALLENGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-[#132C42]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-[#FFEFD4] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6B4F1D]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[20px] font-semibold leading-[28px] text-[#132C42]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[22px] text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-sm">
                    <span className="text-[var(--color-text-secondary)]">
                      Recommended:{" "}
                      <strong className="text-[#132C42]">
                        {item.recommended}
                      </strong>
                    </span>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#132C42] hover:underline"
                    >
                      Explore Solution
                      <ArrowRight className="h-3.5 w-3.5 text-[#8B6F38]" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Industries We Support */}
      <section
        id="industries-support"
        className="border-y border-border bg-surface py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Industries We Support
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              Industry Knowledge That Strengthens Recruitment.
            </h2>
            <p className="mt-3 text-base leading-[26px] text-[var(--color-text-secondary)]">
              We understand that every industry has different workforce
              requirements, talent challenges and operating environments.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {FEATURED_INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-xl border border-[#132C42] bg-[#0B2239] p-6 text-white transition-transform hover:-translate-y-0.5"
              >
                {ind.hasImage && (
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
                    {ind.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-[20px] font-semibold leading-[28px] text-white">
                    {ind.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECONDARY_INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="group flex items-center justify-between rounded-lg border border-border bg-background p-4 transition-colors hover:border-[#132C42]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-[#132C42]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-[#132C42]">
                      {ind.name}
                    </h3>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#697586] transition-transform group-hover:translate-x-0.5 group-hover:text-[#132C42]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Recruitment Delivery Approach */}
      <section id="delivery-approach" className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Our Recruitment Delivery Approach
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              From Requirement to the Right Talent.
            </h2>
          </div>

          <div className="relative mt-12">
            <div
              className="absolute top-5 right-0 left-0 hidden h-px bg-[#DFE2E9] lg:block"
              aria-hidden="true"
            />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {DELIVERY_STEPS.map((item) => (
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

      {/* Section 7: Why Strategic Locus */}
      <section className="border-y border-white/10 bg-[#132C42] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D5B982]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Why Strategic Locus
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-white lg:text-[40px] lg:leading-[48px]">
              A Recruitment Partner Focused on Business Outcomes.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_POINTS.map((item) => {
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

      {/* Section 8: Employer Enquiry CTA Banner */}
      <section
        id="employer-enquiry"
        className="border-b border-border bg-surface py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-border border-t-4 border-t-[#D5B982] bg-background p-8 shadow-xs sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
                Employer Enquiry
              </p>
              <h2 className="mt-2.5 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[36px] lg:leading-[44px]">
                Have a Workforce Requirement?
              </h2>
              <p className="mt-3 text-base leading-[26px] text-[var(--color-text-secondary)]">
                Whether you need one specialist professional or a large
                workforce, let&apos;s discuss a recruitment solution aligned
                with your business needs.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-3 lg:items-center">
              <Button variant="default" size="lg" asChild>
                <Link href="/hire-talent">
                  Submit Your Hiring Requirement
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

      {/* Section 9: Frequently Asked Questions */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B6F38]">
              <span className="h-px w-5 bg-[#D5B982]" aria-hidden="true" />
              Common Questions
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-[#132C42] lg:text-[40px] lg:leading-[48px]">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="mt-10"
          >
            {SOLUTIONS_FAQS.map((faq, idx) => (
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
    </div>
  );
}
