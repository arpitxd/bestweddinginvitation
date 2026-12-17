import type { SupabaseClient, User } from '@supabase/supabase-js';
import type { Workspace } from '@/types/invitation';

export interface WorkspaceStore {
  findByOwner: (ownerId: string) => Promise<Workspace[]>;
  createPersonal: (input: { ownerId: string; name: string }) => Promise<Workspace>;
}

/**
 * Adapts a Supabase client to the minimal WorkspaceStore contract.
 */
export function createSupabaseWorkspaceStore(
  supabase: SupabaseClient
): WorkspaceStore {
  return {
    async findByOwner(ownerId: string): Promise<Workspace[]> {
      const { data, error } = await supabase
        .from('workspaces')
        .select('*')
        .eq('owner_id', ownerId)
        .order('created_at', { ascending: true });

      if (error) {
        throw new Error(`Failed to load workspaces: ${error.message}`);
      }

      return (data ?? []) as Workspace[];
    },

    async createPersonal({ ownerId, name }): Promise<Workspace> {
      const { data, error } = await supabase
        .from('workspaces')
        .insert({
          owner_id: ownerId,
          type: 'personal',
          name,
          credits_balance: 0,
        })
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(
          `Failed to create personal workspace: ${error?.message ?? 'Unknown error'}`
        );
      }

      return data as Workspace;
    },
  };
}

/**
 * Derives a friendly default workspace name from the authenticated user's profile or email.
 */
export function buildDefaultWorkspaceName(
  user: Pick<User, 'email' | 'user_metadata'>
): string {
  const rawFullName =
    typeof user.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name.trim()
      : typeof user.user_metadata?.name === 'string'
        ? user.user_metadata.name.trim()
        : '';

  if (rawFullName) {
    const firstName = rawFullName.split(/\s+/)[0];
    if (firstName) {
      return `${firstName}'s Workspace`;
    }
  }

  if (user.email) {
    const localPart = user.email.split('@')[0]?.trim();
    if (localPart) {
      const formatted = localPart.charAt(0).toUpperCase() + localPart.slice(1);
      return `${formatted}'s Workspace`;
    }
  }

  return 'My Personal Workspace';
}

export interface EnsureWorkspaceResult {
  workspace: Workspace;
  created: boolean;
}

function isWorkspaceStore(
  client: SupabaseClient | WorkspaceStore
): client is WorkspaceStore {
  return 'findByOwner' in client && typeof client.findByOwner === 'function';
}

/**
 * Ensures the authenticated user has at least one workspace, creating a default
 * `personal` workspace on their first sign-in.
 */
export async function ensurePersonalWorkspace(
  client: SupabaseClient | WorkspaceStore,
  user: Pick<User, 'id' | 'email' | 'user_metadata'>
): Promise<EnsureWorkspaceResult> {
  const store = isWorkspaceStore(client)
    ? client
    : createSupabaseWorkspaceStore(client);

  const existingWorkspaces = await store.findByOwner(user.id);

  if (existingWorkspaces.length > 0) {
    const personal =
      existingWorkspaces.find((ws) => ws.type === 'personal') ??
      existingWorkspaces[0];
    return { workspace: personal, created: false };
  }

  const defaultName = buildDefaultWorkspaceName(user);
  const createdWorkspace = await store.createPersonal({
    ownerId: user.id,
    name: defaultName,
  });

  return { workspace: createdWorkspace, created: true };
}
