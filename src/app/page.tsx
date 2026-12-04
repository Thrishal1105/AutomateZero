import type { Metadata } from 'next';
import { HomeView } from '@/components/HomeView';
import { BRAND, ROUTE_SEO } from '@/data/siteContent';

export const metadata: Metadata = {
  title: {
    absolute: ROUTE_SEO['/'].title,
  },
  description: ROUTE_SEO['/'].description,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    siteName: BRAND.name,
    url: '/',
    title: ROUTE_SEO['/'].title,
    description: ROUTE_SEO['/'].description,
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
    title: ROUTE_SEO['/'].title,
    description: ROUTE_SEO['/'].description,
    images: [
      {
        url: BRAND.assets.ogImage,
        alt: 'AutomateZero — Your Digital Growth Partner',
      },
    ],
  },
};

export default function HomePage() {
  return <HomeView />;
}
