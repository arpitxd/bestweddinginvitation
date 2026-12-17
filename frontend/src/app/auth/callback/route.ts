import { NextResponse, type NextRequest } from 'next/server';
import type { EmailOtpType } from '@supabase/supabase-js';
import { sanitizeRedirectPath } from '@/lib/auth/validation';
import { isSupabaseConfigured } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { ensurePersonalWorkspace } from '@/lib/workspace/ensurePersonalWorkspace';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const tokenHash = searchParams.get('token_hash');
  const otpType = (searchParams.get('type') ?? 'magiclink') as EmailOtpType;
  const nextPath = sanitizeRedirectPath(searchParams.get('next'), '/dashboard');

  if (!isSupabaseConfigured()) {
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent('Supabase environment variables are not configured.')}`
    );
  }

  if (!code && !tokenHash) {
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent('Missing authentication code.')}`
    );
  }

  try {
    const supabase = await createServerSupabaseClient();

    if (code) {
      const { error: exchangeError } =
        await supabase.auth.exchangeCodeForSession(code);

      if (exchangeError) {
        return NextResponse.redirect(
          `${origin}/login?error=${encodeURIComponent(exchangeError.message)}`
        );
      }
    } else if (tokenHash) {
      const { error: verifyError } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: otpType,
      });

      if (verifyError) {
        return NextResponse.redirect(
          `${origin}/login?error=${encodeURIComponent(verifyError.message)}`
        );
      }
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.redirect(
        `${origin}/login?error=${encodeURIComponent(userError?.message ?? 'Could not load user session.')}`
      );
    }

    await ensurePersonalWorkspace(supabase, user);

    const forwardedHost = request.headers.get('x-forwarded-host');
    const isLocalEnv = process.env.NODE_ENV === 'development';
    if (!isLocalEnv && forwardedHost) {
      return NextResponse.redirect(`https://${forwardedHost}${nextPath}`);
    }

    return NextResponse.redirect(`${origin}${nextPath}`);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Authentication callback failed.';
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent(message)}`
    );
  }
}
