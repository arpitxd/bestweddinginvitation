import { useCallback, useMemo, useState } from 'react';
import { getSiteUrl } from '@/lib/env';
import {
  buildGuestInviteLink,
  buildGuestWhatsAppUrl,
  buildRsvpsCsv,
  computeRsvpSummary,
  filterRsvps,
  type RsvpFilterMode,
} from '@/lib/rsvps/rsvpAnalytics';
import { createGuestLinkRecord } from '@/lib/rsvps/rsvpService';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import type {
  GuestLinkRecord,
  InvitationRecord,
  RsvpRecord,
  WeddingEventRecord,
} from '@/types/invitation';

export interface UseRsvpCommandCenterOptions {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
  initialRsvps: RsvpRecord[];
  initialGuestLinks: GuestLinkRecord[];
}

export function useRsvpCommandCenter({
  invitation,
  events,
  initialRsvps,
  initialGuestLinks,
}: UseRsvpCommandCenterOptions) {
  const [filter, setFilter] = useState<RsvpFilterMode>('all');
  const [guestLinks, setGuestLinks] =
    useState<GuestLinkRecord[]>(initialGuestLinks);
  const [guestNameInput, setGuestNameInput] = useState('');
  const [guestPhoneInput, setGuestPhoneInput] = useState('');
  const [isSavingLink, setIsSavingLink] = useState(false);
  const [linkError, setLinkError] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const summary = useMemo(
    () => computeRsvpSummary(initialRsvps, events),
    [events, initialRsvps]
  );

  const filteredRsvps = useMemo(
    () => filterRsvps(initialRsvps, filter),
    [filter, initialRsvps]
  );

  const coupleTitle = useMemo(() => {
    const { partner1Name, partner2Name } = invitation.content_json.couple;
    return `${partner1Name} & ${partner2Name}`;
  }, [invitation.content_json.couple]);

  const baseUrl = useMemo(() => getSiteUrl(), []);

  const previewGeneratedUrl = useMemo(() => {
    if (!guestNameInput.trim()) return '';
    return buildGuestInviteLink(baseUrl, invitation, guestNameInput);
  }, [baseUrl, guestNameInput, invitation]);

  const previewWhatsAppUrl = useMemo(() => {
    if (!previewGeneratedUrl || !guestNameInput.trim()) return '';
    return buildGuestWhatsAppUrl(coupleTitle, guestNameInput, previewGeneratedUrl);
  }, [coupleTitle, guestNameInput, previewGeneratedUrl]);

  const handleSaveGuestLink = useCallback(async () => {
    const trimmed = guestNameInput.trim();
    if (!trimmed) {
      setLinkError('Enter a guest name to generate and save a link.');
      return;
    }

    setLinkError(null);
    setIsSavingLink(true);

    try {
      const supabase = createBrowserSupabaseClient();
      const created = await createGuestLinkRecord(supabase, {
        invitationId: invitation.id,
        guestName: trimmed,
        phone: guestPhoneInput,
      });

      setGuestLinks((prev) => [created, ...prev]);
      setGuestNameInput('');
      setGuestPhoneInput('');
    } catch (error) {
      setLinkError(
        error instanceof Error ? error.message : 'Unable to save guest link.'
      );
    } finally {
      setIsSavingLink(false);
    }
  }, [guestNameInput, guestPhoneInput, invitation.id]);

  const handleCopyUrl = useCallback(async (url: string) => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      window.setTimeout(() => setCopiedUrl(null), 2000);
    } catch {
      setLinkError('Clipboard access was denied.');
    }
  }, []);

  const handleExportCsv = useCallback(() => {
    const csv = buildRsvpsCsv(initialRsvps, events);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${invitation.slug || 'wedding'}-rsvps.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }, [events, initialRsvps, invitation.slug]);

  return {
    filter,
    summary,
    filteredRsvps,
    guestLinks,
    guestNameInput,
    guestPhoneInput,
    isSavingLink,
    linkError,
    copiedUrl,
    coupleTitle,
    baseUrl,
    previewGeneratedUrl,
    previewWhatsAppUrl,
    setFilter,
    setGuestNameInput,
    setGuestPhoneInput,
    handleSaveGuestLink,
    handleCopyUrl,
    handleExportCsv,
  };
}
