import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/env';
import { handleUnpublishInvitation } from '@/lib/payments/checkoutHandlers';
import { createSupabaseCheckoutStore } from '@/lib/payments/supabaseStore';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'Supabase is not configured.' },
      { status: 503 }
    );
  }

  try {
    const [{ id }, supabase] = await Promise.all([
      context.params,
      createServerSupabaseClient(),
    ]);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const store = createSupabaseCheckoutStore(supabase);
    const result = await handleUnpublishInvitation(user?.id ?? null, id, store);
    return NextResponse.json(result.body, { status: result.status });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to unpublish invitation.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
