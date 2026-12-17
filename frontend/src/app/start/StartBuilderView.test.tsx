import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import type { Workspace } from '@/types/invitation';
import { StartBuilderView } from './StartBuilderView';

const mockReplace = vi.fn();
let mockQueryString = 'template=coastal-breeze';
const mockIsSupabaseConfigured = vi.fn(() => true);
const mockGetSession = vi.fn();
const mockGetUser = vi.fn();
const mockFetchUserWorkspaces = vi.fn();
const mockEnsurePersonalWorkspace = vi.fn();
const mockCreateDraftInvitation = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    replace: mockReplace,
  }),
  useSearchParams: () => new URLSearchParams(mockQueryString),
}));

vi.mock('@/lib/env', () => ({
  isSupabaseConfigured: () => mockIsSupabaseConfigured(),
  getSiteUrl: () => 'http://localhost:3000',
}));

vi.mock('@/lib/supabase/client', () => ({
  createBrowserSupabaseClient: () => ({
    auth: {
      getSession: () => mockGetSession(),
      getUser: () => mockGetUser(),
    },
  }),
}));

vi.mock('@/lib/workspace/workspaceService', () => ({
  fetchUserWorkspaces: (...args: unknown[]) => mockFetchUserWorkspaces(...args),
  createDraftInvitation: (...args: unknown[]) =>
    mockCreateDraftInvitation(...args),
}));

vi.mock('@/lib/workspace/ensurePersonalWorkspace', () => ({
  ensurePersonalWorkspace: (...args: unknown[]) =>
    mockEnsurePersonalWorkspace(...args),
}));

const PERSONAL_WORKSPACE: Workspace = {
  id: 'ws-personal-1',
  owner_id: 'user-1',
  type: 'personal',
  name: 'Personal Studio',
  agency_brand_name: null,
  credits_balance: 0,
  created_at: '2026-01-01T00:00:00.000Z',
};

const AGENCY_WORKSPACE: Workspace = {
  id: 'ws-agency-1',
  owner_id: 'user-1',
  type: 'agency',
  name: 'Atelier Vows',
  agency_brand_name: 'Atelier Vows & Co.',
  credits_balance: 5,
  created_at: '2026-01-02T00:00:00.000Z',
};

describe('StartBuilderView', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockIsSupabaseConfigured.mockReturnValue(true);
    mockQueryString = 'template=coastal-breeze';
  });

  it('redirects invalid or missing template IDs to /templates', async () => {
    mockQueryString = 'template=unknown-theme';
    render(<StartBuilderView />);

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith('/templates');
    });
    expect(mockCreateDraftInvitation).not.toHaveBeenCalled();
  });

  it('shows instant studio skeleton and redirects unauthenticated visitors to /login preserving /start?template=...', async () => {
    mockQueryString = 'template=coastal-breeze&workspaceId=ws-agency-1';
    mockGetSession.mockResolvedValue({ data: { session: null } });
    mockGetUser.mockResolvedValue({ data: { user: null } });

    render(<StartBuilderView />);

    expect(
      screen.getByText(/Setting up Coastal Breeze in your studio/i)
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith(
        '/login?next=%2Fstart%3Ftemplate%3Dcoastal-breeze%26workspaceId%3Dws-agency-1'
      );
    });
    expect(mockCreateDraftInvitation).not.toHaveBeenCalled();
  });

  it('creates draft in target workspace and mounts BuilderView in place while updating URL to /builder/[id]', async () => {
    const demo = getDemoInvitationBundle('coastal-breeze');
    mockQueryString = 'template=coastal-breeze&workspaceId=ws-agency-1';
    mockGetSession.mockResolvedValue({
      data: {
        session: { user: { id: 'user-1', email: 'bride@example.com' } },
      },
    });
    mockFetchUserWorkspaces.mockResolvedValue([
      PERSONAL_WORKSPACE,
      AGENCY_WORKSPACE,
    ]);
    mockCreateDraftInvitation.mockResolvedValue({
      invitation: { ...demo.invitation, id: 'inv-instant-456' },
      events: demo.events,
    });

    const replaceStateSpy = vi.spyOn(window.history, 'replaceState');

    render(<StartBuilderView />);

    await waitFor(() => {
      expect(mockCreateDraftInvitation).toHaveBeenCalledWith(
        expect.anything(),
        {
          workspaceId: AGENCY_WORKSPACE.id,
          templateId: 'coastal-breeze',
          isWhitelabel: true,
        }
      );
    });

    expect(replaceStateSpy).toHaveBeenCalledWith(
      null,
      '',
      '/builder/inv-instant-456'
    );
    expect(await screen.findByLabelText('Bride Name')).toBeInTheDocument();
  });

  it('does not bounce to /templates when search params are cleared after URL swaps to /builder/[id]', async () => {
    const demo = getDemoInvitationBundle('coastal-breeze');
    mockQueryString = 'template=coastal-breeze';
    mockGetSession.mockResolvedValue({
      data: {
        session: { user: { id: 'user-1', email: 'bride@example.com' } },
      },
    });
    mockFetchUserWorkspaces.mockResolvedValue([PERSONAL_WORKSPACE]);
    mockCreateDraftInvitation.mockResolvedValue({
      invitation: { ...demo.invitation, id: 'inv-stable-789' },
      events: demo.events,
    });

    const { rerender } = render(<StartBuilderView />);
    expect(await screen.findByLabelText('Bride Name')).toBeInTheDocument();

    // Simulate Next.js syncing history.replaceState('/builder/<id>') into useSearchParams
    mockQueryString = '';
    rerender(<StartBuilderView />);

    expect(screen.getByLabelText('Bride Name')).toBeInTheDocument();
    expect(mockReplace).not.toHaveBeenCalled();
    expect(mockCreateDraftInvitation).toHaveBeenCalledTimes(1);
  });
});
