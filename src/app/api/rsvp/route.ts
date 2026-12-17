import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/env';
import { processRsvpSubmission, type RsvpStore } from '@/lib/invite/rsvpHandler';
import {
  createServerSupabaseClient,
  createServiceSupabaseClient,
} from '@/lib/supabase/server';
import type { InvitationStatus, RsvpRecord } from '@/types/invitation';

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed JSON request body.' },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'Database is not configured for live RSVPs.' },
      { status: 503 }
    );
  }

  const publicClient = await createServerSupabaseClient();
  const lookupClient = createServiceSupabaseClient() ?? publicClient;

  const store: RsvpStore = {
    async getInvitationStatus(invitationId) {
      const { data, error } = await lookupClient
        .from('invitations')
        .select('id, status')
        .eq('id', invitationId)
        .maybeSingle();

      if (error || !data) {
        return null;
      }

      return {
        id: data.id as string,
        status: data.status as InvitationStatus,
      };
    },

    async insertRsvp(input) {
      const { data, error } = await publicClient
        .from('rsvps')
        .insert({
          invitation_id: input.invitationId,
          guest_name: input.guestName,
          status: input.status,
          adults_count: input.adultsCount,
          children_count: input.childrenCount,
          attending_event_ids: input.attendingEventIds,
          message: input.message ?? null,
        })
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(error?.message ?? 'Failed to insert RSVP');
      }

      return data as RsvpRecord;
    },
  };

  try {
    const result = await processRsvpSubmission(rawBody, store);
    return NextResponse.json(result.body, { status: result.status });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to save RSVP.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
