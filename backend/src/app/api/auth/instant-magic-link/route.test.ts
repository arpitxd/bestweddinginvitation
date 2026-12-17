import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from './route';

const mockInstantEnabled = vi.fn(() => true);
const mockIsConfigured = vi.fn(() => true);
const mockGenerateLink = vi.fn();

vi.mock('@/lib/env', () => ({
  getFrontendUrl: () => 'http://localhost:3000',
  getCorsAllowedOrigins: () => ['http://localhost:3000'],
  isInstantMagicLinkEnabled: () => mockInstantEnabled(),
  isSupabaseConfigured: () => mockIsConfigured(),
}));

vi.mock('@/lib/supabase/admin', () => ({
  createSupabaseAdminClient: () => ({
    auth: {
      admin: {
        generateLink: mockGenerateLink,
      },
    },
  }),
}));

describe('POST /api/auth/instant-magic-link', () => {
  beforeEach(() => {
    mockInstantEnabled.mockReturnValue(true);
    mockIsConfigured.mockReturnValue(true);
    mockGenerateLink.mockReset();
  });

  it('returns 403 when instant magic link bypass is disabled', async () => {
    mockInstantEnabled.mockReturnValue(false);

    const req = new NextRequest(
      'http://localhost:3000/api/auth/instant-magic-link',
      {
        method: 'POST',
        body: JSON.stringify({ email: 'priya@example.com' }),
      }
    );

    const res = await POST(req);
    expect(res.status).toBe(403);
  });

  it('returns direct /auth/callback token_hash URL when enabled', async () => {
    mockGenerateLink.mockResolvedValue({
      data: {
        properties: {
          hashed_token: 'hash_abc_123',
        },
      },
      error: null,
    });

    const req = new NextRequest(
      'http://localhost:3000/api/auth/instant-magic-link',
      {
        method: 'POST',
        body: JSON.stringify({
          email: '  Priya@Example.COM ',
          nextPath: '/builder/123',
        }),
      }
    );

    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = (await res.json()) as { ok: boolean; callbackUrl: string };
    expect(body.ok).toBe(true);
    expect(body.callbackUrl).toBe(
      'http://localhost:3000/auth/callback?token_hash=hash_abc_123&type=magiclink&next=%2Fbuilder%2F123'
    );
  });
});
