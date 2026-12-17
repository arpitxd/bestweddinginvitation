import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/env';
import { handleUnpublishInvitation } from '@/lib/payments/checkoutHandlers';
import { createSupabaseCheckoutStore } from '@/lib/payments/supabaseStore';
import { getRequestAuthContext } from '@/lib/supabase/authRequest';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'Supabase is not configured.' },
      { status: 503 }
    );
  }

  try {
    const [{ id }, { supabase, userId }] = await Promise.all([
      context.params,
      getRequestAuthContext(request),
    ]);

    const store = createSupabaseCheckoutStore(supabase);
    const result = await handleUnpublishInvitation(userId, id, store);
    return NextResponse.json(result.body, { status: result.status });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to unpublish invitation.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
