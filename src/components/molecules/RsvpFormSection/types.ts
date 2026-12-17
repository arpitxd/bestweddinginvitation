import type { InviteRenderMode } from '@/hooks/useRsvpForm';
import type { RsvpStatus, WeddingEventRecord } from '@/types/invitation';

export interface RsvpFormSectionProps {
  events: WeddingEventRecord[];
  mode: InviteRenderMode;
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
  onGuestNameChange: (value: string) => void;
  onStatusChange: (status: RsvpStatus) => void;
  onAdultsCountChange: (count: number) => void;
  onChildrenCountChange: (count: number) => void;
  onToggleEvent: (eventId: string) => void;
  onMessageChange: (value: string) => void;
  onSubmit: () => void;
  onReset: () => void;
}
