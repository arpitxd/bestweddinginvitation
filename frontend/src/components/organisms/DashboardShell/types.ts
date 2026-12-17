import type { AuthSessionUser } from '@/types/auth';
import type { InvitationRecord, Workspace } from '@/types/invitation';

export interface DashboardShellProps {
  user: AuthSessionUser;
  workspaces: Workspace[];
  activeWorkspace: Workspace;
  invitations: InvitationRecord[];
  isLoadingInvitations?: boolean;
  isSigningOut?: boolean;
  isAgencyModalOpen: boolean;
  isCreatingWorkspace?: boolean;
  copiedInvitationId?: string | null;
  errorMessage?: string | null;
  onSignOut: () => void;
  onSelectWorkspace: (workspaceId: string) => void;
  onOpenAgencyModal: () => void;
  onCloseAgencyModal: () => void;
  onCreateAgencyWorkspace: (input: {
    name: string;
    agencyBrandName: string;
  }) => void;
  onCopyInviteLink: (invitation: InvitationRecord) => void;
  onBuyCreditsClick?: () => void;
}
