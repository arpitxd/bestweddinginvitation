import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { WorkspaceSwitcher } from './index';
import type { Workspace } from '@/types/invitation';

const workspaces: Workspace[] = [
  {
    id: 'ws-1',
    owner_id: 'u-1',
    type: 'personal',
    name: "Priya's Workspace",
    agency_brand_name: null,
    credits_balance: 0,
    created_at: '2026-12-01T00:00:00Z',
  },
  {
    id: 'ws-2',
    owner_id: 'u-1',
    type: 'agency',
    name: 'Royal Events Co.',
    agency_brand_name: 'Royal Events',
    credits_balance: 3,
    created_at: '2026-12-02T00:00:00Z',
  },
];

describe('WorkspaceSwitcher molecule', () => {
  it('switches active workspace and opens create agency modal', () => {
    const onSelect = vi.fn();
    const onCreate = vi.fn();

    render(
      <WorkspaceSwitcher
        workspaces={workspaces}
        activeWorkspaceId="ws-1"
        onSelectWorkspace={onSelect}
        onOpenCreateAgency={onCreate}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Royal Events Co.' }));
    expect(onSelect).toHaveBeenCalledWith('ws-2');

    fireEvent.click(
      screen.getByRole('button', { name: /Create Planner Workspace/i })
    );
    expect(onCreate).toHaveBeenCalledTimes(1);
  });
});
