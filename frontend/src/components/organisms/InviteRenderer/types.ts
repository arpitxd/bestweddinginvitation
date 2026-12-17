import type { InviteRenderMode } from '@/hooks/useRsvpForm';
import type { InvitationRecord, WeddingEventRecord } from '@/types/invitation';

export interface InviteRendererProps {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
  guestName?: string | null;
  mode?: InviteRenderMode;
  shareUrl?: string;
  embeddedPreview?: boolean;
}
