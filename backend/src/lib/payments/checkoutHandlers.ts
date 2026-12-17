import { isValidSlugFormat } from '@/lib/builder/slug';
import { BRAND } from '@/lib/brand';
import {
  isValidOrderType,
  resolveOrderPricing,
  verifyRazorpaySignature,
  type CreatedGatewayOrder,
} from '@/lib/payments/razorpay';
import { getTemplatePricingMeta } from '@/lib/payments/templatePricing';
import type {
  InvitationRecord,
  OrderRecord,
  OrderType,
  PlanTier,
  Workspace,
} from '@/types/invitation';

export interface HandlerResult<T = unknown> {
  status: number;
  body: ({ ok: true } & T) | { ok: false; error: string };
}

export interface CheckoutStore {
  getWorkspaceForOwner: (
    workspaceId: string,
    ownerId: string
  ) => Promise<Workspace | null>;
  getInvitationForWorkspace: (
    invitationId: string,
    workspaceId: string
  ) => Promise<InvitationRecord | null>;
  getInvitationWithOwnerCheck: (
    invitationId: string,
    ownerId: string
  ) => Promise<{ invitation: InvitationRecord; workspace: Workspace } | null>;
  isSlugAvailable: (slug: string, excludeInvitationId: string) => Promise<boolean>;
  createOrderRecord: (input: {
    workspaceId: string;
    invitationId: string | null;
    orderType: OrderType;
    amountInr: number;
    razorpayOrderId: string;
  }) => Promise<OrderRecord>;
  getOrderByIdForOwner: (
    orderId: string,
    ownerId: string
  ) => Promise<{ order: OrderRecord; workspace: Workspace } | null>;
  markOrderPaid: (
    orderId: string,
    razorpayPaymentId: string
  ) => Promise<OrderRecord>;
  publishInvitation: (
    invitationId: string,
    planTier: PlanTier
  ) => Promise<InvitationRecord>;
  unpublishInvitation: (invitationId: string) => Promise<InvitationRecord>;
  incrementWorkspaceCredits: (
    workspaceId: string,
    delta: number
  ) => Promise<number>;
  decrementWorkspaceCreditAtomic: (
    workspaceId: string,
    creditsRequired?: number
  ) => Promise<number | null>;
}

export interface CreateOrderDeps {
  store: CheckoutStore;
  createGatewayOrder: (input: {
    amountPaise: number;
    receipt: string;
    notes?: Record<string, string>;
  }) => Promise<CreatedGatewayOrder>;
}

export async function handleCreateCheckoutOrder(
  userId: string | null,
  rawBody: unknown,
  deps: CreateOrderDeps
): Promise<
  HandlerResult<{
    orderId: string;
    razorpayOrderId: string;
    amountPaise: number;
    amountInr: number;
    currency: 'INR';
    keyId: string;
    mockMode: boolean;
    orderType: OrderType;
  }>
