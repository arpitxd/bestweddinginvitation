import type { InviteRenderMode } from '@/hooks/useRsvpForm';
import type { CountdownParts } from '@/lib/invite/countdown';
import type {
  InvitationRecord,
  RsvpStatus,
  TemplateId,
  WeddingEventRecord,
} from '@/types/invitation';

export type TemplateCategory =
  | 'royal-palace'
  | 'pan-indian'
  | 'south-indian'
  | 'modern-minimal'
  | 'destination'
  | 'christian'
  | 'sikh'
  | 'nikah';

export type TemplateColorFamily =
  | 'plum-gold'
  | 'ivory-sage'
  | 'maroon-marigold'
  | 'pastel-rose'
  | 'emerald-gold';

export type TemplateFeatureTag =
  | 'music'
  | 'video'
  | 'multi-event'
  | 'livestream'
  | 'whitelabel';

export interface TemplateMeta {
  id: TemplateId;
  label: string;
  tagline: string;
  priceInr: number;
  tierLabel: string;
  creditsRequired: number;
  highlightBadge: string;
  accentHex: string;
  surfaceHex: string;
  backgroundHex: string;
  textHex: string;
  isDark: boolean;
  category: TemplateCategory;
  colorFamily: TemplateColorFamily;
  features: TemplateFeatureTag[];
  tags: string[];
  sortOrder: number;
  previewImageUrl: string;
  isNew?: boolean;
}

export interface TemplateAudioProps {
  isPlaying: boolean;
  isAvailable: boolean;
  togglePlayback: () => void;
}

export interface TemplateRsvpProps {
  guestName: string;
  status: RsvpStatus;
  adultsCount: number;
  childrenCount: number;
  attendingEventIds: string[];
  message: string;
  fieldErrors: Record<string, string>;
  submitError: string | null;
  isSubmitting: boolean;
  isSubmitted: boolean;
  setGuestName: (value: string) => void;
  setStatus: (status: RsvpStatus) => void;
  setAdultsCount: (count: number) => void;
  setChildrenCount: (count: number) => void;
  toggleEventId: (eventId: string) => void;
  setMessage: (value: string) => void;
  handleSubmit: () => void;
  resetSubmission: () => void;
}

export interface TemplateShareProps {
  whatsAppHref: string;
  copiedLink: boolean;
  onCopyLink: () => void;
  onDownloadIcs: () => void;
}

export interface TemplateLightboxProps {
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export interface TemplateComponentProps {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
  guestName: string | null;
  mode: InviteRenderMode;
  isOpen: boolean;
  embeddedPreview: boolean;
  formattedDate: string;
  coupleTitle: string;
  embedVideoUrl: string | null;
  galleryUrls: string[];
  footerText: string;
  onOpen: () => void;
  countdown: CountdownParts;
  audio: TemplateAudioProps;
  rsvp: TemplateRsvpProps;
  share: TemplateShareProps;
  lightbox: TemplateLightboxProps;
}
