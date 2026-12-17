import { Suspense } from 'react';
import { isSupabaseConfigured } from '@/lib/env';
import { LoginView } from './LoginView';

export default function LoginPage() {
  const configured = isSupabaseConfigured();

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <div className="w-full max-w-md rounded-2xl border border-[#eadfd1] bg-white p-8 text-center text-sm text-[#6b5a62]">
            Loading sign-in options...
          </div>
        }
      >
        <LoginView isConfigured={configured} />
      </Suspense>
    </main>
  );
}
