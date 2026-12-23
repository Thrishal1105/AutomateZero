import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { AppShell } from '@/components/AppShell';
import {
  BRAND,
  ROUTE_SEO,
  getConfiguredSiteUrl,
} from '@/data/siteContent';
import './globals.css';

const bricolage = localFont({
  src: './fonts/bricolage-grotesque-latin.woff2',
  weight: '500 700',
  variable: '--font-display-next',
  display: 'swap',
});

const plusJakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '400 700',
  variable: '--font-sans-next',
  display: 'swap',
});

const ibmPlexMono = localFont({
  src: [
    {
      path: './fonts/ibm-plex-mono-400-latin.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/ibm-plex-mono-500-latin.woff2',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--font-mono-next',
  display: 'swap',
});

const configuredSiteUrl = getConfiguredSiteUrl();
const fallbackOrigin = configuredSiteUrl ?? 'http://localhost:3000';

export const viewport: Viewport = {
  themeColor: '#090909',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(fallbackOrigin),
  title: ROUTE_SEO['/'].title,
  description: ROUTE_SEO['/'].description,
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: BRAND.assets.symbolLogo, type: 'image/png', sizes: '500x500' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: BRAND.assets.symbolLogo }],
  },
  openGraph: {
    type: 'website',
    siteName: BRAND.name,
    title: ROUTE_SEO['/'].title,
    description:
      'Building Digital Experiences. Enabling Business Growth. Websites, business management solutions, digital marketing, and AI automation.',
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
    description:
      'Building Digital Experiences. Enabling Business Growth. Websites, business management solutions, digital marketing, and AI automation.',
    images: [
      {
        url: BRAND.assets.ogImage,
        alt: 'AutomateZero — Your Digital Growth Partner',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.name,
    ...(configuredSiteUrl ? { url: configuredSiteUrl } : {}),
    slogan: BRAND.tagline,
    description:
      'AutomateZero helps businesses build a strong digital presence, connect with more customers, and simplify everyday operations through websites, digital marketing, business management tools, and automation.',
    email: `mailto:${BRAND.email}`,
    telephone: '+91-93475-21582',
    address: {
      '@type': 'PostalAddress',
      addressLocality: BRAND.location,
      addressCountry: 'IN',
    },
    logo: configuredSiteUrl
      ? `${configuredSiteUrl}${BRAND.assets.symbolLogo}`
      : BRAND.assets.symbolLogo,
    sameAs: [
      BRAND.socials.youtube,
      BRAND.socials.instagram,
      BRAND.socials.linkedin,
    ],
  };

  const splashBootstrapScript = `(function(){try{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(window.sessionStorage.getItem('az_opening_seen')==='1')return;var d=document.documentElement;d.setAttribute('data-az-splash','pending');window.__azSplashFailsafe=window.setTimeout(function(){d.removeAttribute('data-az-splash');},3000);}catch(e){}})();`;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: splashBootstrapScript,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#f4f4ec] text-[#090909] antialiased selection:bg-[#FF957A] selection:text-[#090909]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
