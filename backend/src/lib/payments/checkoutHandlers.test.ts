import crypto from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import {
  handleCreateCheckoutOrder,
  handlePublishWithCredit,
  handleUnpublishInvitation,
  handleVerifyCheckout,
  type CheckoutStore,
} from '@/lib/payments/checkoutHandlers';
import type {
  InvitationRecord,
  OrderRecord,
  Workspace,
} from '@/types/invitation';

function makeSampleInvitation(
  templateId: string = 'royal-heritage'
): InvitationRecord {
  return {
    id: '00000000-0000-4000-8000-000000000001',
    workspace_id: '00000000-0000-4000-8000-000000000101',
    slug: 'aarav-meera-2027',
    template_id: templateId,
    plan_tier: 'free_preview',
    status: 'draft',
    is_whitelabel: false,
    content_json: {
      couple: {
        partner1Name: 'Aarav',
        partner2Name: 'Meera',
        partner1Parents: 'Shri Rajesh & Smt Sunita',
        partner2Parents: 'Shri Vikram & Smt Kavita',
        heroPhotoUrl: '',
      },
      primaryDateIso: '2027-02-14T19:00:00+05:30',
      story: {
        headline: 'Two families, one celebration',
        message: 'Join us in Udaipur.',
      },
      venueGuide: {
        mainVenueName: 'City Palace',
        address: 'Udaipur, Rajasthan',
        mapsUrl: 'https://maps.google.com',
        travelNotes: [],
      },
      galleryUrls: [],
      music: {
        enabled: true,
        trackId: 'shehnai-royal',
      },
    },
    created_at: '2026-12-01T00:00:00Z',
    updated_at: '2026-12-01T00:00:00Z',
  };
}

function makeStore(overrides: Partial<CheckoutStore> = {}): CheckoutStore {
  const draftInvite = makeSampleInvitation('royal-heritage');
  const workspace: Workspace = {
    id: draftInvite.workspace_id,
    owner_id: 'user-1',
    type: 'agency',
    name: 'Royal Planners',
    agency_brand_name: 'Royal Planners Co.',
    credits_balance: 2,
    created_at: '2026-12-01T00:00:00Z',
  };
  const order: OrderRecord = {
    id: 'ord-1',
    workspace_id: workspace.id,
    invitation_id: draftInvite.id,
    order_type: 'single_signature',
    amount_inr: 1999,
    razorpay_order_id: 'order_rzp_1',
    razorpay_payment_id: null,
    status: 'created',
    created_at: '2026-12-01T00:00:00Z',
  };

  return {
    getWorkspaceForOwner: async (wsId, ownerId) =>
      wsId === workspace.id && ownerId === 'user-1' ? workspace : null,
    getInvitationForWorkspace: async (invId, wsId) =>
      invId === draftInvite.id && wsId === workspace.id ? draftInvite : null,
    getInvitationWithOwnerCheck: async (invId, ownerId) =>
      invId === draftInvite.id && ownerId === 'user-1'
        ? { invitation: draftInvite, workspace }
        : null,
    isSlugAvailable: async () => true,
    createOrderRecord: async (input) => ({
      ...order,
      order_type: input.orderType,
      amount_inr: input.amountInr,
      razorpay_order_id: input.razorpayOrderId,
    }),
    getOrderByIdForOwner: async (ordId, ownerId) =>
      ordId === order.id && ownerId === 'user-1'
        ? { order, workspace }
        : null,
    markOrderPaid: async (_id, paymentId) => ({
      ...order,
      status: 'paid',
      razorpay_payment_id: paymentId,
    }),
    publishInvitation: async (_id, planTier) => ({
      ...draftInvite,
      status: 'published',
      plan_tier: planTier,
    }),
    unpublishInvitation: async () => ({
      ...draftInvite,
      status: 'draft',
    }),
    incrementWorkspaceCredits: async (_wsId, delta) =>
      workspace.credits_balance + delta,
    decrementWorkspaceCreditAtomic: async () =>
      workspace.credits_balance >= 1 ? workspace.credits_balance - 1 : null,
    ...overrides,
  };
}

