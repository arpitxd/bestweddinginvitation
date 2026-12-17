import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { NextRequest } from 'next/server';
import { getSupabaseEnv } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export interface RequestAuthContext {
  supabase: SupabaseClient;
  userId: string | null;
}

export function extractBearerToken(request: NextRequest): string | null {
  const header = request.headers.get('authorization');
  if (!header) {
    return null;
  }

  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match?.[1]?.trim() || null;
}

/**
 * Resolves the authenticated Supabase client & user ID from either a Bearer JWT
 * (used by cross-origin Vercel frontends) or SSR cookies (same-origin fallback).
 */
export async function getRequestAuthContext(
  request: NextRequest
): Promise<RequestAuthContext> {
  const bearerToken = extractBearerToken(request);

  if (bearerToken) {
    const { url, anonKey } = getSupabaseEnv();
    const supabase = createClient(url, anonKey, {
      global: {
        headers: {
          Authorization: `Bearer ${bearerToken}`,
        },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser(bearerToken);

    return {
      supabase,
      userId: user?.id ?? null,
    };
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return {
    supabase,
    userId: user?.id ?? null,
  };
}
