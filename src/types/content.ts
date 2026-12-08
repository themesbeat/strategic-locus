export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface JobOpening {
  id: string;
  slug: string;
  reference: string;
  title: string;
  department: string;
  industry: string;
  employmentType: "Permanent" | "Contract" | "Full-Time";
  experienceRange: string;
  location: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  skills: string[];
  publishedDate: string;
  featured?: boolean;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  content: string[];
  relatedServiceSlugs: string[];
  seoTitle: string;
  metaDescription: string;
}
