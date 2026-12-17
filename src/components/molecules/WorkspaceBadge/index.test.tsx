import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WorkspaceBadge } from './index';
import type { Workspace } from '@/types/invitation';

describe('WorkspaceBadge molecule', () => {
  it('renders personal workspace details and credit balance', () => {
    const workspace: Workspace = {
      id: 'ws-1',
      owner_id: 'user-1',
      type: 'personal',
      name: "Priya's Workspace",
      agency_brand_name: null,
      credits_balance: 0,
      created_at: '2026-12-16T00:00:00.000Z',
    };

    render(<WorkspaceBadge workspace={workspace} />);

    expect(screen.getByText("Priya's Workspace")).toBeInTheDocument();
    expect(screen.getByText('Personal workspace')).toBeInTheDocument();
    expect(screen.getByText('0 credits')).toBeInTheDocument();
  });
});
