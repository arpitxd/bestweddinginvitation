export interface SupabaseEnv {
  url: string;
  anonKey: string;
}

/**
 * Reads public Supabase environment variables.
 * Throws a descriptive error only when invoked at runtime without configuration,
 * allowing Next.js static analysis and builds to succeed cleanly.
 */
export function getSupabaseEnv(): SupabaseEnv {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
    );
  }

  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function getSiteUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }

  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  return 'http://localhost:3000';
}

/**
 * Returns the external backend API origin when configured via NEXT_PUBLIC_API_URL,
 * or an empty string to fall back to same-origin `/api/*` requests.
 */
export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!configured) {
    return '';
  }

  return configured.replace(/\/+$/, '');
}

/**
 * Resolves a relative `/api/...` path against NEXT_PUBLIC_API_URL when deployed
 * separately from the backend API.
 */
export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const baseUrl = getApiBaseUrl();
  return baseUrl ? `${baseUrl}${normalizedPath}` : normalizedPath;
}

export function isMockPaymentsEnabled(): boolean {
  return process.env.NEXT_PUBLIC_MOCK_PAYMENTS === 'true';
}

export function isInstantMagicLinkEnabled(): boolean {
  return process.env.NEXT_PUBLIC_DEV_INSTANT_MAGIC_LINK === 'true';
}

export function getRazorpayEnv(): { keyId: string; keySecret: string } {
  const keyId = process.env.RAZORPAY_KEY_ID ?? '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET ?? '';
  return { keyId, keySecret };
}
