import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/env';
import { loadRsvpCommandCenterBundle } from '@/lib/rsvps/rsvpService';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { BRAND } from '@/lib/brand';
import { RsvpsView } from './RsvpsView';

export const metadata: Metadata = {
  title: `RSVP Command Center | ${BRAND.name}`,
  robots: { index: false, follow: false },
};

async function RsvpsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isSupabaseConfigured()) {
    redirect('/login');
  }

  const [{ id }, supabase] = await Promise.all([
    params,
    createServerSupabaseClient(),
  ]);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(`/dashboard/${id}/rsvps`)}`);
  }

  const bundle = await loadRsvpCommandCenterBundle(supabase, id);
  if (!bundle) {
    notFound();
  }

  return (
    <RsvpsView
      invitation={bundle.invitation}
      events={bundle.events}
      initialRsvps={bundle.rsvps}
      initialGuestLinks={bundle.guestLinks}
    />
  );
}

export default function RsvpsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl rounded-2xl border border-[#eadfd1] bg-white p-8 text-center text-sm text-[#6b5a62]">
            Loading RSVP summary...
          </div>
        }
      >
        <RsvpsContent params={params} />
      </Suspense>
    </main>
  );
}
