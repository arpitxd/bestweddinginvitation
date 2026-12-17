import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_CATALOG_FILTER_STATE } from '@/lib/templates/catalogFilter';
import type { Workspace } from '@/types/invitation';
import { useTemplateCatalog } from './useTemplateCatalog';

const mockPush = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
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

  it('redirects unauthenticated visitors to /login with ?next=/start?template=...', () => {
    const { result } = renderHook(() =>
      useTemplateCatalog({
        isAuthenticated: false,
        workspaces: [],
        initialWorkspaceId: null,
        initialFilterState: DEFAULT_CATALOG_FILTER_STATE,
        initialSelectedTemplateId: null,
      })
    );

    act(() => {
      result.current.handleUseTemplate('royal-heritage');
    });

    expect(mockPush).toHaveBeenCalledWith(
      '/login?next=%2Fstart%3Ftemplate%3Droyal-heritage'
    );
  });

  it('navigates immediately to /start with selected template and active workspace', () => {
    const { result } = renderHook(() =>
      useTemplateCatalog({
        isAuthenticated: true,
        workspaces: [PERSONAL_WORKSPACE, AGENCY_WORKSPACE],
        initialWorkspaceId: AGENCY_WORKSPACE.id,
        initialFilterState: DEFAULT_CATALOG_FILTER_STATE,
        initialSelectedTemplateId: null,
      })
    );

    act(() => {
      result.current.handleUseTemplate('temple-lotus');
    });

    expect(mockPush).toHaveBeenCalledWith(
      `/start?template=temple-lotus&workspaceId=${AGENCY_WORKSPACE.id}`
    );
  });

  it('immediately forwards post-login ?select=<templateId> to /start', async () => {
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
      expect(mockPush).toHaveBeenCalledWith(
        `/start?template=ivory-minimalist&workspaceId=${PERSONAL_WORKSPACE.id}`
      );
    });
  });
});
