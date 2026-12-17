import { useCallback, useState } from 'react';
import { apiFetch } from '@/lib/apiClient';
import { validateRsvpPayload } from '@/lib/invite/rsvpValidation';
import type { RsvpStatus, WeddingEventRecord } from '@/types/invitation';

export type InviteRenderMode = 'live' | 'preview' | 'demo';

export interface UseRsvpFormOptions {
  invitationId: string;
  defaultGuestName?: string | null;
  events: WeddingEventRecord[];
  mode: InviteRenderMode;
}

export interface UseRsvpFormReturn {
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
  handleSubmit: () => Promise<void>;
  resetSubmission: () => void;
}

/**
 * Manages RSVP form state, ?to= pre-fill, decline field hiding, validation, and POST /api/rsvp submission.
 */
export function useRsvpForm({
  invitationId,
  defaultGuestName,
  events,
  mode,
}: UseRsvpFormOptions): UseRsvpFormReturn {
  const [guestName, setGuestNameState] = useState(defaultGuestName ?? '');
  const [status, setStatusState] = useState<RsvpStatus>('attending');
  const [adultsCount, setAdultsCount] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [attendingEventIds, setAttendingEventIds] = useState<string[]>(() =>
    events.map((evt) => evt.id)
  );
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const setGuestName = useCallback((value: string) => {
    setGuestNameState(value);
    setFieldErrors((prev) => {
      if (!prev.guestName) return prev;
      const next = { ...prev };
      delete next.guestName;
      return next;
    });
  }, []);

  const setStatus = useCallback((nextStatus: RsvpStatus) => {
    setStatusState(nextStatus);
    setSubmitError(null);
    setFieldErrors({});
  }, []);

  const toggleEventId = useCallback((eventId: string) => {
    setAttendingEventIds((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  }, []);

  const resetSubmission = useCallback(() => {
    setIsSubmitted(false);
    setSubmitError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (mode === 'preview') {
      setSubmitError('RSVP submissions unlock once this invitation is published.');
      return;
    }

    const validation = validateRsvpPayload({
      invitationId,
      guestName,
      status,
      adultsCount,
      childrenCount,
      attendingEventIds,
      message,
    });

    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors);
      setSubmitError(validation.error);
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      if (mode === 'demo') {
        setIsSubmitted(true);
        return;
      }

      const response = await apiFetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
      });

      const body = (await response.json().catch(() => null)) as
        | { error?: string; fieldErrors?: Record<string, string> }
        | null;

      if (!response.ok) {
        if (body?.fieldErrors) {
          setFieldErrors(body.fieldErrors);
        }
        setSubmitError(
          body?.error ?? 'Unable to record your RSVP right now. Please try again.'
        );
        return;
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError('Network error while sending your RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [
    adultsCount,
    attendingEventIds,
    childrenCount,
    guestName,
    invitationId,
    message,
    mode,
    status,
  ]);

  return {
    guestName,
    status,
    adultsCount,
    childrenCount,
    attendingEventIds,
    message,
    fieldErrors,
    submitError,
    isSubmitting,
    isSubmitted,
    setGuestName,
    setStatus,
    setAdultsCount,
    setChildrenCount,
    toggleEventId,
    setMessage,
    handleSubmit,
    resetSubmission,
  };
}
