import type { InsightArticle } from "@/types/content";

export interface InsightArticleWithImage extends InsightArticle {
  image: string;
  imageAlt: string;
}

export const INSIGHTS_DATA: InsightArticleWithImage[] = [
  {
    id: "changing-landscape-talent-acquisition",
    slug: "changing-landscape-of-talent-acquisition-in-india",
    title: "The Changing Landscape of Talent Acquisition in India",
    excerpt:
      "How corporate hiring leaders are adapting recruitment strategies to address evolving skill demands across Indian markets.",
    category: "Talent Acquisition",
    publishedDate: "2026-11-24",
    readTime: "4 min read",
    author: "Strategic Locus Editorial",
    image: "/images/hero-corporate.jpg",
    imageAlt: "Modern Indian corporate business district skyline and leadership discussion",
    content: [
      "Corporate hiring across India has shifted from reactive vacancy filling to structured workforce planning. Expanding regional hubs, specialised technical roles, and tighter candidate expectations require disciplined role calibration before sourcing begins.",
      "Organisations that align hiring managers, compensation bands, and evaluation criteria early consistently reduce late-stage offer drop-offs and improve onboarding stability.",
    ],
    relatedServiceSlugs: ["permanent-recruitment", "executive-search"],
    seoTitle: "The Changing Landscape of Talent Acquisition in India",
    metaDescription:
      "How corporate hiring leaders are adapting recruitment strategies to address evolving skill demands across Indian markets.",
  },
  {
    id: "future-ready-industrial-workforce",
    slug: "building-a-skilled-and-future-ready-industrial-workforce",
    title: "Building a Skilled and Future-Ready Industrial Workforce",
    excerpt:
      "Practical approaches to sourcing, evaluating, and deploying technical and operational talent for manufacturing growth.",
    category: "Industrial Workforce",
    publishedDate: "2026-11-12",
    readTime: "5 min read",
    author: "Strategic Locus Editorial",
    image: "/images/industry-card-bg.jpg",
    imageAlt: "Indian technical engineers reviewing schematics in an industrial facility",
    content: [
      "Manufacturing and infrastructure expansion across India's industrial corridors depends on dependable engineering, maintenance, quality, and trade-certified talent.",
      "Combining local cluster sourcing with structured credential and shift-readiness verification helps plant leaders maintain operational continuity.",
    ],
    relatedServiceSlugs: ["industrial-manpower", "bulk-hiring", "contract-manpower"],
    seoTitle: "Building a Skilled and Future-Ready Industrial Workforce",
    metaDescription:
      "Practical approaches to sourcing, evaluating, and deploying technical and operational talent for manufacturing growth.",
  },
  {
    id: "why-strategic-hiring-matters",
    slug: "why-strategic-hiring-matters-for-business-growth",
    title: "Why Strategic Hiring Matters for Business Growth",
    excerpt:
      "Aligning executive search and workforce planning with long-term operational resilience and commercial objectives.",
    category: "Leadership & Strategy",
    publishedDate: "2026-10-28",
    readTime: "4 min read",
    author: "Strategic Locus Editorial",
    image: "/images/about-consultation.jpg",
    imageAlt: "Senior Indian leadership team in a boardroom strategy session",
    content: [
      "Senior leadership and key functional hires shape execution quality across an entire organisation. Treating recruitment as a strategic capability rather than an administrative step protects long-term growth.",
      "With structured market mapping, discreet outreach, and competency-based assessment, organisations can appoint leaders aligned with both immediate deliverables and long-term culture.",
    ],
    relatedServiceSlugs: ["executive-search", "permanent-recruitment"],
    seoTitle: "Why Strategic Hiring Matters for Business Growth",
    metaDescription:
      "Aligning executive search and workforce planning with long-term operational resilience and commercial objectives.",
  },
];

export function getInsightBySlug(
  slug: string
): InsightArticleWithImage | undefined {
  return INSIGHTS_DATA.find((article) => article.slug === slug);
}
