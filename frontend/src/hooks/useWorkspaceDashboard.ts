import { useCallback, useMemo, useState } from 'react';
import { getSiteUrl } from '@/lib/env';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import {
  createAgencyWorkspace,
  fetchWorkspaceInvitations,
} from '@/lib/workspace/workspaceService';
import type { InvitationRecord, Workspace } from '@/types/invitation';

export interface UseWorkspaceDashboardOptions {
  userId: string;
  initialWorkspaces: Workspace[];
  initialActiveWorkspaceId: string;
  initialInvitations: InvitationRecord[];
}

export function useWorkspaceDashboard({
  userId,
  initialWorkspaces,
  initialActiveWorkspaceId,
  initialInvitations,
}: UseWorkspaceDashboardOptions) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>(initialWorkspaces);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(
    initialActiveWorkspaceId
  );
  const [invitations, setInvitations] =
    useState<InvitationRecord[]>(initialInvitations);
  const [isLoadingInvitations, setIsLoadingInvitations] = useState(false);
  const [isAgencyModalOpen, setIsAgencyModalOpen] = useState(false);
  const [isCreatingWorkspace, setIsCreatingWorkspace] = useState(false);
  const [copiedInvitationId, setCopiedInvitationId] = useState<string | null>(
    null
  );
  const [actionError, setActionError] = useState<string | null>(null);

  const activeWorkspace = useMemo(
    () =>
      workspaces.find((ws) => ws.id === activeWorkspaceId) ?? workspaces[0],
    [activeWorkspaceId, workspaces]
  );

  const selectWorkspace = useCallback(async (workspaceId: string) => {
    setActiveWorkspaceId(workspaceId);
    setActionError(null);
    setIsLoadingInvitations(true);

    try {
      const supabase = createBrowserSupabaseClient();
      const rows = await fetchWorkspaceInvitations(supabase, workspaceId);
      setInvitations(rows);
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : 'Unable to load invitations for workspace.'
      );
    } finally {
      setIsLoadingInvitations(false);
    }
  }, []);

  const handleCreateAgencyWorkspace = useCallback(
    async (input: { name: string; agencyBrandName: string }) => {
      setActionError(null);
      setIsCreatingWorkspace(true);

      try {
        const supabase = createBrowserSupabaseClient();
        const created = await createAgencyWorkspace(supabase, {
          ownerId: userId,
          name: input.name,
          agencyBrandName: input.agencyBrandName,
        });

        setWorkspaces((prev) => [...prev, created]);
        setActiveWorkspaceId(created.id);
        setInvitations([]);
        setIsAgencyModalOpen(false);
      } catch (error) {
        setActionError(
          error instanceof Error
            ? error.message
            : 'Unable to create planner workspace.'
        );
      } finally {
        setIsCreatingWorkspace(false);
      }
    },
    [userId]
  );

  const handleCopyInviteLink = useCallback(
    async (invitation: InvitationRecord) => {
      const baseUrl = getSiteUrl();
      const targetUrl =
        invitation.status === 'published'
          ? `${baseUrl}/i/${invitation.slug}`
          : `${baseUrl}/preview/${invitation.id}`;

      try {
        await navigator.clipboard.writeText(targetUrl);
        setCopiedInvitationId(invitation.id);
        window.setTimeout(() => setCopiedInvitationId(null), 2000);
      } catch {
        setActionError('Clipboard access was denied in this browser.');
      }
    },
    []
  );

  const updateWorkspaceCredits = useCallback(
    (workspaceId: string, nextCredits: number) => {
      setWorkspaces((prev) =>
        prev.map((ws) =>
          ws.id === workspaceId ? { ...ws, credits_balance: nextCredits } : ws
        )
      );
    },
    []
  );

  return {
    workspaces,
    activeWorkspace,
    invitations,
    isLoadingInvitations,
    isAgencyModalOpen,
    isCreatingWorkspace,
    copiedInvitationId,
    actionError,
    setIsAgencyModalOpen,
    selectWorkspace,
    handleCreateAgencyWorkspace,
    handleCopyInviteLink,
    updateWorkspaceCredits,
  };
}
