import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_CATALOG_FILTER_STATE } from '@/lib/templates/catalogFilter';
import type { Workspace } from '@/types/invitation';
import { useTemplateCatalog } from './useTemplateCatalog';

const mockPush = vi.fn();
const mockCreateDraftInvitation = vi.fn();
const mockCreateBrowserSupabaseClient = vi.fn(() => ({ fake: 'supabase' }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

vi.mock('@/lib/supabase/client', () => ({
  createBrowserSupabaseClient: () => mockCreateBrowserSupabaseClient(),
}));

vi.mock('@/lib/workspace/workspaceService', () => ({
  createDraftInvitation: (...args: unknown[]) =>
    mockCreateDraftInvitation(...args),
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
  name: 'Marigold Planners',
  agency_brand_name: 'Marigold Events',
  credits_balance: 4,
  created_at: '2026-01-02T00:00:00.000Z',
};

describe('useTemplateCatalog', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('redirects unauthenticated visitors to /login with ?next return URL when clicking Use Template', async () => {
    const { result } = renderHook(() =>
      useTemplateCatalog({
        isAuthenticated: false,
        workspaces: [],
        initialWorkspaceId: null,
        initialFilterState: DEFAULT_CATALOG_FILTER_STATE,
        initialSelectedTemplateId: null,
      })
    );

    await act(async () => {
      await result.current.handleUseTemplate('royal-heritage');
    });

    expect(mockPush).toHaveBeenCalledWith(
      '/login?next=%2Ftemplates%3Fselect%3Droyal-heritage'
    );
    expect(mockCreateDraftInvitation).not.toHaveBeenCalled();
  });

  it('creates a draft invitation in the active workspace and navigates to /builder/[id]', async () => {
    mockCreateDraftInvitation.mockResolvedValue({
      invitation: { id: 'inv-draft-123' },
    });

    const { result } = renderHook(() =>
      useTemplateCatalog({
        isAuthenticated: true,
        workspaces: [PERSONAL_WORKSPACE, AGENCY_WORKSPACE],
        initialWorkspaceId: AGENCY_WORKSPACE.id,
        initialFilterState: DEFAULT_CATALOG_FILTER_STATE,
        initialSelectedTemplateId: null,
      })
    );

    await act(async () => {
      await result.current.handleUseTemplate('temple-lotus');
    });

    expect(mockCreateDraftInvitation).toHaveBeenCalledWith(
      { fake: 'supabase' },
      {
        workspaceId: AGENCY_WORKSPACE.id,
        templateId: 'temple-lotus',
        isWhitelabel: true,
      }
    );
    expect(mockPush).toHaveBeenCalledWith('/builder/inv-draft-123');
  });

  it('automatically creates draft and redirects when returning post-login with ?select=<templateId>', async () => {
    mockCreateDraftInvitation.mockResolvedValue({
      invitation: { id: 'inv-post-login-99' },
    });

    renderHook(() =>
      useTemplateCatalog({
        isAuthenticated: true,
        workspaces: [PERSONAL_WORKSPACE],
        initialWorkspaceId: PERSONAL_WORKSPACE.id,
        initialFilterState: DEFAULT_CATALOG_FILTER_STATE,
        initialSelectedTemplateId: 'ivory-minimalist',
      })
    );

    await waitFor(() => {
      expect(mockCreateDraftInvitation).toHaveBeenCalledWith(
        { fake: 'supabase' },
        {
          workspaceId: PERSONAL_WORKSPACE.id,
          templateId: 'ivory-minimalist',
          isWhitelabel: false,
        }
      );
      expect(mockPush).toHaveBeenCalledWith('/builder/inv-post-login-99');
    });
  });
});
