import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import type { Workspace } from '@/types/invitation';
import { DashboardShell } from './index';

describe('DashboardShell organism', () => {
  it('displays workspaces, invitation cards, and links Create New Invitation to /templates', () => {
    const onSignOut = vi.fn();
    const workspace: Workspace = {
      id: 'ws-1',
      owner_id: 'user-1',
      type: 'agency',
      name: 'Royal Events Studio',
      agency_brand_name: 'Royal Events',
      credits_balance: 3,
      created_at: '2026-12-16T00:00:00.000Z',
    };
    const { invitation } = getDemoInvitationBundle('royal-heritage');
    const onBuyCreditsClick = vi.fn();

    render(
      <DashboardShell
        user={{
          id: 'user-1',
          email: 'priya@example.com',
          fullName: 'Priya Sharma',
          avatarUrl: null,
        }}
        workspaces={[workspace]}
        activeWorkspace={workspace}
        invitations={[invitation]}
        isAgencyModalOpen={false}
        onSignOut={onSignOut}
        onSelectWorkspace={vi.fn()}
        onOpenAgencyModal={vi.fn()}
        onCloseAgencyModal={vi.fn()}
        onCreateAgencyWorkspace={vi.fn()}
        onCopyInviteLink={vi.fn()}
        onBuyCreditsClick={onBuyCreditsClick}
      />
    );

    expect(screen.getByText('Welcome, Priya Sharma')).toBeInTheDocument();
    expect(screen.getByText('Invitations (1)')).toBeInTheDocument();
    expect(screen.getByText('Aarav Singhania & Meera Kapoor')).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /Create New Invitation/i })
    ).toHaveAttribute('href', '/templates?workspaceId=ws-1');

    fireEvent.click(
      screen.getByRole('button', { name: /Buy 5-Invite Credit Pack/i })
    );
    expect(onBuyCreditsClick).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
