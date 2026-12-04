import type { MetadataRoute } from 'next';
import { PORTFOLIO_PROJECTS, getConfiguredSiteUrl } from '@/data/siteContent';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getConfiguredSiteUrl() ?? 'http://localhost:3000';
  const lastModified = new Date();

  const projectRoutes: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map(
    (project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  );

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/work`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...projectRoutes,
  ];
}
