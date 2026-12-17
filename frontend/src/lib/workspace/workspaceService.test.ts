import { describe, expect, it } from 'vitest';
import { buildStarterInvitationDraft } from '@/lib/workspace/workspaceService';

describe('workspaceService helpers', () => {
  it('builds complete starter content and default events for each launch template', () => {
    const draft = buildStarterInvitationDraft('temple-lotus');

    expect(draft.templateId).toBe('temple-lotus');
    expect(draft.slug.length).toBeGreaterThan(5);
    expect(draft.contentJson.couple.partner1Name).toBe('Karthik Subramanian');
    expect(draft.contentJson.galleryUrls).toHaveLength(10);
    expect(draft.events.length).toBeGreaterThanOrEqual(2);
    expect(draft.events[0].sort_order).toBe(1);
  });
});
