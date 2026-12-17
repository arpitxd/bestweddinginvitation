'use client';

import { useCallback, useMemo, useState } from 'react';
import { useCountdown } from '@/hooks/useCountdown';
import { useImagePreload } from '@/hooks/useImagePreload';
import { useInvitationAudio } from '@/hooks/useInvitationAudio';
import { useRsvpForm } from '@/hooks/useRsvpForm';
import { BRAND } from '@/lib/brand';
import {
  buildInvitationIcs,
  buildWhatsAppShareUrl,
  formatWeddingDate,
  parseVideoEmbedUrl,
  sanitizeGuestName,
} from '@/lib/invite/formatters';
import { getTemplateEntry } from '@/templates/registry';
import type { InviteRendererProps } from './types';

export function InviteRenderer({
  invitation,
  events,
  guestName: rawGuestName,
  mode = 'live',
  shareUrl,
  embeddedPreview = false,
}: InviteRendererProps) {
  const { content_json: content, template_id: templateId } = invitation;
  const guestName = useMemo(
    () => sanitizeGuestName(rawGuestName),
    [rawGuestName]
  );

  const [isOpen, setIsOpen] = useState(embeddedPreview);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const countdown = useCountdown(content.primaryDateIso);
  const {
    audioRef,
    audioSrc,
    isPlaying: isAudioPlaying,
    isAvailable: isAudioAvailable,
    startOnReveal: startAudioOnReveal,
    togglePlayback: toggleAudioPlayback,
  } = useInvitationAudio(content.music.enabled, content.music.trackId);

  const galleryUrls = useMemo(
    () => (content.galleryUrls ?? []).slice(0, 10),
    [content.galleryUrls]
  );

  useImagePreload(galleryUrls, lightboxIndex);

  const rsvp = useRsvpForm({
    invitationId: invitation.id,
    defaultGuestName: guestName,
    events,
    mode,
  });

  const formattedDate = useMemo(
    () => formatWeddingDate(content.primaryDateIso),
    [content.primaryDateIso]
  );

  const embedVideoUrl = useMemo(
    () => parseVideoEmbedUrl(content.story.youtubeUrl),
    [content.story.youtubeUrl]
  );

  const coupleTitle = `${content.couple.partner1Name} & ${content.couple.partner2Name}`;

  const resolvedShareUrl = useMemo(() => {
    if (shareUrl) return shareUrl;
    if (typeof window !== 'undefined') return window.location.href;
    return `/i/${invitation.slug}`;
  }, [invitation.slug, shareUrl]);

  const whatsAppHref = useMemo(
    () => buildWhatsAppShareUrl(coupleTitle, resolvedShareUrl),
    [coupleTitle, resolvedShareUrl]
  );

  const footerText =
    invitation.is_whitelabel && content.branding?.customFooterText
      ? content.branding.customFooterText
      : BRAND.footerCredit;

  const handleOpenInvitation = useCallback(() => {
    startAudioOnReveal();
    setIsOpen(true);
  }, [startAudioOnReveal]);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(resolvedShareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Ignore clipboard permission errors in restricted browsers.
    }
  }, [resolvedShareUrl]);

  const handleDownloadIcs = useCallback(() => {
    const icsContent = buildInvitationIcs(content, events, resolvedShareUrl);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${invitation.slug || 'wedding-invitation'}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, [content, events, invitation.slug, resolvedShareUrl]);

  const handlePrevPhoto = useCallback(() => {
    if (galleryUrls.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + galleryUrls.length) % galleryUrls.length
    );
  }, [galleryUrls.length]);

  const handleNextPhoto = useCallback(() => {
    if (galleryUrls.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % galleryUrls.length
    );
  }, [galleryUrls.length]);

  const { Component: TemplateComponent } = getTemplateEntry(templateId);

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
      />
      <TemplateComponent
        invitation={invitation}
        events={events}
        guestName={guestName}
        mode={mode}
        isOpen={isOpen}
        embeddedPreview={embeddedPreview}
        formattedDate={formattedDate}
        coupleTitle={coupleTitle}
        embedVideoUrl={embedVideoUrl}
        galleryUrls={galleryUrls}
        footerText={footerText}
        onOpen={handleOpenInvitation}
        countdown={countdown}
        audio={{
          isPlaying: isAudioPlaying,
          isAvailable: isAudioAvailable,
          togglePlayback: toggleAudioPlayback,
        }}
        rsvp={{
          guestName: rsvp.guestName,
          status: rsvp.status,
          adultsCount: rsvp.adultsCount,
          childrenCount: rsvp.childrenCount,
          attendingEventIds: rsvp.attendingEventIds,
          message: rsvp.message,
          fieldErrors: rsvp.fieldErrors,
          submitError: rsvp.submitError,
          isSubmitting: rsvp.isSubmitting,
          isSubmitted: rsvp.isSubmitted,
          setGuestName: rsvp.setGuestName,
          setStatus: rsvp.setStatus,
          setAdultsCount: rsvp.setAdultsCount,
          setChildrenCount: rsvp.setChildrenCount,
          toggleEventId: rsvp.toggleEventId,
          setMessage: rsvp.setMessage,
          handleSubmit: rsvp.handleSubmit,
          resetSubmission: rsvp.resetSubmission,
        }}
        share={{
          whatsAppHref,
          copiedLink,
          onCopyLink: handleCopyLink,
          onDownloadIcs: handleDownloadIcs,
        }}
        lightbox={{
          activeIndex: lightboxIndex,
          onSelectIndex: setLightboxIndex,
          onClose: () => setLightboxIndex(null),
          onPrev: handlePrevPhoto,
          onNext: handleNextPhoto,
        }}
      />
    </>
  );
}
