import type { RsvpStatus } from '@/types/invitation';

export interface RsvpRequestInput {
  invitationId: string;
  guestName: string;
  status: RsvpStatus;
  adultsCount: number;
  childrenCount: number;
  attendingEventIds: string[];
  message?: string;
}

export type RsvpValidationResult =
  | { ok: true; data: RsvpRequestInput }
  | { ok: false; error: string; fieldErrors: Record<string, string> };

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, Math.trunc(value)));
}

/**
 * Validates and normalizes incoming RSVP payloads on both client and server.
 */
export function validateRsvpPayload(raw: unknown): RsvpValidationResult {
  if (!raw || typeof raw !== 'object') {
    return {
      ok: false,
      error: 'Invalid RSVP payload.',
      fieldErrors: {},
    };
  }

  const record = raw as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const invitationId =
    typeof record.invitationId === 'string' ? record.invitationId.trim() : '';
  if (!invitationId) {
    fieldErrors.invitationId = 'Invitation ID is required.';
  }

  const guestName =
    typeof record.guestName === 'string'
      ? record.guestName.replace(/\s+/g, ' ').trim()
      : '';
  if (!guestName) {
    fieldErrors.guestName = 'Please enter your full name.';
  } else if (guestName.length > 120) {
    fieldErrors.guestName = 'Name must be 120 characters or fewer.';
  }

  const status = record.status;
  if (status !== 'attending' && status !== 'declined') {
    fieldErrors.status = 'Please choose whether you are attending or declining.';
  }

  const isAttending = status === 'attending';

  const adultsCount = isAttending
    ? clampInt(record.adultsCount, 0, 20, 1)
    : 0;
  const childrenCount = isAttending
    ? clampInt(record.childrenCount, 0, 20, 0)
    : 0;

  if (isAttending && adultsCount === 0 && childrenCount === 0) {
    fieldErrors.adultsCount = 'Please include at least 1 guest when attending.';
  }

  const rawEventIds = Array.isArray(record.attendingEventIds)
    ? record.attendingEventIds
    : [];
  const attendingEventIds = isAttending
    ? rawEventIds.filter(
        (id): id is string => typeof id === 'string' && id.trim().length > 0
      )
    : [];

  const rawMessage =
    typeof record.message === 'string' ? record.message.trim() : '';
  if (rawMessage.length > 1000) {
    fieldErrors.message = 'Blessings message must be 1000 characters or fewer.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError = Object.values(fieldErrors)[0] ?? 'Invalid RSVP fields.';
    return { ok: false, error: firstError, fieldErrors };
  }

  return {
    ok: true,
    data: {
      invitationId,
      guestName,
      status: status as RsvpStatus,
      adultsCount,
      childrenCount,
      attendingEventIds,
      message: rawMessage || undefined,
    },
  };
}
