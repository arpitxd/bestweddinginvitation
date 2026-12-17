'use client';

import Link from 'next/link';
import { CreditCard, LogOut, Plus } from 'lucide-react';
import { AlertBanner } from '@/components/atoms/AlertBanner';
import { BrandLogo } from '@/components/atoms/BrandLogo';
import { Button } from '@/components/atoms/Button';
import { CreateAgencyModal } from '@/components/molecules/CreateAgencyModal';
import { InvitationCard } from '@/components/molecules/InvitationCard';
import { WorkspaceBadge } from '@/components/molecules/WorkspaceBadge';
import { WorkspaceSwitcher } from '@/components/molecules/WorkspaceSwitcher';
import type { DashboardShellProps } from './types';

export function DashboardShell({
  user,
  workspaces,
  activeWorkspace,
  invitations,
  isLoadingInvitations = false,
  isSigningOut = false,
  isAgencyModalOpen,
  isCreatingWorkspace = false,
  copiedInvitationId = null,
  errorMessage = null,
  onSignOut,
  onSelectWorkspace,
  onOpenAgencyModal,
  onCloseAgencyModal,
  onCreateAgencyWorkspace,
  onCopyInviteLink,
  onBuyCreditsClick,
}: DashboardShellProps) {
  const displayName = user.fullName || user.email || 'Host';
  const templatesHref = `/templates?workspaceId=${encodeURIComponent(
    activeWorkspace.id
  )}`;

  return (
    <section className="ui-dashboard-shell" aria-label="Workspace dashboard">
      <div className="ui-dashboard-shell__topbar">
        <div className="flex flex-col gap-1.5">
          <BrandLogo variant="dark" size="sm" />
          <h1 className="ui-dashboard-shell__greeting">Welcome, {displayName}</h1>
          {user.email && (
            <p className="ui-dashboard-shell__email">{user.email}</p>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          isLoading={isSigningOut}
          leftIcon={<LogOut className="h-4 w-4" />}
          onClick={onSignOut}
        >
          Sign out
        </Button>
      </div>

      {errorMessage && <AlertBanner tone="error" message={errorMessage} />}

      <WorkspaceSwitcher
        workspaces={workspaces}
        activeWorkspaceId={activeWorkspace.id}
        onSelectWorkspace={onSelectWorkspace}
        onOpenCreateAgency={onOpenAgencyModal}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <WorkspaceBadge workspace={activeWorkspace} />
        </div>

        {activeWorkspace.type === 'agency' && onBuyCreditsClick && (
          <Button
            variant="secondary"
            size="md"
            leftIcon={<CreditCard className="h-4 w-4" />}
            onClick={onBuyCreditsClick}
          >
            Buy 5-Invite Credit Pack
          </Button>
        )}
      </div>

      <div className="ui-dashboard-shell__section-header">
        <h2 className="ui-dashboard-shell__section-title">
          Invitations ({invitations.length})
        </h2>

        <Link
          href={templatesHref}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#2f1422] px-3.5 text-sm font-semibold text-[#fbf7f0] hover:bg-[#411d30]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Create New Invitation</span>
        </Link>
      </div>

      {isLoadingInvitations ? (
        <div className="ui-dashboard-shell__empty">
          <p className="text-sm">Loading workspace invitations...</p>
        </div>
      ) : invitations.length === 0 ? (
        <div className="ui-dashboard-shell__empty">
          <p className="text-sm">
            No invitations yet in <strong>{activeWorkspace.name}</strong>. Browse
            our template catalog to craft your first wedding invitation.
          </p>
          <Link
            href={templatesHref}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2f1422] px-5 text-sm font-semibold text-[#fbf7f0] hover:bg-[#411d30]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Create New Invitation</span>
          </Link>
        </div>
      ) : (
        <div className="ui-dashboard-shell__grid">
          {invitations.map((inv) => (
            <InvitationCard
              key={inv.id}
              invitation={inv}
              isCopied={copiedInvitationId === inv.id}
              onCopyLink={onCopyInviteLink}
            />
          ))}
        </div>
      )}

      <CreateAgencyModal
        isOpen={isAgencyModalOpen}
        isSubmitting={isCreatingWorkspace}
        onClose={onCloseAgencyModal}
        onSubmit={onCreateAgencyWorkspace}
      />
    </section>
  );
}
