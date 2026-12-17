import type { SupabaseClient } from '@supabase/supabase-js';
import { generateStarterSlug } from '@/lib/builder/slug';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import type {
  InvitationContent,
  InvitationRecord,
  TemplateId,
  WeddingEventRecord,
  Workspace,
} from '@/types/invitation';

export interface StarterInvitationDraft {
  slug: string;
  templateId: TemplateId;
  contentJson: InvitationContent;
  events: Array<{
    title: string;
    subtitle: string | null;
    description: string | null;
    start_time: string;
    venue_name: string;
    venue_address: string | null;
    maps_url: string | null;
    sort_order: number;
  }>;
}

/**
 * Builds complete starter invitation JSON + default events for a chosen template
 * so `/preview/[id]` renders cleanly right after draft creation.
 */
export function buildStarterInvitationDraft(
  templateId: TemplateId
): StarterInvitationDraft {
  const demo = getDemoInvitationBundle(templateId);
  const contentClone = JSON.parse(
    JSON.stringify(demo.invitation.content_json)
  ) as InvitationContent;

  const slugPrefix = `${contentClone.couple.partner1Name.split(' ')[0]}-${contentClone.couple.partner2Name.split(' ')[0]}`;

  return {
    slug: generateStarterSlug(slugPrefix),
    templateId,
    contentJson: contentClone,
    events: demo.events.map((evt, index) => ({
      title: evt.title,
      subtitle: evt.subtitle,
      description: evt.description,
      start_time: evt.start_time,
      venue_name: evt.venue_name,
      venue_address: evt.venue_address,
      maps_url: evt.maps_url,
      sort_order: index + 1,
    })),
  };
}

export async function fetchUserWorkspaces(
  supabase: SupabaseClient,
  ownerId: string
): Promise<Workspace[]> {
  const { data, error } = await supabase
    .from('workspaces')
    .select('*')
    .eq('owner_id', ownerId)
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(`Failed to load workspaces: ${error.message}`);
  }

  return (data ?? []) as Workspace[];
}

export async function createAgencyWorkspace(
  supabase: SupabaseClient,
  input: { ownerId: string; name: string; agencyBrandName?: string }
): Promise<Workspace> {
  const trimmedName = input.name.trim();
  if (!trimmedName) {
    throw new Error('Workspace name is required.');
  }

  const trimmedBrand = input.agencyBrandName?.trim() || null;

  const { data, error } = await supabase
    .from('workspaces')
    .insert({
      owner_id: input.ownerId,
      type: 'agency',
      name: trimmedName,
      agency_brand_name: trimmedBrand,
      credits_balance: 0,
    })
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Unable to create agency workspace.');
  }

  return data as Workspace;
}

export async function fetchWorkspaceInvitations(
  supabase: SupabaseClient,
  workspaceId: string
): Promise<InvitationRecord[]> {
  const { data, error } = await supabase
    .from('invitations')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to load invitations: ${error.message}`);
  }

  return (data ?? []) as InvitationRecord[];
}

export async function createDraftInvitation(
  supabase: SupabaseClient,
  input: { workspaceId: string; templateId: TemplateId; isWhitelabel?: boolean }
): Promise<{ invitation: InvitationRecord; events: WeddingEventRecord[] }> {
  const starter = buildStarterInvitationDraft(input.templateId);

  const { data: invitation, error: invError } = await supabase
    .from('invitations')
    .insert({
      workspace_id: input.workspaceId,
      slug: starter.slug,
      template_id: starter.templateId,
      plan_tier: 'free_preview',
      status: 'draft',
      is_whitelabel: Boolean(input.isWhitelabel),
      content_json: starter.contentJson,
    })
    .select('*')
    .single();

  if (invError || !invitation) {
    throw new Error(invError?.message ?? 'Unable to create draft invitation.');
  }

  const typedInvite = invitation as InvitationRecord;

  const eventRows = starter.events.map((evt) => ({
    ...evt,
    invitation_id: typedInvite.id,
  }));

  const { data: insertedEvents, error: evtError } = await supabase
    .from('events')
    .insert(eventRows)
    .select('*');

  if (evtError) {
    throw new Error(`Draft created, but starter events failed: ${evtError.message}`);
  }

  return {
    invitation: typedInvite,
    events: (insertedEvents ?? []) as WeddingEventRecord[],
  };
}
