import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ServiceDetailView } from '@/components/services/ServiceDetailView';
import { SERVICES_CATALOG, getServiceBySlug } from '@/lib/services-catalog';

export function generateStaticParams() {
  return SERVICES_CATALOG.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found | Innovation Ark' };
  }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#070709] text-slate-900 dark:text-slate-100">
      <Header />
      <main className="flex-1 pt-20">
        <ServiceDetailView service={service} />
      </main>
      <Footer />
    </div>
  );
}
