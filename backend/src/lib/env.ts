export interface SupabaseEnv {
  url: string;
  anonKey: string;
}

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

export function getFrontendUrl(): string {
  const configured =
    process.env.FRONTEND_URL?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  return 'http://localhost:3000';
}

export function getCorsAllowedOrigins(): string[] {
  const raw = process.env.CORS_ALLOWED_ORIGINS ?? '';
  const configured = raw
    .split(',')
    .map((entry) => entry.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const frontendUrl = process.env.FRONTEND_URL?.trim().replace(/\/+$/, '');
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');

  const defaults =
    process.env.NODE_ENV === 'production'
      ? []
      : ['http://localhost:3000', 'http://127.0.0.1:3000'];

  return Array.from(
    new Set(
      [...configured, frontendUrl, siteUrl, ...defaults].filter(
        (value): value is string => Boolean(value)
      )
    )
  );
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
