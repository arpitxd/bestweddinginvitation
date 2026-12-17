import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthActions } from './useAuthActions';

const mockSignInWithOAuth = vi.fn();
const mockSignInWithOtp = vi.fn();
const mockInstantEnabled = vi.fn(() => false);

vi.mock('@/lib/env', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/lib/env')>();
  return {
    ...original,
    isInstantMagicLinkEnabled: () => mockInstantEnabled(),
  };
});

vi.mock('@/lib/supabase/client', () => ({
  createBrowserSupabaseClient: () => ({
    auth: {
      signInWithOAuth: mockSignInWithOAuth,
      signInWithOtp: mockSignInWithOtp,
    },
  }),
}));

describe('useAuthActions hook', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    mockInstantEnabled.mockReturnValue(false);
    mockSignInWithOAuth.mockReset();
    mockSignInWithOtp.mockReset();
  });

  it('validates email before sending magic link', async () => {
    const { result } = renderHook(() => useAuthActions());

    await act(async () => {
      result.current.setEmail('invalid-email');
    });

    await act(async () => {
      await result.current.handleMagicLinkSubmit();
    });

    expect(result.current.emailError).toBe('Please enter a valid email address.');
    expect(mockSignInWithOtp).not.toHaveBeenCalled();
  });

  it('sends magic link for valid normalized email and reports success', async () => {
    mockSignInWithOtp.mockResolvedValue({ error: null });
    const { result } = renderHook(() => useAuthActions({ nextPath: '/dashboard' }));

    await act(async () => {
      result.current.setEmail('  Priya@Example.COM ');
    });

    await act(async () => {
      await result.current.handleMagicLinkSubmit();
    });

    expect(mockSignInWithOtp).toHaveBeenCalledTimes(1);
    expect(result.current.status).toBe('magic_link_sent');
    expect(result.current.successMessage).toContain('priya@example.com');
  });

  it('bypasses email and navigates directly to callback URL when instant magic link is enabled', async () => {
    mockInstantEnabled.mockReturnValue(true);
    const navigateTo = vi.fn();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          callbackUrl:
            'http://localhost:3000/auth/callback?token_hash=tok_123&type=magiclink&next=%2Fdashboard',
        }),
        { status: 200 }
      )
    );

    const { result } = renderHook(() =>
      useAuthActions({ nextPath: '/dashboard', navigateTo })
    );

    await act(async () => {
      result.current.setEmail('priya@example.com');
    });

    await act(async () => {
      await result.current.handleMagicLinkSubmit();
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/auth/instant-magic-link',
      expect.objectContaining({ method: 'POST' })
    );
    expect(mockSignInWithOtp).not.toHaveBeenCalled();
    expect(navigateTo).toHaveBeenCalledWith(
      'http://localhost:3000/auth/callback?token_hash=tok_123&type=magiclink&next=%2Fdashboard'
    );
  });

  it('handles Google OAuth errors gracefully', async () => {
    mockSignInWithOAuth.mockResolvedValue({
      error: { message: 'OAuth provider disabled' },
    });

    const { result } = renderHook(() => useAuthActions());

    await act(async () => {
      await result.current.handleGoogleSignIn();
    });

    expect(result.current.status).toBe('error');
    expect(result.current.errorMessage).toBe('OAuth provider disabled');
  });
});
