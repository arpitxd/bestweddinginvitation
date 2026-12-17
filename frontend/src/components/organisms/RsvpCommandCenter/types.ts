import type { RsvpFilterMode, RsvpSummaryStats } from '@/lib/rsvps/rsvpAnalytics';
import type {
  GuestLinkRecord,
  InvitationRecord,
  RsvpRecord,
  WeddingEventRecord,
} from '@/types/invitation';

export interface RsvpCommandCenterProps {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
  summary: RsvpSummaryStats;
  filteredRsvps: RsvpRecord[];
  filter: RsvpFilterMode;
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
  onChangeFilter: (filter: RsvpFilterMode) => void;
  onExportCsv: () => void;
  onGuestNameChange: (value: string) => void;
  onGuestPhoneChange: (value: string) => void;
  onSaveGuestLink: () => void;
  onCopyUrl: (url: string) => void;
}