> {
  if (!userId) {
    return { status: 401, body: { ok: false, error: 'Authentication required.' } };
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return { status: 400, body: { ok: false, error: 'Invalid request body.' } };
  }

  const body = rawBody as Record<string, unknown>;
  const workspaceId =
    typeof body.workspaceId === 'string' ? body.workspaceId.trim() : '';
  const invitationId =
    typeof body.invitationId === 'string' && body.invitationId.trim()
      ? body.invitationId.trim()
      : null;

  if (!workspaceId) {
    return { status: 400, body: { ok: false, error: 'workspaceId is required.' } };
  }

  if (!isValidOrderType(body.orderType)) {
    return { status: 400, body: { ok: false, error: 'Invalid orderType.' } };
  }

  const orderType = body.orderType;

  if (orderType !== 'planner_pack_5' && !invitationId) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'invitationId is required for single invitation checkout.',
      },
    };
  }

  const workspace = await deps.store.getWorkspaceForOwner(workspaceId, userId);
  if (!workspace) {
    return {
      status: 403,
      body: { ok: false, error: 'Workspace not found or access denied.' },
    };
  }

  let resolvedTemplateId: string | undefined;

  if (invitationId) {
    const invitation = await deps.store.getInvitationForWorkspace(
      invitationId,
      workspaceId
    );
    if (!invitation) {
      return {
        status: 404,
        body: { ok: false, error: 'Invitation not found in this workspace.' },
      };
    }

    if (!isValidSlugFormat(invitation.slug)) {
      return {
        status: 400,
        body: {
          ok: false,
          error:
            'Invitation URL slug is invalid. Fix the slug in the builder before checkout.',
        },
      };
    }

    const available = await deps.store.isSlugAvailable(
      invitation.slug,
      invitation.id
    );
    if (!available) {
      return {
        status: 409,
        body: {
          ok: false,
          error:
            'This invitation URL slug is already taken. Choose another slug before publishing.',
        },
      };
    }

    resolvedTemplateId = invitation.template_id;
  }

  // Always resolve authoritative amount server-side from template registry / catalog
  const pricing = resolveOrderPricing(orderType, resolvedTemplateId);

  const receipt = `${BRAND.receiptPrefix}_${workspaceId.slice(0, 8)}_${Date.now()}`;
  const gatewayOrder = await deps.createGatewayOrder({
    amountPaise: pricing.amountPaise,
    receipt,
    notes: {
      workspaceId,
      orderType,
      ...(invitationId ? { invitationId } : {}),
      ...(resolvedTemplateId ? { templateId: resolvedTemplateId } : {}),
    },
  });

  const orderRecord = await deps.store.createOrderRecord({
    workspaceId,
    invitationId,
    orderType,
    amountInr: pricing.amountInr,
    razorpayOrderId: gatewayOrder.razorpayOrderId,
  });

  return {
    status: 201,
    body: {
      ok: true,
      orderId: orderRecord.id,
      razorpayOrderId: gatewayOrder.razorpayOrderId,
      amountPaise: gatewayOrder.amountPaise,
      amountInr: pricing.amountInr,
      currency: gatewayOrder.currency,
      keyId: gatewayOrder.keyId,
      mockMode: gatewayOrder.mockMode,
      orderType,
    },
  };
}

export interface VerifyCheckoutDeps {
  store: CheckoutStore;
  isMockPayments: boolean;
  keySecret?: string;
}

export async function handleVerifyCheckout(
  userId: string | null,
  rawBody: unknown,
  deps: VerifyCheckoutDeps
): Promise<
  HandlerResult<{
    order: OrderRecord;
    invitation: InvitationRecord | null;
    creditsBalance: number;
    alreadyProcessed: boolean;
  }>
