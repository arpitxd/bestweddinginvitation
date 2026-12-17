import type { GuestLinkRecord, InvitationRecord } from '@/types/invitation';

export interface GuestLinkGeneratorProps {
  invitation: InvitationRecord;
  coupleTitle: string;
  baseUrl: string;
  guestNameInput: string;
  guestPhoneInput: string;
  previewGeneratedUrl: string;
  previewWhatsAppUrl: string;
  isSavingLink: boolean;
  linkError: string | null;
  copiedUrl: string | null;
  guestLinks: GuestLinkRecord[];
  onGuestNameChange: (value: string) => void;
  onGuestPhoneChange: (value: string) => void;
  onSaveGuestLink: () => void;
  onCopyUrl: (url: string) => void;
}
