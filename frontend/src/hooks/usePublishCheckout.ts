import { useCallback, useState } from 'react';
import { apiFetch } from '@/lib/apiClient';
import { BRAND } from '@/lib/brand';
import { getSiteUrl } from '@/lib/env';
import { openRazorpayStandardCheckout } from '@/lib/payments/razorpayClient';
import type { InvitationRecord, OrderType } from '@/types/invitation';

export interface PendingMockOrder {
  orderId: string;
  razorpayOrderId: string;
  amountInr: number;
  orderType: OrderType;
  publishAfterPack: boolean;
}

export interface UsePublishCheckoutOptions {
  workspaceId: string;
  invitation?: InvitationRecord;
  initialCreditsBalance: number;
  userEmail?: string | null;
  saveDraftBeforeCheckout?: () => Promise<boolean>;
  onPublished?: (invitation: InvitationRecord, creditsBalance: number) => void;
  onCreditsUpdated?: (creditsBalance: number) => void;
  onUnpublished?: (invitation: InvitationRecord) => void;
}

export function usePublishCheckout({
  workspaceId,
  invitation,
  initialCreditsBalance,
  userEmail,
  saveDraftBeforeCheckout,
  onPublished,
  onCreditsUpdated,
  onUnpublished,
}: UsePublishCheckoutOptions) {
  const invitationId = invitation?.id ?? null;

  const [isOpen, setIsOpen] = useState(false);
  const [creditsBalance, setCreditsBalance] = useState(initialCreditsBalance);
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingMockOrder, setPendingMockOrder] =
    useState<PendingMockOrder | null>(null);
  const [publishedInvitation, setPublishedInvitation] =
    useState<InvitationRecord | null>(
      invitation?.status === 'published' ? invitation : null
    );
  const [creditsSuccessMessage, setCreditsSuccessMessage] = useState<
    string | null
  >(null);
  const [copiedLiveUrl, setCopiedLiveUrl] = useState(false);

  const openModal = useCallback(() => {
    setErrorMessage(null);
    setCreditsSuccessMessage(null);
    setPendingMockOrder(null);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    if (isBusy) return;
    setIsOpen(false);
    setPendingMockOrder(null);
    setErrorMessage(null);
  }, [isBusy]);

  const verifyOrderOnServer = useCallback(
    async (payload: {
      orderId: string;
      razorpayOrderId: string;
      razorpayPaymentId?: string;
      razorpaySignature?: string;
      mockApproved?: boolean;
      publishAfterPack?: boolean;
    }) => {
      const response = await apiFetch(
        '/api/checkout/verify',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
        { includeAuth: true }
      );

      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        invitation?: InvitationRecord | null;
        creditsBalance?: number;
      } | null;

      if (!response.ok || !body?.ok) {
        throw new Error(body?.error ?? 'Payment verification failed.');
      }

      if (typeof body.creditsBalance === 'number') {
        setCreditsBalance(body.creditsBalance);
        onCreditsUpdated?.(body.creditsBalance);
      }

      if (body.invitation) {
        setPublishedInvitation(body.invitation);
        onPublished?.(
          body.invitation,
          body.creditsBalance ?? creditsBalance
        );
      } else {
        setCreditsSuccessMessage(
          `5 Planner Credits added! Balance is now ${body.creditsBalance ?? creditsBalance} credits.`
        );
      }
    },
    [creditsBalance, onCreditsUpdated, onPublished]
  );

  const startOrderCheckout = useCallback(
    async (orderType: OrderType, publishAfterPack = false) => {
      setErrorMessage(null);
      setCreditsSuccessMessage(null);

      if (saveDraftBeforeCheckout) {
        const savedOk = await saveDraftBeforeCheckout();
        if (!savedOk) {
          setErrorMessage(
            'Please resolve draft save or slug errors before starting checkout.'
          );
          return;
        }
      }

      setIsBusy(true);

      try {
        const response = await apiFetch(
          '/api/checkout/create-order',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              workspaceId,
              invitationId,
              orderType,
            }),
          },
          { includeAuth: true }
        );

        const data = (await response.json().catch(() => null)) as {
          ok?: boolean;
          error?: string;
          orderId?: string;
          razorpayOrderId?: string;
          amountPaise?: number;
          amountInr?: number;
          keyId?: string;
          mockMode?: boolean;
          orderType?: OrderType;
        } | null;

        if (!response.ok || !data?.ok || !data.orderId || !data.razorpayOrderId) {
          throw new Error(data?.error ?? 'Could not initiate checkout order.');
        }

        if (data.mockMode) {
          setPendingMockOrder({
            orderId: data.orderId,
            razorpayOrderId: data.razorpayOrderId,
            amountInr: data.amountInr ?? 0,
            orderType,
            publishAfterPack,
          });
          setIsBusy(false);
          return;
        }

        await openRazorpayStandardCheckout({
          keyId: data.keyId ?? '',
          amountPaise: data.amountPaise ?? 0,
          razorpayOrderId: data.razorpayOrderId,
          name: BRAND.name,
          description: `Order: ${orderType}`,
          prefillEmail: userEmail,
          onDismiss: () => setIsBusy(false),
          onSuccess: (rzpPayload) => {
            void verifyOrderOnServer({
              orderId: data.orderId!,
              razorpayOrderId: rzpPayload.razorpay_order_id,
              razorpayPaymentId: rzpPayload.razorpay_payment_id,
              razorpaySignature: rzpPayload.razorpay_signature,
              publishAfterPack,
            })
              .catch((err) => {
                setErrorMessage(
                  err instanceof Error
                    ? err.message
                    : 'Payment verification failed.'
                );
              })
              .finally(() => setIsBusy(false));
          },
        });
      } catch (error) {
        setErrorMessage(
          error instanceof Error ? error.message : 'Unable to start checkout.'
        );
        setIsBusy(false);
      }
    },
    [
      saveDraftBeforeCheckout,
      invitationId,
      userEmail,
      verifyOrderOnServer,
      workspaceId,
    ]
  );

  const confirmMockPayment = useCallback(async () => {
    if (!pendingMockOrder) return;
    setErrorMessage(null);
    setIsBusy(true);

    try {
      await verifyOrderOnServer({
        orderId: pendingMockOrder.orderId,
        razorpayOrderId: pendingMockOrder.razorpayOrderId,
        mockApproved: true,
        publishAfterPack: pendingMockOrder.publishAfterPack,
      });
      setPendingMockOrder(null);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Mock payment verification failed.'
      );
    } finally {
      setIsBusy(false);
    }
  }, [pendingMockOrder, verifyOrderOnServer]);

  const cancelMockPayment = useCallback(() => {
    setPendingMockOrder(null);
  }, []);

  const publishWithCredit = useCallback(async () => {
    if (!invitation) return;
    setErrorMessage(null);

    if (saveDraftBeforeCheckout) {
      const savedOk = await saveDraftBeforeCheckout();
      if (!savedOk) {
        setErrorMessage('Fix draft save or slug errors before publishing.');
        return;
      }
    }

    setIsBusy(true);

    try {
      const response = await apiFetch(
        `/api/invitations/${invitation.id}/publish-with-credit`,
        { method: 'POST' },
        { includeAuth: true }
      );

      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        invitation?: InvitationRecord;
        creditsBalance?: number;
      } | null;

      if (!response.ok || !body?.ok || !body.invitation) {
        throw new Error(body?.error ?? 'Unable to publish using credit.');
      }

      const nextCredits = body.creditsBalance ?? Math.max(0, creditsBalance - 1);
      setCreditsBalance(nextCredits);
      setPublishedInvitation(body.invitation);
      onCreditsUpdated?.(nextCredits);
      onPublished?.(body.invitation, nextCredits);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Credit publish failed.'
      );
    } finally {
      setIsBusy(false);
    }
  }, [
    saveDraftBeforeCheckout,
    creditsBalance,
    invitation,
    onCreditsUpdated,
    onPublished,
  ]);

  const unpublishInvitation = useCallback(async () => {
    if (!invitation) return;
    setErrorMessage(null);
    setIsBusy(true);

    try {
      const response = await apiFetch(
        `/api/invitations/${invitation.id}/unpublish`,
        { method: 'POST' },
        { includeAuth: true }
      );

      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        invitation?: InvitationRecord;
      } | null;

      if (!response.ok || !body?.ok || !body.invitation) {
        throw new Error(body?.error ?? 'Unable to unpublish invitation.');
      }

      setPublishedInvitation(null);
      onUnpublished?.(body.invitation);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to unpublish.'
      );
    } finally {
      setIsBusy(false);
    }
  }, [invitation, onUnpublished]);

  const liveInviteUrl = publishedInvitation
    ? `${getSiteUrl()}/i/${publishedInvitation.slug}`
    : '';

  const copyLiveInviteUrl = useCallback(async () => {
    if (!liveInviteUrl) return;
    try {
      await navigator.clipboard.writeText(liveInviteUrl);
      setCopiedLiveUrl(true);
      window.setTimeout(() => setCopiedLiveUrl(false), 2000);
    } catch {
      setErrorMessage('Clipboard access was denied.');
    }
  }, [liveInviteUrl]);

  return {
    isOpen,
    creditsBalance,
    isBusy,
    errorMessage,
    pendingMockOrder,
    publishedInvitation,
    creditsSuccessMessage,
    liveInviteUrl,
    copiedLiveUrl,
    openModal,
    closeModal,
    startOrderCheckout,
    confirmMockPayment,
    cancelMockPayment,
    publishWithCredit,
    unpublishInvitation,
    copyLiveInviteUrl,
  };
}
