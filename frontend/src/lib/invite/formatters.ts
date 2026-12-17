import { BRAND } from '@/lib/brand';
import type { InvitationContent, WeddingEventRecord } from '@/types/invitation';

export function sanitizeGuestName(rawName: string | null | undefined): string | null {
  if (!rawName) {
    return null;
  }

  const cleaned = rawName.replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return null;
  }

  return cleaned.slice(0, 80);
}

export function formatWeddingDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }

  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatEventDateTime(isoString: string): {
  dateLabel: string;
  timeLabel: string;
} {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return { dateLabel: isoString, timeLabel: '' };
  }

  const dateLabel = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);

  const timeLabel = new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  return { dateLabel, timeLabel };
}

/**
 * Extracts a safe embed URL for YouTube or Vimeo links.
 */
export function parseVideoEmbedUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) {
    return null;
  }

  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const videoId =
        parsed.searchParams.get('v') ??
        parsed.pathname.split('/embed/')[1]?.split('/')[0] ??
        parsed.pathname.split('/shorts/')[1]?.split('/')[0];

      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
      }
    }

    if (host === 'youtu.be') {
      const videoId = parsed.pathname.replace('/', '').split('/')[0];
      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
      }
    }

    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const videoId = parsed.pathname.split('/').filter(Boolean).pop();
      if (videoId && /^\d{4,15}$/.test(videoId)) {
        return `https://player.vimeo.com/video/${videoId}`;
      }
    }

    return null;
  } catch {
    return null;
  }
}

export function buildWhatsAppShareUrl(
  coupleTitle: string,
  shareUrl: string
): string {
  const message = `You are warmly invited to the wedding celebrations of ${coupleTitle}! View our invitation & RSVP here: ${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function toIcsUtcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

/**
 * Generates an RFC 5545 `.ics` calendar file payload for the wedding celebration.
 */
export function buildInvitationIcs(
  content: InvitationContent,
  events: WeddingEventRecord[],
  shareUrl?: string
): string {
  const coupleTitle = `${content.couple.partner1Name} & ${content.couple.partner2Name} Wedding`;
  const primaryStart = new Date(content.primaryDateIso);
  const safeStart = Number.isNaN(primaryStart.getTime())
    ? new Date()
    : primaryStart;
  const safeEnd = new Date(safeStart.getTime() + 4 * 60 * 60 * 1000);

  const firstEvent = events[0];
  const location = firstEvent
    ? [firstEvent.venue_name, firstEvent.venue_address].filter(Boolean).join(', ')
    : [content.venueGuide.mainVenueName, content.venueGuide.address]
        .filter(Boolean)
        .join(', ');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:${BRAND.icsProdId}`,
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@${BRAND.domain}`,
    `DTSTAMP:${toIcsUtcStamp(new Date())}`,
    `DTSTART:${toIcsUtcStamp(safeStart)}`,
    `DTEND:${toIcsUtcStamp(safeEnd)}`,
    `SUMMARY:${escapeIcsText(coupleTitle)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(
      [content.story.headline, shareUrl ? `Invitation: ${shareUrl}` : '']
        .filter(Boolean)
        .join(' - ')
    )}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}
