import type { Metadata } from 'next';
import { BRAND } from '@/lib/brand';
import { LandingView } from './LandingView';

export const metadata: Metadata = {
  title: `${BRAND.name} | Interactive Wedding Websites & RSVP SaaS`,
  description:
    'Create and launch luxury, mobile-first wedding invitations in 5 minutes with working ?to= guest personalization, music, WebP galleries, and live RSVP tracking.',
  openGraph: {
    title: BRAND.shortDescription,
    description: BRAND.tagline,
    type: 'website',
  },
};

export default function HomePage() {
  return <LandingView />;
}
