import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/portfolio';
import { SERVICES_CATALOG } from '@/lib/services-catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://innovationark.co';
  return [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/services`, changeFrequency: 'monthly', priority: 0.9 },
    ...SERVICES_CATALOG.map((service) => ({
      url: `${base}/services/${service.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { url: `${base}/work`, changeFrequency: 'monthly', priority: 0.85 },
    ...PROJECTS.map((project) => ({
      url: `${base}/work/${project.id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
