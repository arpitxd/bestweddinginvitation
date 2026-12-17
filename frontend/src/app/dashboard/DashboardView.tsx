'use client';

import { PublishCheckoutModal } from '@/components/molecules/PublishCheckoutModal';
import { DashboardShell } from '@/components/organisms/DashboardShell';
import { usePublishCheckout } from '@/hooks/usePublishCheckout';
import { useSignOut } from '@/hooks/useSignOut';
import { useWorkspaceDashboard } from '@/hooks/useWorkspaceDashboard';
import type { AuthSessionUser } from '@/types/auth';
import type { InvitationRecord, Workspace } from '@/types/invitation';

interface DashboardViewProps {
  user: AuthSessionUser;
  initialWorkspaces: Workspace[];
  initialActiveWorkspaceId: string;
  initialInvitations: InvitationRecord[];
}

export function DashboardView({
  user,
  initialWorkspaces,
  initialActiveWorkspaceId,
  initialInvitations,
}: DashboardViewProps) {
  const { isSigningOut, errorMessage: signOutError, handleSignOut } =
    useSignOut();

  const dashboard = useWorkspaceDashboard({
    userId: user.id,
    initialWorkspaces,
    initialActiveWorkspaceId,
    initialInvitations,
  });

  const activeWorkspace = dashboard.activeWorkspace;

  const creditsCheckout = usePublishCheckout({
    workspaceId: activeWorkspace.id,
    initialCreditsBalance: activeWorkspace.credits_balance,
    userEmail: user.email,
    onCreditsUpdated: (nextBalance) => {
      dashboard.updateWorkspaceCredits(activeWorkspace.id, nextBalance);
    },
  });

  return (
    <>
      <DashboardShell
        user={user}
        workspaces={dashboard.workspaces}
        activeWorkspace={activeWorkspace}
        invitations={dashboard.invitations}
        isLoadingInvitations={dashboard.isLoadingInvitations}
        isSigningOut={isSigningOut}
        isAgencyModalOpen={dashboard.isAgencyModalOpen}
        isCreatingWorkspace={dashboard.isCreatingWorkspace}
        copiedInvitationId={dashboard.copiedInvitationId}
        errorMessage={dashboard.actionError ?? signOutError}
        onSignOut={handleSignOut}
        onSelectWorkspace={dashboard.selectWorkspace}
        onOpenAgencyModal={() => dashboard.setIsAgencyModalOpen(true)}
        onCloseAgencyModal={() => dashboard.setIsAgencyModalOpen(false)}
        onCreateAgencyWorkspace={dashboard.handleCreateAgencyWorkspace}
        onCopyInviteLink={dashboard.handleCopyInviteLink}
        onBuyCreditsClick={creditsCheckout.openModal}
      />

      <PublishCheckoutModal
        isOpen={creditsCheckout.isOpen}
        mode="credits_only"
        creditsBalance={activeWorkspace.credits_balance}
        isBusy={creditsCheckout.isBusy}
        errorMessage={creditsCheckout.errorMessage}
        pendingMockOrder={creditsCheckout.pendingMockOrder}
        publishedInvitation={null}
        creditsSuccessMessage={creditsCheckout.creditsSuccessMessage}
        liveInviteUrl=""
        copiedLiveUrl={false}
        onClose={creditsCheckout.closeModal}
        onPublishWithCredit={() => undefined}
        onSelectPlan={(orderType) =>
          void creditsCheckout.startOrderCheckout(orderType, false)
        }
        onConfirmMockPayment={() => void creditsCheckout.confirmMockPayment()}
        onCancelMockPayment={creditsCheckout.cancelMockPayment}
        onCopyLiveUrl={() => undefined}
      />
    </>
  );
}
