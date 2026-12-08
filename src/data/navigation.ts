import type { NavGroup, NavLink } from "@/types/content";

export const PRIMARY_NAV: NavGroup[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "Company Overview", href: "/about-us" },
      { label: "Why Strategic Locus", href: "/about-us/why-strategic-locus" },
      { label: "Leadership", href: "/about-us/leadership" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "Permanent Recruitment",
        href: "/solutions/permanent-recruitment",
        description: "Targeted hiring for permanent corporate and functional roles.",
      },
      {
        label: "Executive Search",
        href: "/solutions/executive-search",
        description: "Leadership and senior management talent identification.",
      },
      {
        label: "Contract Manpower",
        href: "/solutions/contract-manpower",
        description: "Flexible workforce sourcing for project and seasonal demand.",
      },
      {
        label: "Bulk Hiring",
        href: "/solutions/bulk-hiring",
        description: "Structured high-volume recruitment across locations.",
      },
      {
        label: "Industrial Manpower",
        href: "/solutions/industrial-manpower",
        description: "Technical, plant, and shop-floor workforce recruitment.",
      },
      {
        label: "Recruitment Process Outsourcing",
        href: "/solutions/recruitment-process-outsourcing",
        description: "Dedicated hiring delivery partnership (configurable).",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "Manufacturing & Industrial",
        href: "/industries/manufacturing-industrial",
      },
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "BFSI & Financial Services", href: "/industries/bfsi" },
      {
        label: "Logistics & Supply Chain",
        href: "/industries/logistics-supply-chain",
      },
      { label: "Sales & FMCG", href: "/industries/sales-fmcg" },
      { label: "Healthcare", href: "/industries/healthcare" },
      {
        label: "Construction & Infrastructure",
        href: "/industries/construction-infrastructure",
      },
      { label: "Agriculture", href: "/industries/agriculture" },
      { label: "Other Industries", href: "/industries/other-industries" },
    ],
  },
  {
    label: "Our Approach",
    href: "/our-approach",
  },
  {
    label: "Careers",
    href: "/careers",
  },
  {
    label: "Insights",
    href: "/insights",
  },
  {
    label: "Contact Us",
    href: "/contact-us",
  },
];

export const FOOTER_SOLUTIONS_LINKS: NavLink[] = [
  { label: "Permanent Recruitment", href: "/solutions/permanent-recruitment" },
  { label: "Executive Search", href: "/solutions/executive-search" },
  { label: "Contract Manpower", href: "/solutions/contract-manpower" },
  { label: "Bulk Hiring", href: "/solutions/bulk-hiring" },
  { label: "Industrial Manpower", href: "/solutions/industrial-manpower" },
  {
    label: "RPO (Draft / Configurable)",
    href: "/solutions/recruitment-process-outsourcing",
  },
];

export const FOOTER_COMPANY_LINKS: NavLink[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Why Strategic Locus", href: "/about-us/why-strategic-locus" },
  { label: "Our Approach", href: "/our-approach" },
  { label: "Industries Served", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact-us" },
];

export const FOOTER_PORTAL_LINKS: NavLink[] = [
  { label: "Hire Talent (Employers)", href: "/hire-talent" },
  { label: "Request Workforce", href: "/request-workforce" },
  { label: "Explore Careers", href: "/careers" },
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Submit Resume", href: "/submit-resume" },
];

export const FOOTER_POLICY_LINKS: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Candidate Privacy Policy", href: "/candidate-privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];
