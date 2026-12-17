import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import type { Workspace } from '@/types/invitation';
import { BuilderWorkspace } from './index';

describe('BuilderWorkspace organism', () => {
  it('renders wizard steps, live preview, and updates couple name live', () => {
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

    render(
      <BuilderWorkspace
        invitation={invitation}
        workspace={workspace}
        step={2}
        previewDevice="mobile"
        slug={invitation.slug}
        slugStatus="available"
        templateId={invitation.template_id}
        isWhitelabel
        content={invitation.content_json}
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
    expect(onSaveNow).toHaveBeenCalledTimes(2);
    expect(onSelectStep).toHaveBeenCalledWith(3);

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onSelectStep).toHaveBeenCalledWith(1);
  });
});
