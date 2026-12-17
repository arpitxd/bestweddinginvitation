import { NextResponse, type NextRequest } from 'next/server';
import {
  isValidEmail,
  normalizeEmail,
  sanitizeRedirectPath,
} from '@/lib/auth/validation';
import { resolveAllowedCorsOrigin } from '@/lib/cors';
import {
  getFrontendUrl,
  isInstantMagicLinkEnabled,
  isSupabaseConfigured,
} from '@/lib/env';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';

/**
 * Local/dev helper endpoint that generates a signed Supabase magic-link token
 * and returns its direct `/auth/callback` URL when email delivery is blocked.
 */
export async function POST(request: NextRequest) {
  if (!isInstantMagicLinkEnabled()) {
    return NextResponse.json(
      { ok: false, error: 'Instant magic link bypass is disabled.' },
      { status: 403 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'Supabase is not configured.' },
      { status: 503 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed JSON body.' },
      { status: 400 }
    );
  }

  const body = (rawBody ?? {}) as Record<string, unknown>;
  const rawEmail = typeof body.email === 'string' ? body.email : '';
  const email = normalizeEmail(rawEmail);

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  const safeNext = sanitizeRedirectPath(
    typeof body.nextPath === 'string' ? body.nextPath : undefined,
    '/dashboard'
  );

  try {
    const admin = createSupabaseAdminClient();
    const { data, error } = await admin.auth.admin.generateLink({
      type: 'magiclink',
      email,
    });

    if (error || !data?.properties?.hashed_token) {
      return NextResponse.json(
        {
          ok: false,
          error: error?.message ?? 'Unable to generate instant sign-in link.',
        },
        { status: 500 }
      );
    }

    const requestedFrontendOrigin =
      typeof body.frontendOrigin === 'string' ? body.frontendOrigin : null;
    const frontendOrigin =
      resolveAllowedCorsOrigin(requestedFrontendOrigin) ?? getFrontendUrl();
    const callbackUrl = `${frontendOrigin}/auth/callback?token_hash=${encodeURIComponent(
      data.properties.hashed_token
    )}&type=magiclink&next=${encodeURIComponent(safeNext)}`;

    return NextResponse.json({ ok: true, callbackUrl }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to generate magic link.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