describe('checkoutHandlers', () => {
  it('blocks unauthenticated and slug-collision orders on create-order', async () => {
    const store = makeStore({ isSlugAvailable: async () => false });

    const unauth = await handleCreateCheckoutOrder(null, {}, {
      store,
      createGatewayOrder: vi.fn(),
    });
    expect(unauth.status).toBe(401);

    const invitation = makeSampleInvitation('royal-heritage');
    const conflict = await handleCreateCheckoutOrder(
      'user-1',
      {
        workspaceId: invitation.workspace_id,
        invitationId: invitation.id,
        orderType: 'single_standard',
      },
      {
        store,
        createGatewayOrder: vi.fn(),
      }
    );
    expect(conflict.status).toBe(409);
  });

  it('resolves authoritative template price server-side for single_template orders', async () => {
    const draftLotus = makeSampleInvitation('temple-lotus');
    const createGatewayOrder = vi.fn(async ({ amountPaise }) => ({
      razorpayOrderId: 'order_lotus_1',
      amountPaise,
      currency: 'INR' as const,
      keyId: 'rzp_test',
      mockMode: true,
    }));

    const store = makeStore({
      getWorkspaceForOwner: async () => ({
        id: draftLotus.workspace_id,
        owner_id: 'user-1',
        type: 'personal',
        name: 'Personal',
        agency_brand_name: null,
        credits_balance: 0,
        created_at: '2026-12-01T00:00:00Z',
      }),
      getInvitationForWorkspace: async () => draftLotus,
    });

    const res = await handleCreateCheckoutOrder(
      'user-1',
      {
        workspaceId: draftLotus.workspace_id,
        invitationId: draftLotus.id,
        orderType: 'single_template',
        amountInr: 1, // tampered client field must be ignored
      },
      { store, createGatewayOrder }
    );

    expect(res.status).toBe(201);
    expect(createGatewayOrder).toHaveBeenCalledWith(
      expect.objectContaining({ amountPaise: 399900 })
    );
    if (res.body.ok) {
      expect(res.body.amountInr).toBe(3999);
    }
  });

  it('verifies HMAC signature, marks order paid, and publishes single invitation', async () => {
    const secret = 'rzp_secret_abc';
    const sig = crypto
      .createHmac('sha256', secret)
      .update('order_rzp_1|pay_rzp_99')
      .digest('hex');

    const store = makeStore();
    const res = await handleVerifyCheckout(
      'user-1',
      {
        orderId: 'ord-1',
        razorpayOrderId: 'order_rzp_1',
        razorpayPaymentId: 'pay_rzp_99',
        razorpaySignature: sig,
      },
      { store, isMockPayments: false, keySecret: secret }
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    if (res.body.ok) {
      expect(res.body.invitation?.status).toBe('published');
      expect(res.body.invitation?.plan_tier).toBe('signature');
    }
  });

  it('is idempotent when verifying an already-paid order and rejects bad signatures', async () => {
    const paidOrder: OrderRecord = {
      id: 'ord-1',
      workspace_id: '00000000-0000-4000-8000-000000000101',
      invitation_id: '00000000-0000-4000-8000-000000000001',
      order_type: 'planner_pack_5',
      amount_inr: 6999,
      razorpay_order_id: 'order_rzp_1',
      razorpay_payment_id: 'pay_done',
      status: 'paid',
      created_at: '2026-12-01T00:00:00Z',
    };

    const incrementSpy = vi.fn();
    const store = makeStore({
      getOrderByIdForOwner: async () => ({
        order: paidOrder,
        workspace: {
          id: '00000000-0000-4000-8000-000000000101',
          owner_id: 'user-1',
          type: 'agency',
          name: 'Royal Planners',
          agency_brand_name: null,
          credits_balance: 5,
          created_at: '2026-12-01T00:00:00Z',
        },
      }),
      incrementWorkspaceCredits: incrementSpy,
    });

    const idempotent = await handleVerifyCheckout(
      'user-1',
      { orderId: 'ord-1', mockApproved: true },
      { store, isMockPayments: true }
    );
    expect(idempotent.status).toBe(200);
    expect(incrementSpy).not.toHaveBeenCalled();

    const badSigRes = await handleVerifyCheckout(
      'user-1',
      {
        orderId: 'ord-1',
        razorpayOrderId: 'order_rzp_1',
        razorpayPaymentId: 'pay_1',
        razorpaySignature: 'invalid',
      },
      { store: makeStore(), isMockPayments: false, keySecret: 'secret' }
    );
    expect(badSigRes.status).toBe(400);

    const paidSingleOrder: OrderRecord = {
      ...paidOrder,
      order_type: 'single_template',
      amount_inr: 3499,
    };
    const draftInvite = makeSampleInvitation('sunset-vows');
    const publishSpy = vi.fn(async (_id, planTier) => ({
      ...draftInvite,
      status: 'published' as const,
      plan_tier: planTier,
    }));
    const recovered = await handleVerifyCheckout(
      'user-1',
      { orderId: 'ord-1', mockApproved: true },
      {
        store: makeStore({
          getOrderByIdForOwner: async () => ({
            order: paidSingleOrder,
            workspace: {
              id: draftInvite.workspace_id,
              owner_id: 'user-1',
              type: 'personal',
              name: 'Personal',
              agency_brand_name: null,
              credits_balance: 0,
              created_at: '2026-12-01T00:00:00Z',
            },
          }),
          getInvitationForWorkspace: async () => draftInvite,
          publishInvitation: publishSpy,
        }),
        isMockPayments: true,
      }
    );
    expect(recovered.status).toBe(200);
    expect(publishSpy).toHaveBeenCalledWith(draftInvite.id, 'royal');
  });

  it('handles atomic credit publishing and rejects when balance is 0', async () => {
    const invitation = makeSampleInvitation('royal-heritage');
    const successRes = await handlePublishWithCredit(
      'user-1',
      invitation.id,
      makeStore()
    );
    expect(successRes.status).toBe(200);
    if (successRes.body.ok) {
      expect(successRes.body.creditsBalance).toBe(1);
      expect(successRes.body.invitation.plan_tier).toBe('planner_credit');
    }

    const emptyRes = await handlePublishWithCredit(
      'user-1',
      invitation.id,
      makeStore({ decrementWorkspaceCreditAtomic: async () => null })
    );
    expect(emptyRes.status).toBe(409);

    const unpubRes = await handleUnpublishInvitation(
      'user-1',
      invitation.id,
      makeStore()
    );
    expect(unpubRes.status).toBe(200);
  });
});
