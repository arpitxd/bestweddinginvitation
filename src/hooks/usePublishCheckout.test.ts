import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { usePublishCheckout } from './usePublishCheckout';

describe('usePublishCheckout hook', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('supports mock checkout creation -> confirmation -> live invite state', async () => {
    const { invitation } = getDemoInvitationBundle('royal-heritage');
    const draftInvite = { ...invitation, status: 'draft' as const };
    const publishedInvite = {
      ...invitation,
      status: 'published' as const,
      plan_tier: 'signature' as const,
    };

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            orderId: 'ord-1',
            razorpayOrderId: 'order_mock_1',
            amountInr: 1999,
            mockMode: true,
          }),
          { status: 201 }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            invitation: publishedInvite,
            creditsBalance: 0,
          }),
          { status: 200 }
        )
      );

    const onPublished = vi.fn();

    const { result } = renderHook(() =>
      usePublishCheckout({
        workspaceId: draftInvite.workspace_id,
        invitation: draftInvite,
        initialCreditsBalance: 0,
        onPublished,
      })
    );

    await act(async () => {
      await result.current.startOrderCheckout('single_signature');
    });

    expect(result.current.pendingMockOrder?.razorpayOrderId).toBe(
      'order_mock_1'
    );

    await act(async () => {
      await result.current.confirmMockPayment();
    });

    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(result.current.publishedInvitation?.status).toBe('published');
    expect(onPublished).toHaveBeenCalledWith(publishedInvite, 0);
  });
});
