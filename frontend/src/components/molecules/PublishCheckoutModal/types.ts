import type { PendingMockOrder } from '@/hooks/usePublishCheckout';
import type { TemplateMeta } from '@/templates/shared/types';
import type { InvitationRecord, OrderType } from '@/types/invitation';

export interface PublishCheckoutModalProps {
  isOpen: boolean;
  mode: 'builder' | 'credits_only';
  templateMeta?: TemplateMeta;
  creditsBalance: number;
  isBusy: boolean;
  errorMessage: string | null;
  pendingMockOrder: PendingMockOrder | null;
  publishedInvitation: InvitationRecord | null;
  creditsSuccessMessage: string | null;
  liveInviteUrl: string;
  copiedLiveUrl: boolean;
  onClose: () => void;
  onPublishWithCredit: () => void;
  onSelectPlan: (orderType: OrderType, publishAfterPack?: boolean) => void;
  onConfirmMockPayment: () => void;
  onCancelMockPayment: () => void;
  onCopyLiveUrl: () => void;
}