> {
  if (!userId) {
    return { status: 401, body: { ok: false, error: 'Authentication required.' } };
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return { status: 400, body: { ok: false, error: 'Invalid request body.' } };
  }

  const body = rawBody as Record<string, unknown>;
  const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
  const razorpayOrderId =
    typeof body.razorpayOrderId === 'string' ? body.razorpayOrderId.trim() : '';
  const razorpayPaymentId =
    typeof body.razorpayPaymentId === 'string'
      ? body.razorpayPaymentId.trim()
      : '';
  const razorpaySignature =
    typeof body.razorpaySignature === 'string'
      ? body.razorpaySignature.trim()
      : '';
  const mockApproved = body.mockApproved === true;
  const publishAfterPack = body.publishAfterPack === true;

  if (!orderId) {
    return { status: 400, body: { ok: false, error: 'orderId is required.' } };
  }

  const found = await deps.store.getOrderByIdForOwner(orderId, userId);
  if (!found) {
    return {
      status: 404,
      body: { ok: false, error: 'Order not found or access denied.' },
    };
  }

  const { order, workspace } = found;

  if (order.status === 'paid') {
    let existingInvite = order.invitation_id
      ? await deps.store.getInvitationForWorkspace(
          order.invitation_id,
          workspace.id
        )
      : null;

    if (existingInvite && existingInvite.status !== 'published') {
      const recoveryPricing = resolveOrderPricing(
        order.order_type,
        existingInvite.template_id
      );
      if (recoveryPricing.planTier) {
        existingInvite = await deps.store.publishInvitation(
          existingInvite.id,
          recoveryPricing.planTier
        );
      }
    }

    return {
      status: 200,
      body: {
        ok: true,
        order,
        invitation: existingInvite,
        creditsBalance: workspace.credits_balance,
        alreadyProcessed: true,
      },
    };
  }

  const canUseMock = deps.isMockPayments && mockApproved;
  if (!canUseMock) {
    if (
      !razorpayOrderId ||
      razorpayOrderId !== order.razorpay_order_id ||
      !razorpayPaymentId ||
      !razorpaySignature
    ) {
      return {
        status: 400,
        body: { ok: false, error: 'Missing or mismatched Razorpay payment details.' },
      };
    }

    const isSignatureValid = verifyRazorpaySignature({
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      keySecret: deps.keySecret,
    });

    if (!isSignatureValid) {
      return {
        status: 400,
        body: { ok: false, error: 'Invalid Razorpay payment signature.' },
      };
    }
  }

  const resolvedPaymentId =
    razorpayPaymentId || `pay_mock_${order.id.slice(0, 8)}`;

  const updatedOrder = await deps.store.markOrderPaid(order.id, resolvedPaymentId);
  const targetInvitation = order.invitation_id
    ? await deps.store.getInvitationForWorkspace(order.invitation_id, workspace.id)
    : null;
  const pricing = resolveOrderPricing(
    order.order_type,
    targetInvitation?.template_id
  );

  let updatedInvitation: InvitationRecord | null = null;
  let updatedCredits = workspace.credits_balance;

  if (pricing.orderType === 'planner_pack_5') {
    updatedCredits = await deps.store.incrementWorkspaceCredits(
      workspace.id,
      pricing.creditsDelta
    );

    if (targetInvitation && publishAfterPack) {
      const meta = getTemplatePricingMeta(targetInvitation.template_id);
      const remainingAfterUse = await deps.store.decrementWorkspaceCreditAtomic(
        workspace.id,
        meta.creditsRequired
      );
      if (remainingAfterUse !== null) {
        updatedCredits = remainingAfterUse;
        updatedInvitation = await deps.store.publishInvitation(
          targetInvitation.id,
          'planner_credit'
        );
      }
    }
  } else if (targetInvitation && pricing.planTier) {
    updatedInvitation = await deps.store.publishInvitation(
      targetInvitation.id,
      pricing.planTier
    );
  }

  return {
    status: 200,
    body: {
      ok: true,
      order: updatedOrder,
      invitation: updatedInvitation,
      creditsBalance: updatedCredits,
      alreadyProcessed: false,
    },
  };
}

export async function handlePublishWithCredit(
  userId: string | null,
  invitationId: string,
  store: CheckoutStore
): Promise<
  HandlerResult<{
    invitation: InvitationRecord;
    creditsBalance: number;
  }>
> {
  if (!userId) {
    return { status: 401, body: { ok: false, error: 'Authentication required.' } };
  }

  const owned = await store.getInvitationWithOwnerCheck(invitationId, userId);
  if (!owned) {
    return {
      status: 404,
      body: { ok: false, error: 'Invitation not found or access denied.' },
    };
  }

  const { invitation, workspace } = owned;

  if (!isValidSlugFormat(invitation.slug)) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Fix invitation URL slug format before publishing.',
      },
    };
  }

  const available = await store.isSlugAvailable(invitation.slug, invitation.id);
  if (!available) {
    return {
      status: 409,
      body: {
        ok: false,
        error: 'This URL slug is already taken. Choose another slug first.',
      },
    };
  }

  const meta = getTemplatePricingMeta(invitation.template_id);
  const remainingCredits = await store.decrementWorkspaceCreditAtomic(
    workspace.id,
    meta.creditsRequired
  );
  if (remainingCredits === null) {
    return {
      status: 409,
      body: {
        ok: false,
        error: `At least ${meta.creditsRequired} publish credit(s) required in this workspace.`,
      },
    };
  }

  const published = await store.publishInvitation(
    invitation.id,
    'planner_credit'
  );

  return {
    status: 200,
    body: {
      ok: true,
      invitation: published,
      creditsBalance: remainingCredits,
    },
  };
}

export async function handleUnpublishInvitation(
  userId: string | null,
  invitationId: string,
  store: CheckoutStore
): Promise<HandlerResult<{ invitation: InvitationRecord }>> {
  if (!userId) {
    return { status: 401, body: { ok: false, error: 'Authentication required.' } };
  }

  const owned = await store.getInvitationWithOwnerCheck(invitationId, userId);
  if (!owned) {
    return {
      status: 404,
      body: { ok: false, error: 'Invitation not found or access denied.' },
    };
  }

  const updated = await store.unpublishInvitation(owned.invitation.id);
  return {
    status: 200,
    body: { ok: true, invitation: updated },
  };
}
