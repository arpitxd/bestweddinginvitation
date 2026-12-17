import { getApiUrl, isSupabaseConfigured } from '@/lib/env';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';

export interface ApiFetchOptions {
  /** Attach the current Supabase session access token as a Bearer header. */
  includeAuth?: boolean;
}

async function resolveSupabaseAccessToken(): Promise<string | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  try {
    const supabase = createBrowserSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session?.access_token ?? null;
  } catch {
    return null;
  }
}

/**
 * Calls the configured backend API (NEXT_PUBLIC_API_URL or same-origin `/api/...`)
 * and attaches the Supabase JWT when `includeAuth` is enabled.
 */
export async function apiFetch(
  path: string,
  init: RequestInit = {},
  options: ApiFetchOptions = {}
): Promise<Response> {
  const url = getApiUrl(path);
  const headers = new Headers(init.headers);

  if (options.includeAuth && !headers.has('Authorization')) {
    const token = await resolveSupabaseAccessToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  return fetch(url, {
    ...init,
    headers,
  });
}
