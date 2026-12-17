import { describe, expect, it } from 'vitest';
import {
  buildInvitationIcs,
  buildWhatsAppShareUrl,
  parseVideoEmbedUrl,
  sanitizeGuestName,
} from '@/lib/invite/formatters';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';

describe('invite formatters', () => {
  it('sanitizes ?to= guest names safely', () => {
    expect(sanitizeGuestName('  Rahul   Sharma  ')).toBe('Rahul Sharma');
    expect(sanitizeGuestName('   ')).toBeNull();
    expect(sanitizeGuestName(undefined)).toBeNull();
  });

  it('parses YouTube and Vimeo links to privacy-friendly embed URLs', () => {
    expect(parseVideoEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0'
    );
    expect(parseVideoEmbedUrl('https://youtu.be/dQw4w9WgXcQ')).toBe(
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0'
    );
    expect(parseVideoEmbedUrl('https://vimeo.com/123456789')).toBe(
      'https://player.vimeo.com/video/123456789'
    );
    expect(parseVideoEmbedUrl('https://evil.example/video')).toBeNull();
  });

  it('builds WhatsApp share link and valid .ics calendar payload', () => {
    const { invitation, events } = getDemoInvitationBundle('royal-heritage');
    const waUrl = buildWhatsAppShareUrl(
      'Aarav & Meera',
      'https://bestweddinginvitation.com/i/aarav-meera'
    );
    expect(waUrl).toContain('https://wa.me/?text=');
    expect(waUrl).toContain(encodeURIComponent('Aarav & Meera'));

    const ics = buildInvitationIcs(
      invitation.content_json,
      events,
      'https://bestweddinginvitation.com/i/aarav-meera'
    );
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('PRODID:-//BestWeddingInvitation//Digital Invite//EN');
    expect(ics).toContain('SUMMARY:Aarav Singhania & Meera Kapoor Wedding');
    expect(ics).toContain('END:VCALENDAR');
  });
});
