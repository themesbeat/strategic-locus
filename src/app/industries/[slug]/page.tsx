import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INDUSTRIES_DATA, getIndustryBySlug } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";
import { IndustryDetailTemplate } from "@/components/industries/IndustryDetailTemplate";

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INDUSTRIES_DATA.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return {};
  }

  return buildPageMetadata({
    title: industry.seoTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
  });
}

async function IndustryDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return <IndustryDetailTemplate industry={industry} />;
}

export default function IndustryDetailPage({ params }: IndustryPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#132C42]" />}>
      <IndustryDetailContent params={params} />
    </Suspense>
  );
}
