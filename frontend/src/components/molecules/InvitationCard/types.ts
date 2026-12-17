import type { InvitationRecord } from '@/types/invitation';

export interface InvitationCardProps {
  invitation: InvitationRecord;
  isCopied: boolean;
  onCopyLink: (invitation: InvitationRecord) => void;
}
