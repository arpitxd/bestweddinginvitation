'use client';

import { useState } from 'react';
import { PublishCheckoutModal } from '@/components/molecules/PublishCheckoutModal';
import { BuilderWorkspace } from '@/components/organisms/BuilderWorkspace';
import { useInvitationBuilder } from '@/hooks/useInvitationBuilder';
import { usePublishCheckout } from '@/hooks/usePublishCheckout';
import { getTemplateEntry } from '@/templates/registry';
import type {
  InvitationRecord,
  WeddingEventRecord,
  Workspace,
} from '@/types/invitation';

interface BuilderViewProps {
  initialInvitation: InvitationRecord;
  workspace: Workspace;
  initialEvents: WeddingEventRecord[];
  userEmail?: string | null;
}

export function BuilderView({
  initialInvitation,
  workspace,
  initialEvents,
  userEmail,
}: BuilderViewProps) {
  const [creditsBalance, setCreditsBalance] = useState(
    workspace.credits_balance
  );

  const builder = useInvitationBuilder({
    initialInvitation,
    workspace: { ...workspace, credits_balance: creditsBalance },
    initialEvents,
  });

  const checkout = usePublishCheckout({
    workspaceId: workspace.id,
    invitation: builder.livePreviewInvitation,
    initialCreditsBalance: creditsBalance,
    userEmail,
    saveDraftBeforeCheckout: builder.saveNow,
    onPublished: (published, nextCredits) => {
      builder.applyInvitationStatus(published);
      setCreditsBalance(nextCredits);
    },
    onCreditsUpdated: setCreditsBalance,
    onUnpublished: (unpublished) => {
      builder.applyInvitationStatus(unpublished);
    },
  });

  return (
    <>
      <BuilderWorkspace
        invitation={builder.livePreviewInvitation}
        workspace={{ ...workspace, credits_balance: creditsBalance }}
        step={builder.step}
        previewDevice={builder.previewDevice}
        slug={builder.slug}
        slugStatus={builder.slugStatus}
        templateId={builder.templateId}
        isWhitelabel={builder.isWhitelabel}
        content={builder.content}
        events={builder.events}
        saveStatus={builder.saveStatus}
        saveError={builder.saveError ?? checkout.errorMessage}
        uploadingTarget={builder.uploadingTarget}
        uploadError={builder.uploadError}
        copiedPreview={builder.copiedPreview}
        onSelectStep={builder.setStep}
        onChangeDevice={builder.setPreviewDevice}
        onSelectTemplate={builder.setTemplateId}
        onSlugChange={builder.handleSlugChange}
        onSaveNow={() => void builder.saveNow()}
        onConfirmSlugLock={() => void builder.confirmSlugLock()}
        onCopyPreviewLink={() => void builder.copyPreviewLink()}
        onPublishClick={checkout.openModal}
        onUnpublishClick={() => void checkout.unpublishInvitation()}
        onUpdateCouple={builder.updateCoupleField}
        onUpdatePrimaryDate={builder.updatePrimaryDateIso}
        onUpdateStory={builder.updateStoryField}
        onUpdateVenue={builder.updateVenueField}
        onUpdateMusic={builder.updateMusicField}
        onUpdateLivestream={builder.updateLivestream}
        onToggleWhitelabel={builder.setIsWhitelabel}
        onUpdateCustomFooterText={builder.updateCustomFooterText}
        onUpdateFamilies={builder.updateFamiliesField}
        onPrefillFamilies={builder.prefillSampleFamilies}
        onAddEvent={builder.addEvent}
        onUpdateEvent={builder.updateEvent}
        onRemoveEvent={builder.removeEvent}
        onMoveEvent={builder.moveEvent}
        onUploadSinglePhoto={(category, file) =>
          void builder.uploadSinglePhoto(category, file)
        }
        onUploadGalleryPhotos={(files) =>
          void builder.uploadGalleryPhotos(files)
        }
        onRemoveGalleryPhoto={builder.removeGalleryPhoto}
      />

      <PublishCheckoutModal
        isOpen={checkout.isOpen}
        mode="builder"
        templateMeta={getTemplateEntry(builder.templateId).meta}
        creditsBalance={checkout.creditsBalance}
        isBusy={checkout.isBusy}
        errorMessage={checkout.errorMessage}
        pendingMockOrder={checkout.pendingMockOrder}
        publishedInvitation={checkout.publishedInvitation}
        creditsSuccessMessage={checkout.creditsSuccessMessage}
        liveInviteUrl={checkout.liveInviteUrl}
        copiedLiveUrl={checkout.copiedLiveUrl}
        onClose={checkout.closeModal}
        onPublishWithCredit={() => void checkout.publishWithCredit()}
        onSelectPlan={(orderType, publishAfterPack) =>
          void checkout.startOrderCheckout(orderType, publishAfterPack)
        }
        onConfirmMockPayment={() => void checkout.confirmMockPayment()}
        onCancelMockPayment={checkout.cancelMockPayment}
        onCopyLiveUrl={() => void checkout.copyLiveInviteUrl()}
      />
    </>
  );
}
