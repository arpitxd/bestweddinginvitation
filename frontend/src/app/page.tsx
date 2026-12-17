import { Suspense } from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { BRAND } from '@/lib/brand';
import { isSupabaseConfigured } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';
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

async function HomePageContent() {
  await connection();

  let initialIsAuthenticated = false;
  let initialUserDisplayName: string | null = null;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        initialIsAuthenticated = true;
        const fullName =
          typeof user.user_metadata?.full_name === 'string'
            ? user.user_metadata.full_name.trim()
            : typeof user.user_metadata?.name === 'string'
              ? user.user_metadata.name.trim()
              : '';
        initialUserDisplayName = fullName || user.email || null;
      }
    } catch {
      // Allow public landing page rendering even if auth lookup fails
    }
  }

  return (
    <LandingView
      initialIsAuthenticated={initialIsAuthenticated}
      initialUserDisplayName={initialUserDisplayName}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<LandingView />}>
      <HomePageContent />
    </Suspense>
  );
}
