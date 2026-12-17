import type { PreviewDeviceMode } from '@/hooks/useInvitationBuilder';
import type { InvitationRecord, WeddingEventRecord } from '@/types/invitation';

export interface BuilderPreviewPaneProps {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
  previewDevice: PreviewDeviceMode;
  onChangeDevice: (device: PreviewDeviceMode) => void;
}
