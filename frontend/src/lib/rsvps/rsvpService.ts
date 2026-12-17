import type { SupabaseClient } from '@supabase/supabase-js';
import { generateGuestToken } from '@/lib/rsvps/rsvpAnalytics';
import type {
  GuestLinkRecord,
  InvitationRecord,
  RsvpRecord,
  WeddingEventRecord,
} from '@/types/invitation';

export interface RsvpCommandCenterBundle {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
  rsvps: RsvpRecord[];
  guestLinks: GuestLinkRecord[];
}

export async function loadRsvpCommandCenterBundle(
  supabase: SupabaseClient,
  invitationId: string
): Promise<RsvpCommandCenterBundle | null> {
  const { data: invitation, error: invError } = await supabase
    .from('invitations')
    .select('*')
    .eq('id', invitationId)
    .maybeSingle();

  if (invError || !invitation) {
    return null;
  }

  const [{ data: events }, { data: rsvps }, { data: guestLinks }] =
    await Promise.all([
      supabase
        .from('events')
        .select('*')
        .eq('invitation_id', invitationId)
        .order('sort_order', { ascending: true }),
      supabase
        .from('rsvps')
        .select('*')
        .eq('invitation_id', invitationId)
        .order('created_at', { ascending: false }),
      supabase
        .from('guest_links')
        .select('*')
        .eq('invitation_id', invitationId)
        .order('created_at', { ascending: false }),
    ]);

  return {
    invitation: invitation as InvitationRecord,
    events: (events ?? []) as WeddingEventRecord[],
    rsvps: (rsvps ?? []) as RsvpRecord[],
    guestLinks: (guestLinks ?? []) as GuestLinkRecord[],
  };
}

export async function createGuestLinkRecord(
  supabase: SupabaseClient,
  input: {
    invitationId: string;
    guestName: string;
    phone?: string;
  }
): Promise<GuestLinkRecord> {
  const cleanName = input.guestName.trim();
  if (!cleanName) {
    throw new Error('Guest name is required.');
  }

  const { data, error } = await supabase
    .from('guest_links')
    .insert({
      invitation_id: input.invitationId,
      guest_name: cleanName,
      phone: input.phone?.trim() || null,
      token: generateGuestToken(),
      allowed_event_ids: null,
    })
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Unable to save guest link.');
  }

  return data as GuestLinkRecord;
}
