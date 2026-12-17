import type { SupabaseClient } from '@supabase/supabase-js';
import type { CheckoutStore } from '@/lib/payments/checkoutHandlers';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import type {
  InvitationRecord,
  OrderRecord,
  Workspace,
} from '@/types/invitation';

/**
 * Creates a CheckoutStore backed by Supabase Admin (when configured) or the
 * authenticated user's SSR Supabase client.
 */
export function createSupabaseCheckoutStore(
  userClient: SupabaseClient
): CheckoutStore {
  let db: SupabaseClient;
  try {
    db = createSupabaseAdminClient();
  } catch {
    db = userClient;
  }

  return {
    async getWorkspaceForOwner(workspaceId, ownerId) {
      const { data, error } = await db
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId)
        .eq('owner_id', ownerId)
        .maybeSingle();

      if (error || !data) return null;
      return data as Workspace;
    },

    async getInvitationForWorkspace(invitationId, workspaceId) {
      const { data, error } = await db
        .from('invitations')
        .select('*')
        .eq('id', invitationId)
        .eq('workspace_id', workspaceId)
        .maybeSingle();

      if (error || !data) return null;
      return data as InvitationRecord;
    },

    async getInvitationWithOwnerCheck(invitationId, ownerId) {
      const { data: invitation, error } = await db
        .from('invitations')
        .select('*')
        .eq('id', invitationId)
        .maybeSingle();

      if (error || !invitation) return null;
      const typedInvite = invitation as InvitationRecord;

      const { data: workspace, error: wsError } = await db
        .from('workspaces')
        .select('*')
        .eq('id', typedInvite.workspace_id)
        .eq('owner_id', ownerId)
        .maybeSingle();

      if (wsError || !workspace) return null;
      return {
        invitation: typedInvite,
        workspace: workspace as Workspace,
      };
    },

    async isSlugAvailable(slug, excludeInvitationId) {
      const { data, error } = await db
        .from('invitations')
        .select('id')
        .eq('slug', slug)
        .neq('id', excludeInvitationId)
        .limit(1);

      if (error) {
        throw new Error(`Slug availability check failed: ${error.message}`);
      }
      return (data ?? []).length === 0;
    },

    async createOrderRecord(input) {
      const { data, error } = await db
        .from('orders')
        .insert({
          workspace_id: input.workspaceId,
          invitation_id: input.invitationId,
          order_type: input.orderType,
          amount_inr: input.amountInr,
          razorpay_order_id: input.razorpayOrderId,
          status: 'created',
        })
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(error?.message ?? 'Failed to record checkout order.');
      }
      return data as OrderRecord;
    },

    async getOrderByIdForOwner(orderId, ownerId) {
      const { data: order, error } = await db
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .maybeSingle();

      if (error || !order) return null;
      const typedOrder = order as OrderRecord;

      const { data: workspace, error: wsError } = await db
        .from('workspaces')
        .select('*')
        .eq('id', typedOrder.workspace_id)
        .eq('owner_id', ownerId)
        .maybeSingle();

      if (wsError || !workspace) return null;
      return {
        order: typedOrder,
        workspace: workspace as Workspace,
      };
    },

    async markOrderPaid(orderId, razorpayPaymentId) {
      const { data, error } = await db
        .from('orders')
        .update({
          status: 'paid',
          razorpay_payment_id: razorpayPaymentId,
        })
        .eq('id', orderId)
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(error?.message ?? 'Failed to mark order as paid.');
      }
      return data as OrderRecord;
    },

    async publishInvitation(invitationId, planTier) {
      const { data, error } = await db
        .from('invitations')
        .update({
          status: 'published',
          plan_tier: planTier,
        })
        .eq('id', invitationId)
        .select('*')
        .single();

      // Fallback if DB still has legacy invitations_plan_tier_check constraint (001_init.sql)
      if (
        error &&
        (error.message?.includes('invitations_plan_tier_check') ||
          error.code === '23514')
      ) {
        const { data: fallbackData, error: fallbackError } = await db
          .from('invitations')
          .update({
            status: 'published',
            plan_tier: 'signature',
          })
          .eq('id', invitationId)
          .select('*')
          .single();

        if (!fallbackError && fallbackData) {
          return fallbackData as InvitationRecord;
        }
      }

      if (error || !data) {
        throw new Error(error?.message ?? 'Failed to publish invitation.');
      }
      return data as InvitationRecord;
    },

    async unpublishInvitation(invitationId) {
      const { data, error } = await db
        .from('invitations')
        .update({ status: 'draft' })
        .eq('id', invitationId)
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(error?.message ?? 'Failed to unpublish invitation.');
      }
      return data as InvitationRecord;
    },

    async incrementWorkspaceCredits(workspaceId, delta) {
      // Try atomic SQL RPC first (003_credit_rpc.sql); fallback to optimistic CAS update
      const { data: rpcBalance, error: rpcError } = await db.rpc(
        'increment_workspace_credits',
        { p_workspace_id: workspaceId, p_delta: delta }
      );

      if (!rpcError && typeof rpcBalance === 'number') {
        return rpcBalance;
      }

      const { data: ws, error: fetchError } = await db
        .from('workspaces')
        .select('credits_balance')
        .eq('id', workspaceId)
        .single();

      if (fetchError || !ws) {
        throw new Error(fetchError?.message ?? 'Workspace not found.');
      }

      const current = Number(ws.credits_balance ?? 0);
      const next = current + delta;

      const { data: updated, error: updateError } = await db
        .from('workspaces')
        .update({ credits_balance: next })
        .eq('id', workspaceId)
        .eq('credits_balance', current)
        .select('credits_balance')
        .single();

      if (updateError || !updated) {
        throw new Error(
          updateError?.message ?? 'Concurrent credit update conflict.'
        );
      }

      return Number(updated.credits_balance);
    },

    async decrementWorkspaceCreditAtomic(workspaceId, creditsRequired = 1) {
      if (creditsRequired === 1) {
        const { data: rpcBalance, error: rpcError } = await db.rpc(
          'decrement_workspace_credit',
          { p_workspace_id: workspaceId }
        );

        if (!rpcError && typeof rpcBalance === 'number') {
          return rpcBalance >= 0 ? rpcBalance : null;
        }
      }

      const { data: ws, error: fetchError } = await db
        .from('workspaces')
        .select('credits_balance')
        .eq('id', workspaceId)
        .single();

      if (fetchError || !ws) {
        return null;
      }

      const current = Number(ws.credits_balance ?? 0);
      if (current < creditsRequired) {
        return null;
      }

      const { data: updated, error: updateError } = await db
        .from('workspaces')
        .update({ credits_balance: current - creditsRequired })
        .eq('id', workspaceId)
        .eq('credits_balance', current)
        .select('credits_balance')
        .maybeSingle();

      if (updateError || !updated) {
        return null;
      }

      return Number(updated.credits_balance);
    },
  };
}
