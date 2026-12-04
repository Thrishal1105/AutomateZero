import type { MetadataRoute } from 'next';
import { getConfiguredSiteUrl } from '@/data/siteContent';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getConfiguredSiteUrl() ?? 'http://localhost:3000';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
