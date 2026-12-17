import type { SupabaseClient } from '@supabase/supabase-js';
import { isSupabaseConfigured } from '@/lib/env';
import {
  createPublicSupabaseClient,
  createServerSupabaseClient,
  createServiceSupabaseClient,
} from '@/lib/supabase/server';
import type { InvitationRecord, WeddingEventRecord } from '@/types/invitation';

export interface LoadedInvitationData {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
}

async function fetchEventsForInvitation(
  supabase: SupabaseClient,
  invitationId: string
): Promise<WeddingEventRecord[]> {
  const { data } = await supabase
    .from('events')
    .select('*')
    .eq('invitation_id', invitationId)
    .order('sort_order', { ascending: true });

  return (data ?? []) as WeddingEventRecord[];
}

/**
 * Loads a published invitation by its public slug along with sorted events.
 */
export async function getPublishedInvitationBySlug(
  slug: string
): Promise<LoadedInvitationData | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = createPublicSupabaseClient();
  const { data: invitation, error } = await supabase
    .from('invitations')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (error || !invitation) {
    return null;
  }

  const typedInvite = invitation as InvitationRecord;
  const events = await fetchEventsForInvitation(supabase, typedInvite.id);
  return { invitation: typedInvite, events };
}

/**
 * Loads an invitation by UUID for `/preview/[id]` (supports drafts before payment).
 * Uses service role when configured so shareable preview links work for unauthenticated reviewers.
 */
export async function getInvitationForPreviewById(
  id: string
): Promise<LoadedInvitationData | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase =
    createServiceSupabaseClient() ?? (await createServerSupabaseClient());

  const { data: invitation, error } = await supabase
    .from('invitations')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error || !invitation) {
    return null;
  }

  const typedInvite = invitation as InvitationRecord;
  const events = await fetchEventsForInvitation(supabase, typedInvite.id);
  return { invitation: typedInvite, events };
}

/**
 * Resolves a personalized guest name from a `?g=[token]` query parameter when present.
 */
export async function resolveGuestNameFromToken(
  invitationId: string,
  token: string | undefined
): Promise<string | null> {
  if (!token || !isSupabaseConfigured()) {
    return null;
  }

  const supabase =
    createServiceSupabaseClient() ?? (await createServerSupabaseClient());

  const { data } = await supabase
    .from('guest_links')
    .select('guest_name')
    .eq('invitation_id', invitationId)
    .eq('token', token.trim())
    .maybeSingle();

  return typeof data?.guest_name === 'string' ? data.guest_name : null;
}
