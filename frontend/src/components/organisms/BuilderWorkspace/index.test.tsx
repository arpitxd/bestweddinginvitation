import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import type { Workspace } from '@/types/invitation';
import { BuilderWorkspace } from './index';

describe('BuilderWorkspace organism', () => {
  it('opens directly on Step 1 (Couple & Photos) without an upfront template grid and advances smoothly', () => {
    const { invitation, events } = getDemoInvitationBundle('royal-heritage');
    const workspace: Workspace = {
      id: 'ws-1',
      owner_id: 'user-1',
      type: 'agency',
      name: 'Atelier Vows',
      agency_brand_name: 'Atelier Vows & Co.',
      credits_balance: 5,
      created_at: '2026-12-01T00:00:00Z',
    };

    const onUpdateCouple = vi.fn();
    const onUpdateFamilies = vi.fn();
    const onSaveNow = vi.fn();
    const onSelectStep = vi.fn();
    const onSelectTemplate = vi.fn();

    render(
      <BuilderWorkspace
        invitation={invitation}
        workspace={workspace}
        step={1}
        previewDevice="mobile"
        slug={invitation.slug}
        slugStatus="available"
        templateId={invitation.template_id}
        isWhitelabel
        content={{ ...invitation.content_json, slugLocked: false }}
        events={events}
        saveStatus="saved"
        saveError={null}
        uploadingTarget={null}
        uploadError={null}
        copiedPreview={false}
        onSelectStep={onSelectStep}
        onChangeDevice={vi.fn()}
        onSelectTemplate={onSelectTemplate}
        onSlugChange={vi.fn()}
        onSaveNow={onSaveNow}
        onCopyPreviewLink={vi.fn()}
        onPublishClick={vi.fn()}
        onUpdateCouple={onUpdateCouple}
        onUpdatePrimaryDate={vi.fn()}
        onUpdateStory={vi.fn()}
        onUpdateVenue={vi.fn()}
        onUpdateMusic={vi.fn()}
        onUpdateLivestream={vi.fn()}
        onToggleWhitelabel={vi.fn()}
        onUpdateCustomFooterText={vi.fn()}
        onUpdateFamilies={onUpdateFamilies}
        onAddEvent={vi.fn()}
        onUpdateEvent={vi.fn()}
        onRemoveEvent={vi.fn()}
        onMoveEvent={vi.fn()}
        onUploadSinglePhoto={vi.fn()}
        onUploadGalleryPhotos={vi.fn()}
        onRemoveGalleryPhoto={vi.fn()}
      />
    );

    expect(screen.getByText('All changes saved')).toBeInTheDocument();
    expect(screen.getByText('Royal Heritage · ₹2,999')).toBeInTheDocument();
    expect(screen.queryByText('Coastal Breeze')).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Meera Kapoor & Aarav Singhania/i,
      })
    ).toBeInTheDocument();

    expect(screen.getByLabelText('Bride Name')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Groom Name'), {
      target: { value: 'Rohan Singhania' },
    });
    expect(onUpdateCouple).toHaveBeenCalledWith('partner1Name', 'Rohan Singhania');

    fireEvent.change(screen.getByLabelText('Warm Regards'), {
      target: { value: 'Ahuja Family\nMehta Family' },
    });
    expect(onUpdateFamilies).toHaveBeenCalledWith('warmRegards', [
      'Ahuja Family',
      'Mehta Family',
    ]);

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSaveNow).toHaveBeenCalledTimes(1);

    fireEvent.click(
      screen.getByRole('button', { name: /Save & Continue to Events/i })
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(onSaveNow).toHaveBeenCalledTimes(2);
    expect(onSelectStep).toHaveBeenCalledWith(2);

    fireEvent.click(screen.getByRole('button', { name: 'Change' }));
    const switcherDialog = screen.getByRole('dialog', {
      name: 'Switch Template',
    });
    fireEvent.click(
      within(switcherDialog).getByRole('button', { name: /Coastal Breeze/i })
    );
    expect(onSelectTemplate).toHaveBeenCalledWith('coastal-breeze');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('toggles Our Families visibility and offers Pre-fill Sample Names when using defaults', () => {
    const { invitation, events } = getDemoInvitationBundle('royal-heritage');
    const workspace: Workspace = {
      id: 'ws-1',
      owner_id: 'user-1',
      type: 'personal',
      name: 'Personal',
      agency_brand_name: null,
      credits_balance: 0,
      created_at: '2026-12-01T00:00:00Z',
    };
    const onUpdateFamilies = vi.fn();
    const onPrefillFamilies = vi.fn();

    const legacyContent = { ...invitation.content_json, families: undefined };

    const baseProps = {
      invitation,
      workspace,
      step: 1 as const,
      previewDevice: 'mobile' as const,
      slug: invitation.slug,
      slugStatus: 'available' as const,
      templateId: invitation.template_id,
      isWhitelabel: false,
      events,
      saveStatus: 'idle' as const,
      saveError: null,
      uploadingTarget: null,
      uploadError: null,
      copiedPreview: false,
      onSelectStep: vi.fn(),
      onChangeDevice: vi.fn(),
      onSelectTemplate: vi.fn(),
      onSlugChange: vi.fn(),
      onSaveNow: vi.fn(),
      onCopyPreviewLink: vi.fn(),
      onPublishClick: vi.fn(),
      onUpdateCouple: vi.fn(),
      onUpdatePrimaryDate: vi.fn(),
      onUpdateStory: vi.fn(),
      onUpdateVenue: vi.fn(),
      onUpdateMusic: vi.fn(),
      onUpdateLivestream: vi.fn(),
      onToggleWhitelabel: vi.fn(),
      onUpdateCustomFooterText: vi.fn(),
      onUpdateFamilies,
      onPrefillFamilies,
      onAddEvent: vi.fn(),
      onUpdateEvent: vi.fn(),
      onRemoveEvent: vi.fn(),
      onMoveEvent: vi.fn(),
      onUploadSinglePhoto: vi.fn(),
      onUploadGalleryPhotos: vi.fn(),
      onRemoveGalleryPhoto: vi.fn(),
    };

    const { rerender } = render(
      <BuilderWorkspace {...baseProps} content={legacyContent} />
    );

    expect(screen.getByText('Our Families & Blessings')).toBeInTheDocument();
    const toggle = screen.getByRole('checkbox', {
      name: 'Show Our Families Section on Invitation',
    });
    expect(toggle).toBeChecked();
    expect(
      screen.getByText(/Currently showing default family blessings/i)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Pre-fill Sample Names' })
    );
    expect(onPrefillFamilies).toHaveBeenCalledTimes(1);

    fireEvent.click(toggle);
    expect(onUpdateFamilies).toHaveBeenCalledWith('enabled', false);

    rerender(
      <BuilderWorkspace
        {...baseProps}
        content={{ ...legacyContent, families: { enabled: false } }}
      />
    );
    expect(
      screen.getByRole('checkbox', {
        name: 'Show Our Families Section on Invitation',
      })
    ).not.toBeChecked();
    expect(screen.queryByLabelText('Warm Regards')).not.toBeInTheDocument();
  });

  it('manages Custom Invitation URL Slug locking and publish confirmation on Step 5 (Link & Branding)', () => {
    const { invitation, events } = getDemoInvitationBundle('royal-heritage');
    const workspace: Workspace = {
      id: 'ws-1',
      owner_id: 'user-1',
      type: 'personal',
      name: 'Personal',
      agency_brand_name: null,
      credits_balance: 0,
      created_at: '2026-12-01T00:00:00Z',
    };

    const onSelectStep = vi.fn();
    const onConfirmSlugLock = vi.fn();
    const onPublishClick = vi.fn();

    const { rerender } = render(
      <BuilderWorkspace
        invitation={{ ...invitation, status: 'draft' }}
        workspace={workspace}
        step={5}
        previewDevice="mobile"
        slug="meera-weds-aarav"
        slugStatus="available"
        templateId={invitation.template_id}
        isWhitelabel={false}
        content={{ ...invitation.content_json, slugLocked: false }}
        events={events}
        saveStatus="idle"
        saveError={null}
        uploadingTarget={null}
        uploadError={null}
        copiedPreview={false}
        onSelectStep={onSelectStep}
        onChangeDevice={vi.fn()}
        onSelectTemplate={vi.fn()}
        onSlugChange={vi.fn()}
        onSaveNow={vi.fn()}
        onConfirmSlugLock={onConfirmSlugLock}
        onCopyPreviewLink={vi.fn()}
        onPublishClick={onPublishClick}
        onUpdateCouple={vi.fn()}
        onUpdatePrimaryDate={vi.fn()}
        onUpdateStory={vi.fn()}
        onUpdateVenue={vi.fn()}
        onUpdateMusic={vi.fn()}
        onUpdateLivestream={vi.fn()}
        onToggleWhitelabel={vi.fn()}
        onUpdateCustomFooterText={vi.fn()}
        onAddEvent={vi.fn()}
        onUpdateEvent={vi.fn()}
        onRemoveEvent={vi.fn()}
        onMoveEvent={vi.fn()}
        onUploadSinglePhoto={vi.fn()}
        onUploadGalleryPhotos={vi.fn()}
        onRemoveGalleryPhoto={vi.fn()}
      />
    );

    const slugInput = screen.getByLabelText('Custom Invitation URL Slug');
    expect(slugInput).toBeEnabled();

    fireEvent.click(
      screen.getByRole('button', { name: /Publish Invitation/i })
    );

    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getByText('Confirm Your Invitation URL Slug')
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(/cannot be changed later/i)
    ).toBeInTheDocument();
    expect(onPublishClick).not.toHaveBeenCalled();

    fireEvent.click(
      within(dialog).getByRole('button', { name: /Confirm & Continue/i })
    );
    expect(onConfirmSlugLock).toHaveBeenCalledTimes(1);
    expect(onPublishClick).toHaveBeenCalledTimes(1);

    rerender(
      <BuilderWorkspace
        invitation={{ ...invitation, status: 'draft' }}
        workspace={workspace}
        step={5}
        previewDevice="mobile"
        slug="meera-weds-aarav"
        slugStatus="available"
        templateId={invitation.template_id}
        isWhitelabel={false}
        content={{ ...invitation.content_json, slugLocked: true }}
        events={events}
        saveStatus="saved"
        saveError={null}
        uploadingTarget={null}
        uploadError={null}
        copiedPreview={false}
        onSelectStep={onSelectStep}
        onChangeDevice={vi.fn()}
        onSelectTemplate={vi.fn()}
        onSlugChange={vi.fn()}
        onSaveNow={vi.fn()}
        onConfirmSlugLock={onConfirmSlugLock}
        onCopyPreviewLink={vi.fn()}
        onPublishClick={onPublishClick}
        onUpdateCouple={vi.fn()}
        onUpdatePrimaryDate={vi.fn()}
        onUpdateStory={vi.fn()}
        onUpdateVenue={vi.fn()}
        onUpdateMusic={vi.fn()}
        onUpdateLivestream={vi.fn()}
        onToggleWhitelabel={vi.fn()}
        onUpdateCustomFooterText={vi.fn()}
        onAddEvent={vi.fn()}
        onUpdateEvent={vi.fn()}
        onRemoveEvent={vi.fn()}
        onMoveEvent={vi.fn()}
        onUploadSinglePhoto={vi.fn()}
        onUploadGalleryPhotos={vi.fn()}
        onRemoveGalleryPhoto={vi.fn()}
      />
    );

    expect(screen.getByLabelText('Custom Invitation URL Slug')).toBeDisabled();
    expect(screen.getByText('Locked')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Confirm & Lock URL Slug/i })
    ).not.toBeInTheDocument();
  });
});
