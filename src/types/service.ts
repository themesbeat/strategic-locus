export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  heroHeading: string;
  heroHeadingHighlight?: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  overviewHeading?: string;
  overview: string[];
  challengesAddressed: {
    title: string;
    description: string;
  }[];
  capabilities: {
    title: string;
    description: string;
  }[];
  deliveryProcess: ProcessStep[];
  rolesSupported: string[];
  relevantIndustrySlugs: string[];
  whyStrategicLocus: string[];
  relatedServiceSlugs: string[];
  faqs: FAQItem[];
  seoTitle: string;
  metaDescription: string;
  featured?: boolean;
  isDraftNotice?: string;
}
