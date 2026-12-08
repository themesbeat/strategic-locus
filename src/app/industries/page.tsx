import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES_DATA } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = buildPageMetadata({
  title: "Industries Served Across India",
  description:
    "Explore the industries Strategic Locus serves across India, including Manufacturing, Hospitality, BFSI, Logistics, Sales & FMCG, Healthcare, Construction, and Agriculture.",
  path: "/industries",
});

export default function IndustriesHubPage() {
  return (
    <div>
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs light items={[{ label: "Industries" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Industries Served
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Domain-Aligned Recruitment Across Core Indian Sectors
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              Different sectors demand distinct screening benchmarks, regional
              talent networks, and operational understanding. Explore our
              industry practices below.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_DATA.map((industry) => (
              <Card
                key={industry.id}
                className="flex flex-col justify-between transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <CardTitle>{industry.name}</CardTitle>
                  <CardDescription className="pt-2 leading-relaxed">
                    {industry.shortDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    Explore {industry.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-14 rounded-xl border border-border bg-surface p-8 sm:flex sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 className="text-xl font-bold text-foreground">
                Hiring for a specialised or cross-sector role?
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                Share your job specifications and our consultants will calibrate
                directly to your sector.
              </p>
            </div>
            <Button variant="accent" asChild className="mt-4 sm:mt-0">
              <Link href="/hire-talent">Hire Talent</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
