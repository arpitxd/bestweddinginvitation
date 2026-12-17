import type {
  InvitationRecord,
  RsvpRecord,
  WeddingEventRecord,
} from '@/types/invitation';

export type RsvpFilterMode = 'all' | 'attending' | 'declined';

export interface EventHeadcountBreakdown {
  eventId: string;
  title: string;
  responseCount: number;
  guestCount: number;
}

export interface RsvpSummaryStats {
  totalResponses: number;
  attendingResponses: number;
  declinedResponses: number;
  confirmedAdults: number;
  confirmedChildren: number;
  totalConfirmedHeadcount: number;
  eventBreakdown: EventHeadcountBreakdown[];
}

export function computeRsvpSummary(
  rsvps: RsvpRecord[],
  events: WeddingEventRecord[]
): RsvpSummaryStats {
  let attendingResponses = 0;
  let declinedResponses = 0;
  let confirmedAdults = 0;
  let confirmedChildren = 0;

  const eventTotals = new Map<string, { responseCount: number; guestCount: number }>();
  events.forEach((evt) => {
    eventTotals.set(evt.id, { responseCount: 0, guestCount: 0 });
  });

  for (const rsvp of rsvps) {
    if (rsvp.status === 'attending') {
      attendingResponses += 1;
      confirmedAdults += rsvp.adults_count;
      confirmedChildren += rsvp.children_count;
      const partySize = rsvp.adults_count + rsvp.children_count;

      for (const eventId of rsvp.attending_event_ids ?? []) {
        const current = eventTotals.get(eventId);
        if (current) {
          current.responseCount += 1;
          current.guestCount += partySize;
        }
      }
    } else {
      declinedResponses += 1;
    }
  }

  const sortedEvents = [...events].sort((a, b) => a.sort_order - b.sort_order);

  return {
    totalResponses: rsvps.length,
    attendingResponses,
    declinedResponses,
    confirmedAdults,
    confirmedChildren,
    totalConfirmedHeadcount: confirmedAdults + confirmedChildren,
    eventBreakdown: sortedEvents.map((evt) => {
      const counts = eventTotals.get(evt.id) ?? { responseCount: 0, guestCount: 0 };
      return {
        eventId: evt.id,
        title: evt.title,
        responseCount: counts.responseCount,
        guestCount: counts.guestCount,
      };
    }),
  };
}

export function filterRsvps(
  rsvps: RsvpRecord[],
  filter: RsvpFilterMode
): RsvpRecord[] {
  if (filter === 'all') {
    return rsvps;
  }
  return rsvps.filter((rsvp) => rsvp.status === filter);
}

/**
 * Escapes a single CSV cell per RFC 4180 and neutralizes spreadsheet formula prefixes.
 */
export function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) {
    return '';
  }

  let text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }

  return text;
}

export function buildRsvpsCsv(
  rsvps: RsvpRecord[],
  events: WeddingEventRecord[]
): string {
  const eventTitleById = new Map(events.map((evt) => [evt.id, evt.title]));
  const headers = [
    'Guest Name',
    'Status',
    'Adults',
    'Children',
    'Total Party',
    'Attending Events',
    'Message',
    'Submitted At',
  ];

  const rows = rsvps.map((rsvp) => {
    const eventNames = (rsvp.attending_event_ids ?? [])
      .map((id) => eventTitleById.get(id) ?? id)
      .join('; ');
    const totalParty =
      rsvp.status === 'attending' ? rsvp.adults_count + rsvp.children_count : 0;

    return [
      escapeCsvCell(rsvp.guest_name),
      escapeCsvCell(rsvp.status),
      escapeCsvCell(rsvp.adults_count),
      escapeCsvCell(rsvp.children_count),
      escapeCsvCell(totalParty),
      escapeCsvCell(eventNames),
      escapeCsvCell(rsvp.message ?? ''),
      escapeCsvCell(rsvp.created_at),
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\r\n');
}

export function buildGuestInviteLink(
  baseUrl: string,
  invitation: Pick<InvitationRecord, 'id' | 'slug' | 'status'>,
  guestName: string
): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanGuest = guestName.trim();
  const path =
    invitation.status === 'published'
      ? `/i/${invitation.slug}`
      : `/preview/${invitation.id}`;

  return `${cleanBase}${path}?to=${encodeURIComponent(cleanGuest)}`;
}

export function buildGuestWhatsAppUrl(
  coupleTitle: string,
  guestName: string,
  inviteUrl: string
): string {
  const cleanName = guestName.trim();
  const message = `Namaste ${cleanName}! You are warmly invited to celebrate the wedding of ${coupleTitle}. View your personalized invitation & RSVP here: ${inviteUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function generateGuestToken(): string {
  return Math.random().toString(36).slice(2, 10);
}
