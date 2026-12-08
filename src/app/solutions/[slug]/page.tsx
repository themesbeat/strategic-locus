import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA, getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {};
  }

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: `/solutions/${service.slug}`,
  });
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailTemplate service={service} />;
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#132C42]" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
