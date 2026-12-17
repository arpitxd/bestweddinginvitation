import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/env';
import { handleCreateCheckoutOrder } from '@/lib/payments/checkoutHandlers';
import { createGatewayOrder } from '@/lib/payments/razorpay';
import { createSupabaseCheckoutStore } from '@/lib/payments/supabaseStore';
import { getRequestAuthContext } from '@/lib/supabase/authRequest';

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed JSON request body.' },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'Supabase is not configured.' },
      { status: 503 }
    );
  }

  try {
    const { supabase, userId } = await getRequestAuthContext(request);

    const store = createSupabaseCheckoutStore(supabase);
    const result = await handleCreateCheckoutOrder(userId, rawBody, {
      store,
      createGatewayOrder,
    });

    return NextResponse.json(result.body, { status: result.status });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to create checkout order.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
