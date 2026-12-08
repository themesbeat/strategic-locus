import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { INSIGHTS_DATA, getInsightBySlug } from "@/data/insights";
import { getServicesBySlugs } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Badge } from "@/components/ui/badge";

interface InsightPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHTS_DATA.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/insights/${article.slug}`,
  });
}

async function InsightDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const relatedServices = getServicesBySlugs(article.relatedServiceSlugs);

  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { label: "Insights", href: "/insights" },
              { label: article.title },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/75">
            <Badge variant="secondary">{article.category}</Badge>
            <span>{article.publishedDate}</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-sm text-white/75">By {article.author}</p>
        </div>
      </section>

      <article className="py-14 lg:py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-base leading-relaxed text-[var(--color-text-secondary)] sm:px-6">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {relatedServices.length > 0 && (
          <div className="mx-auto mt-14 max-w-3xl border-t border-border px-4 pt-8 sm:px-6">
            <h2 className="text-lg font-bold text-foreground">
              Related Recruitment Solutions
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/solutions/${service.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground hover:border-accent hover:text-accent"
                >
                  {service.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

export default function InsightDetailPage({ params }: InsightPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#132C42]" />}>
      <InsightDetailContent params={params} />
    </Suspense>
  );
}
