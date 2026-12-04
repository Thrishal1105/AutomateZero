import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WorkDetailView } from '@/components/WorkDetailView';
import { BRAND, PORTFOLIO_PROJECTS } from '@/data/siteContent';

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found | AutomateZero',
      description:
        'The requested portfolio project could not be found on AutomateZero.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${project.name} | AutomateZero Portfolio`;
  const description = project.shortDescription;
  const url = `/work/${project.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: 'website',
      siteName: BRAND.name,
      url,
      title,
      description,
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
      title,
      description,
      images: [
        {
          url: BRAND.assets.ogImage,
          alt: 'AutomateZero — Your Digital Growth Partner',
        },
      ],
    },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <WorkDetailView project={project} />;
}
