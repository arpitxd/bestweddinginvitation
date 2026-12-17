import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { apiFetch } from './apiClient';

const mockGetSession = vi.fn();

vi.mock('@/lib/supabase/client', () => ({
  createBrowserSupabaseClient: () => ({
    auth: {
      getSession: mockGetSession,
    },
  }),
}));

describe('apiClient', () => {
  const originalApiUrl = process.env.NEXT_PUBLIC_API_URL;
  const originalSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const originalSupabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  beforeEach(() => {
    vi.restoreAllMocks();
    mockGetSession.mockReset();
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_API_URL = originalApiUrl;
    process.env.NEXT_PUBLIC_SUPABASE_URL = originalSupabaseUrl;
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalSupabaseAnon;
  });

  it('resolves relative /api paths when NEXT_PUBLIC_API_URL is unset', async () => {
    delete process.env.NEXT_PUBLIC_API_URL;
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('{}', { status: 200 }));

    await apiFetch('/api/rsvp', { method: 'POST' });

    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/rsvp',
      expect.objectContaining({ method: 'POST' })
    );
  });

  it('targets NEXT_PUBLIC_API_URL and attaches Bearer token when includeAuth is true', async () => {
    process.env.NEXT_PUBLIC_API_URL = 'https://api.example.vercel.app/';
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://demo.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon-key';
    mockGetSession.mockResolvedValue({
      data: { session: { access_token: 'jwt-token-123' } },
    });

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('{}', { status: 200 }));

    await apiFetch(
      '/api/checkout/create-order',
      { method: 'POST', headers: { 'Content-Type': 'application/json' } },
      { includeAuth: true }
    );

    const [calledUrl, calledInit] = fetchSpy.mock.calls[0]!;
    expect(calledUrl).toBe(
      'https://api.example.vercel.app/api/checkout/create-order'
    );
    const headers = calledInit?.headers as Headers;
    expect(headers.get('Authorization')).toBe('Bearer jwt-token-123');
    expect(headers.get('Content-Type')).toBe('application/json');
  });
});
