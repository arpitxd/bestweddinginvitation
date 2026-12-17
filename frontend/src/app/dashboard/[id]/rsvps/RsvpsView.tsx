'use client';

import { RsvpCommandCenter } from '@/components/organisms/RsvpCommandCenter';
import { useRsvpCommandCenter } from '@/hooks/useRsvpCommandCenter';
import type {
  GuestLinkRecord,
  InvitationRecord,
  RsvpRecord,
  WeddingEventRecord,
} from '@/types/invitation';

interface RsvpsViewProps {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
  initialRsvps: RsvpRecord[];
  initialGuestLinks: GuestLinkRecord[];
}

export function RsvpsView({
  invitation,
  events,
  initialRsvps,
  initialGuestLinks,
}: RsvpsViewProps) {
  const center = useRsvpCommandCenter({
    invitation,
    events,
    initialRsvps,
    initialGuestLinks,
  });

  return (
    <RsvpCommandCenter
      invitation={invitation}
      events={events}
      summary={center.summary}
      filteredRsvps={center.filteredRsvps}
      filter={center.filter}
      coupleTitle={center.coupleTitle}
      baseUrl={center.baseUrl}
      guestNameInput={center.guestNameInput}
      guestPhoneInput={center.guestPhoneInput}
      previewGeneratedUrl={center.previewGeneratedUrl}
      previewWhatsAppUrl={center.previewWhatsAppUrl}
      isSavingLink={center.isSavingLink}
      linkError={center.linkError}
      copiedUrl={center.copiedUrl}
      guestLinks={center.guestLinks}
      onChangeFilter={center.setFilter}
      onExportCsv={center.handleExportCsv}
      onGuestNameChange={center.setGuestNameInput}
      onGuestPhoneChange={center.setGuestPhoneInput}
      onSaveGuestLink={() => void center.handleSaveGuestLink()}
      onCopyUrl={(url) => void center.handleCopyUrl(url)}
    />
  );
}
