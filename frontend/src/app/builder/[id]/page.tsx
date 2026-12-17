import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { connection } from 'next/server';
import { loadBuilderBundle } from '@/lib/builder/builderService';
import { isSupabaseConfigured } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { BRAND } from '@/lib/brand';
import { BuilderView } from './BuilderView';

export const metadata: Metadata = {
  title: `Invitation Builder | ${BRAND.name}`,
  robots: { index: false, follow: false },
};

async function BuilderContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();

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
    redirect(`/login?next=${encodeURIComponent(`/builder/${id}`)}`);
  }

  const bundle = await loadBuilderBundle(supabase, id);
  if (!bundle) {
    notFound();
  }

  return (
    <BuilderView
      initialInvitation={bundle.invitation}
      workspace={bundle.workspace}
      initialEvents={bundle.events}
      userEmail={user.email ?? null}
    />
  );
}

export default function BuilderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-[#6b5a62]">
          Loading invitation builder...
        </div>
      }
    >
      <BuilderContent params={params} />
    </Suspense>
  );
}
