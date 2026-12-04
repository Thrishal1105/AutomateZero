import type { Metadata } from 'next';
import { WorkArchiveView } from '@/components/WorkArchiveView';
import { BRAND, ROUTE_SEO } from '@/data/siteContent';

export const metadata: Metadata = {
  title: ROUTE_SEO['/work'].title,
  description: ROUTE_SEO['/work'].description,
  alternates: {
    canonical: '/work',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    siteName: BRAND.name,
    url: '/work',
    title: ROUTE_SEO['/work'].title,
    description: ROUTE_SEO['/work'].description,
    images: [
      {
        url: BRAND.assets.ogImage,
        width: 1200,
        height: 1200,
        alt: 'AutomateZero — Your Digital Growth Partner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: ROUTE_SEO['/work'].title,
    description: ROUTE_SEO['/work'].description,
    images: [
      {
        url: BRAND.assets.ogImage,
        alt: 'AutomateZero — Your Digital Growth Partner',
      },
    ],
  },
};

export default function WorkArchivePage() {
  return <WorkArchiveView />;
}
