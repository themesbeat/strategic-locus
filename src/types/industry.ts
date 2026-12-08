import type { FAQItem } from "./service";

export interface IndustryItem {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  heroHeading: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  overview: string[];
  industryChallenges: {
    title: string;
    description: string;
  }[];
  rolesSupported: string[];
  relevantServiceSlugs: string[];
  faqs: FAQItem[];
  seoTitle: string;
  metaDescription: string;
}
