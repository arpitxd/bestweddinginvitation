import {
  validateRsvpPayload,
  type RsvpRequestInput,
} from '@/lib/invite/rsvpValidation';
import type { InvitationStatus, RsvpRecord } from '@/types/invitation';

export interface RsvpStore {
  getInvitationStatus: (
    invitationId: string
  ) => Promise<{ id: string; status: InvitationStatus } | null>;
  insertRsvp: (input: RsvpRequestInput) => Promise<RsvpRecord>;
}

export interface RsvpHandlerResponse {
  status: number;
  body:
    | { ok: true; rsvp: RsvpRecord }
    | { ok: false; error: string; fieldErrors?: Record<string, string> };
}

export interface ProcessRsvpOptions {
  allowUnpublishedMock?: boolean;
}

/**
 * Validates and persists an RSVP submission, enforcing published-only access by default.
 */
export async function processRsvpSubmission(
  rawBody: unknown,
  store: RsvpStore,
  options: ProcessRsvpOptions = {}
): Promise<RsvpHandlerResponse> {
  const validation = validateRsvpPayload(rawBody);
  if (!validation.ok) {
    return {
      status: 400,
      body: {
        ok: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const invitation = await store.getInvitationStatus(validation.data.invitationId);
  if (!invitation) {
    return {
      status: 404,
      body: { ok: false, error: 'Invitation not found.' },
    };
  }

  if (invitation.status !== 'published' && !options.allowUnpublishedMock) {
    return {
      status: 403,
      body: {
        ok: false,
        error: 'RSVPs are only accepted for published invitations.',
      },
    };
  }

  const saved = await store.insertRsvp(validation.data);
  return {
    status: 201,
    body: { ok: true, rsvp: saved },
  };
}
