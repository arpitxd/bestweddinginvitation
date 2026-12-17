import { describe, expect, it, vi } from 'vitest';
import {
  buildDefaultWorkspaceName,
  ensurePersonalWorkspace,
  type WorkspaceStore,
} from '@/lib/workspace/ensurePersonalWorkspace';
import type { Workspace } from '@/types/invitation';

describe('ensurePersonalWorkspace', () => {
  describe('buildDefaultWorkspaceName', () => {
    it('uses the first name from full_name metadata when present', () => {
      expect(
        buildDefaultWorkspaceName({
          email: 'priya@example.com',
          user_metadata: { full_name: 'Priya Sharma' },
        })
      ).toBe("Priya's Workspace");
    });

    it('falls back to capitalized email local part when name is absent', () => {
      expect(
        buildDefaultWorkspaceName({
          email: 'arjun@example.com',
          user_metadata: {},
        })
      ).toBe("Arjun's Workspace");
    });

    it('uses generic personal workspace name when neither name nor email exists', () => {
      expect(
        buildDefaultWorkspaceName({
          email: undefined,
          user_metadata: {},
        })
      ).toBe('My Personal Workspace');
    });
  });

  it('returns existing personal workspace without inserting a duplicate', async () => {
    const existing: Workspace = {
      id: 'ws-1',
      owner_id: 'user-1',
      type: 'personal',
      name: "Priya's Workspace",
      agency_brand_name: null,
      credits_balance: 0,
      created_at: '2026-12-16T00:00:00.000Z',
    };

    const createPersonal = vi.fn();
    const store: WorkspaceStore = {
      findByOwner: vi.fn(async () => [existing]),
      createPersonal,
    };

    const result = await ensurePersonalWorkspace(store, {
      id: 'user-1',
      email: 'priya@example.com',
      user_metadata: { full_name: 'Priya Sharma' },
    });

    expect(result).toEqual({ workspace: existing, created: false });
    expect(createPersonal).not.toHaveBeenCalled();
  });

  it('creates a personal workspace on first sign-in when none exist', async () => {
    const created: Workspace = {
      id: 'ws-new',
      owner_id: 'user-2',
      type: 'personal',
      name: "Arjun's Workspace",
      agency_brand_name: null,
      credits_balance: 0,
      created_at: '2026-12-16T00:00:00.000Z',
    };

    const createPersonal = vi.fn(async () => created);
    const store: WorkspaceStore = {
      findByOwner: vi.fn(async () => []),
      createPersonal,
    };

    const result = await ensurePersonalWorkspace(store, {
      id: 'user-2',
      email: 'arjun@example.com',
      user_metadata: {},
    });

    expect(createPersonal).toHaveBeenCalledWith({
      ownerId: 'user-2',
      name: "Arjun's Workspace",
    });
    expect(result).toEqual({ workspace: created, created: true });
  });
});
