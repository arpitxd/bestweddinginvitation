import type {
  BuilderStep,
  PreviewDeviceMode,
  SaveStatus,
  SlugAvailabilityStatus,
} from '@/hooks/useInvitationBuilder';
import type { MediaCategory } from '@/lib/builder/mediaUpload';
import type {
  FamiliesConfig,
  InvitationContent,
  InvitationRecord,
  TemplateId,
  WeddingEventRecord,
  Workspace,
} from '@/types/invitation';

export interface BuilderWorkspaceProps {
  invitation: InvitationRecord;
  workspace: Workspace;
  step: BuilderStep;
  previewDevice: PreviewDeviceMode;
  slug: string;
  slugStatus: SlugAvailabilityStatus;
  templateId: TemplateId;
  isWhitelabel: boolean;
  content: InvitationContent;
  events: WeddingEventRecord[];
  saveStatus: SaveStatus;
  saveError: string | null;
  uploadingTarget: string | null;
  uploadError: string | null;
  copiedPreview: boolean;
  publishNotice?: string | null;
  onSelectStep: (step: BuilderStep) => void;
  onChangeDevice: (device: PreviewDeviceMode) => void;
  onSelectTemplate: (templateId: TemplateId) => void;
  onSlugChange: (value: string) => void;
  onSaveNow: () => void;
  onConfirmSlugLock?: () => void;
  onCopyPreviewLink: () => void;
  onPublishClick: () => void;
  onUnpublishClick?: () => void;
  onUpdateCouple: <K extends keyof InvitationContent['couple']>(
    field: K,
    value: InvitationContent['couple'][K]
  ) => void;
  onUpdatePrimaryDate: (value: string) => void;
  onUpdateStory: <K extends keyof InvitationContent['story']>(
    field: K,
    value: InvitationContent['story'][K]
  ) => void;
  onUpdateVenue: <K extends keyof InvitationContent['venueGuide']>(
    field: K,
    value: InvitationContent['venueGuide'][K]
  ) => void;
  onUpdateMusic: <K extends keyof InvitationContent['music']>(
    field: K,
    value: InvitationContent['music'][K]
  ) => void;
  onUpdateLivestream: (
    patch: Partial<NonNullable<InvitationContent['livestream']>>
  ) => void;
  onToggleWhitelabel: (enabled: boolean) => void;
  onUpdateCustomFooterText: (text: string) => void;
  onUpdateFamilies?: <K extends keyof FamiliesConfig>(
    field: K,
    lines: FamiliesConfig[K]
  ) => void;
  onPrefillFamilies?: () => void;
  onAddEvent: () => void;
  onUpdateEvent: (eventId: string, patch: Partial<WeddingEventRecord>) => void;
  onRemoveEvent: (eventId: string) => void;
  onMoveEvent: (eventId: string, direction: 'up' | 'down') => void;
  onUploadSinglePhoto: (
    category: Exclude<MediaCategory, 'gallery'>,
    file: File
  ) => void;
  onUploadGalleryPhotos: (files: FileList) => void;
  onRemoveGalleryPhoto: (index: number) => void;
}
