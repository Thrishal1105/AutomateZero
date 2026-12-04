import type { Metadata } from 'next';
import { NotFoundView } from '@/components/NotFoundView';

export const metadata: Metadata = {
  title: 'Page Not Found | AutomateZero',
  description: 'The requested page could not be found on AutomateZero.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return <NotFoundView />;
}
