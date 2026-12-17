import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  InvitationContent,
  InvitationRecord,
  TemplateId,
  WeddingEventRecord,
  Workspace,
} from '@/types/invitation';

export interface BuilderBundle {
  invitation: InvitationRecord;
  workspace: Workspace;
  events: WeddingEventRecord[];
}

export async function loadBuilderBundle(
  supabase: SupabaseClient,
  invitationId: string
): Promise<BuilderBundle | null> {
  const { data: invitation, error: invError } = await supabase
    .from('invitations')
    .select('*')
    .eq('id', invitationId)
    .maybeSingle();

  if (invError || !invitation) {
    return null;
  }

  const typedInvite = invitation as InvitationRecord;

  const [{ data: workspace, error: wsError }, { data: events, error: evtError }] =
    await Promise.all([
      supabase
        .from('workspaces')
        .select('*')
        .eq('id', typedInvite.workspace_id)
        .maybeSingle(),
      supabase
        .from('events')
        .select('*')
        .eq('invitation_id', typedInvite.id)
        .order('sort_order', { ascending: true }),
    ]);

  if (wsError || !workspace || evtError) {
    return null;
  }

  return {
    invitation: typedInvite,
    workspace: workspace as Workspace,
    events: (events ?? []) as WeddingEventRecord[],
  };
}

export async function checkSlugAvailability(
  supabase: SupabaseClient,
  slug: string,
  excludeInvitationId: string
): Promise<boolean> {
  const { data, error } = await supabase
    .from('invitations')
    .select('id')
    .eq('slug', slug)
    .neq('id', excludeInvitationId)
    .limit(1);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).length === 0;
}

export interface SaveBuilderDraftInput {
  invitationId: string;
  slug: string;
  templateId: TemplateId;
  isWhitelabel: boolean;
  contentJson: InvitationContent;
  events: WeddingEventRecord[];
}

/**
 * Persists invitation configuration and synchronizes the ordered events list.
 */
export async function saveBuilderDraft(
  supabase: SupabaseClient,
  input: SaveBuilderDraftInput
): Promise<{ invitation: InvitationRecord; events: WeddingEventRecord[] }> {
  const { data: updatedInvite, error: invError } = await supabase
    .from('invitations')
    .update({
      slug: input.slug,
      template_id: input.templateId,
      is_whitelabel: input.isWhitelabel,
      content_json: input.contentJson,
    })
    .eq('id', input.invitationId)
    .select('*')
    .single();

  if (invError || !updatedInvite) {
    throw new Error(invError?.message ?? 'Failed to save invitation draft.');
  }

  const { error: deleteError } = await supabase
    .from('events')
    .delete()
    .eq('invitation_id', input.invitationId);

  if (deleteError) {
    throw new Error(`Failed to sync events: ${deleteError.message}`);
  }

  let savedEvents: WeddingEventRecord[] = [];
  if (input.events.length > 0) {
    const rowsToInsert = input.events.map((evt, index) => ({
      invitation_id: input.invitationId,
      title: evt.title.trim() || 'Wedding Event',
      subtitle: evt.subtitle?.trim() || null,
      description: evt.description?.trim() || null,
      start_time: evt.start_time,
      venue_name: evt.venue_name.trim() || 'Venue TBD',
      venue_address: evt.venue_address?.trim() || null,
      maps_url: evt.maps_url?.trim() || null,
      sort_order: index + 1,
    }));

    const { data: insertedEvents, error: insertError } = await supabase
      .from('events')
      .insert(rowsToInsert)
      .select('*')
      .order('sort_order', { ascending: true });

    if (insertError) {
      throw new Error(`Failed to save events: ${insertError.message}`);
    }

    savedEvents = (insertedEvents ?? []) as WeddingEventRecord[];
  }

  return {
    invitation: updatedInvite as InvitationRecord,
    events: savedEvents,
  };
}
