import type { MetadataRoute } from "next";
import { SERVICES_DATA } from "@/data/services";
import { INDUSTRIES_DATA } from "@/data/industries";
import { INSIGHTS_DATA } from "@/data/insights";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about-us",
    "/about-us/why-strategic-locus",
    "/our-approach",
    "/contact-us",
    "/solutions",
    "/industries",
    "/hire-talent",
    "/request-workforce",
    "/careers",
    "/jobs",
    "/submit-resume",
    "/insights",
    "/privacy-policy",
    "/terms-and-conditions",
    "/candidate-privacy-policy",
    "/cookie-policy",
  ];

  // Exclude configurable/draft RPO route from sitemap until operationally confirmed
  const serviceRoutes = SERVICES_DATA.filter((s) => !s.isDraftNotice).map(
    (s) => `/solutions/${s.slug}`
  );

  const industryRoutes = INDUSTRIES_DATA.map((i) => `/industries/${i.slug}`);
  const insightRoutes = INSIGHTS_DATA.map((a) => `/insights/${a.slug}`);

  const allRoutes = [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...insightRoutes,
  ];

  return allRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/solutions") ? 0.9 : 0.8,
  }));
}
