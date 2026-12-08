import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INSIGHTS_DATA } from "@/data/insights";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = buildPageMetadata({
  title: "Insights & Recruitment Perspectives",
  description:
    "Articles and practical perspectives on recruitment, role calibration, and workforce planning in India from Strategic Locus.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs light items={[{ label: "Insights" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Insights
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Recruitment & Workforce Perspectives
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              Practical insights on talent acquisition, structured hiring
              processes, and multi-location workforce planning across India.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {INSIGHTS_DATA.map((article) => (
              <Card key={article.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                    <Badge variant="secondary">{article.category}</Badge>
                    <span>{article.readTime}</span>
                  </div>
                  <CardTitle className="pt-2 text-xl">{article.title}</CardTitle>
                  <CardDescription className="pt-1 leading-relaxed">
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    Read article
                    <ArrowRight className="h-4 w-4" />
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
