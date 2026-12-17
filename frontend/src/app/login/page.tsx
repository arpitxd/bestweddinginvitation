import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { sanitizeRedirectPath } from '@/lib/auth/validation';
import { isSupabaseConfigured } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { LoginView } from './LoginView';

function readSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await connection();
  const configured = isSupabaseConfigured();
  const rawParams = await searchParams;
  const errorParam = readSingleParam(rawParams.error);
  const nextPath = sanitizeRedirectPath(
    readSingleParam(rawParams.next) ?? null,
    '/dashboard'
  );

  let isAlreadyAuthenticated = false;

  if (configured && !errorParam) {
    try {
      const supabase = await createServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      isAlreadyAuthenticated = Boolean(user);
    } catch {
      isAlreadyAuthenticated = false;
    }
  }

  if (isAlreadyAuthenticated) {
    redirect(nextPath);
  }

  return <LoginView isConfigured={configured} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <div className="w-full max-w-md rounded-2xl border border-[#eadfd1] bg-white p-8 text-center text-sm text-[#6b5a62]">
            Loading sign-in options...
          </div>
        }
      >
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
