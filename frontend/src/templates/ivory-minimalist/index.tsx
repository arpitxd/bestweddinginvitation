'use client';
/* eslint-disable @next/next/no-img-element */

import { Calendar, Clock, ExternalLink, Heart, MapPin } from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import { GalleryLightboxSection } from '@/components/molecules/GalleryLightboxSection';
import { RsvpFormSection } from '@/components/molecules/RsvpFormSection';
import { ShareFooterSection } from '@/components/molecules/ShareFooterSection';
import { StoryVenueSection } from '@/components/molecules/StoryVenueSection';
import { padCountdownUnit } from '@/lib/invite/countdown';
import { formatEventDateTime } from '@/lib/invite/formatters';
import {
  AmbientParticles,
  EnvelopeSealSplash,
  InviteEnvelopeCard,
  OurFamiliesSection,
  PhotoFrame,
  RsvpConfettiBurst,
  SaveTheDateCalendar,
} from '@/templates/shared/primitives';
import { TemplateShellChrome } from '@/templates/shared/TemplateShellChrome';
import type { TemplateComponentProps } from '@/templates/shared/types';

export function IvoryMinimalistTemplate(props: TemplateComponentProps) {
  const {
    invitation,
    events,
    guestName,
    mode,
    isOpen,
    embeddedPreview,
    formattedDate,
    coupleTitle,
    embedVideoUrl,
    galleryUrls,
    footerText,
    onOpen,
    countdown,
    audio,
    rsvp,
    share,
    lightbox,
  } = props;
  const content = invitation.content_json;
  const p1Initial = content.couple.partner1Name.charAt(0).toUpperCase();
  const p2Initial = content.couple.partner2Name.charAt(0).toUpperCase();
  const sortedEvents = [...events].sort((a, b) => a.sort_order - b.sort_order);

  const countdownUnits = [
    { label: 'Days', value: padCountdownUnit(countdown.days) },
    { label: 'Hours', value: padCountdownUnit(countdown.hours) },
    { label: 'Mins', value: padCountdownUnit(countdown.minutes) },
    { label: 'Secs', value: padCountdownUnit(countdown.seconds) },
  ];

  return (
    <TemplateShellChrome
      templateClassName="tpl-ivory-minimalist tex-linen-botanical"
      props={props}
      customSplash={
        <EnvelopeSealSplash
          envelopeTone="sage-botanical"
          sealText="Together With Our Families"
          partner1Name={content.couple.partner2Name}
          partner2Name={content.couple.partner1Name}
          formattedDate={formattedDate}
          guestName={guestName}
          hasMusic={audio.isAvailable}
          onOpen={onOpen}
        />
      }
    >
      {isOpen && !embeddedPreview && (
        <AmbientParticles kind="soft-hearts" density="low" />
      )}

      {/* Editorial Hero with Full-Bleed Photo + Overlapping Double-Bordered Save-the-Date Card + Integrated Countdown */}
      <header className="tpl-ivory-minimalist__hero">
        <p className="tpl-ivory-minimalist__monogram">
          {p2Initial} &amp; {p1Initial} · Editorial Edition
        </p>

        {content.couple.heroPhotoUrl && (
          <div className="tpl-ivory-minimalist__bleed-wrap">
            <img
              src={content.couple.heroPhotoUrl}
              alt={`${content.couple.partner2Name} and ${content.couple.partner1Name}`}
              className="tpl-ivory-minimalist__bleed-img"
            />
          </div>
        )}

        <div className="tpl-ivory-minimalist__hero-card-outer">
          <div className="tpl-ivory-minimalist__hero-card-inner">
            <svg
              viewBox="0 0 120 44"
              className="tpl-ivory-minimalist__botanical"
              aria-hidden="true"
            >
              <path
                d="M14 34 C34 18, 86 18, 106 34"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <ellipse cx="42" cy="21" rx="8" ry="3.5" transform="rotate(-18 42 21)" fill="currentColor" fillOpacity="0.24" />
              <ellipse cx="60" cy="17" rx="7" ry="3.2" fill="currentColor" fillOpacity="0.34" />
              <ellipse cx="78" cy="21" rx="8" ry="3.5" transform="rotate(18 78 21)" fill="currentColor" fillOpacity="0.24" />
            </svg>

            <InviteGreetingPill guestName={guestName} />

            <p className="tpl-ivory-minimalist__kicker">The Wedding Of</p>
            <h1 className="tpl-ivory-minimalist__names">
              {content.couple.partner2Name} &amp; {content.couple.partner1Name}
            </h1>

            <p className="tpl-ivory-minimalist__date">
              {formattedDate}
              {content.venueGuide.mainVenueName
                ? ` · ${content.venueGuide.mainVenueName}`
                : ''}
            </p>
            {content.couple.hashtag && (
              <p className="tpl-ivory-minimalist__hashtag">
                {content.couple.hashtag}
              </p>
            )}

            <div
              className="tpl-ivory-minimalist__hero-countdown"
              aria-label="Wedding countdown"
            >
              {countdown.isComplete ? (
                <p className="text-xs font-semibold uppercase tracking-widest text-[#4f6354]">
                  Celebrating Today
                </p>
              ) : (
                countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="tpl-ivory-minimalist__countdown-unit"
                  >
                    <span className="tpl-ivory-minimalist__countdown-val">
                      {unit.value}
                    </span>
                    <span className="tpl-ivory-minimalist__countdown-lbl">
                      {unit.label}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Couple & Parents with Organic Blob Silhouettes */}
      <section
        className="tpl-ivory-minimalist__section"
        aria-label="Couple and families"
      >
        <h2 className="tpl-ivory-minimalist__heading">Meet the Couple</h2>

        <div className="tpl-ivory-minimalist__couple-grid">
          <article className="tpl-ivory-minimalist__couple-card">
            {content.couple.partner2PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner2PhotoUrl}
                alt={content.couple.partner2Name}
                shape="organic-blob"
                caption="The Bride"
                className="tpl-ivory-minimalist__blob-photo"
              />
            )}
            <h3 className="tpl-ivory-minimalist__person-name">
              {content.couple.partner2Name}
            </h3>
            <p className="tpl-ivory-minimalist__parents">
              {content.couple.partner2Parents}
            </p>
          </article>

          <article className="tpl-ivory-minimalist__couple-card">
            {content.couple.partner1PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner1PhotoUrl}
                alt={content.couple.partner1Name}
                shape="organic-blob"
                caption="The Groom"
                className="tpl-ivory-minimalist__blob-photo"
              />
            )}
            <h3 className="tpl-ivory-minimalist__person-name">
              {content.couple.partner1Name}
            </h3>
            <p className="tpl-ivory-minimalist__parents">
              {content.couple.partner1Parents}
            </p>
          </article>
        </div>

        {(content.story.headline || content.story.message) && (
          <article className="tpl-ivory-minimalist__story">
            {content.story.headline && (
              <h3 className="tpl-ivory-minimalist__story-title">
                {content.story.headline}
              </h3>
            )}
            {content.story.message && (
              <p className="tpl-ivory-minimalist__story-copy">
                {content.story.message}
              </p>
            )}
          </article>
        )}
      </section>

      <SaveTheDateCalendar
        primaryDateIso={content.primaryDateIso}
        frameStyle="minimal-grid"
        subtitle="Mark Your Calendar"
      />

      {/* Centered Vertical Timeline Schedule */}
      {sortedEvents.length > 0 && (
        <section
          className="tpl-ivory-minimalist__section"
          aria-label="Wedding events schedule"
        >
          <h2 className="tpl-ivory-minimalist__heading">Wedding Weekend Timeline</h2>

          <div className="tpl-ivory-minimalist__timeline">
            {sortedEvents.map((evt) => {
              const { dateLabel, timeLabel } = formatEventDateTime(evt.start_time);

              return (
                <article key={evt.id} className="tpl-ivory-minimalist__timeline-item">
                  <span className="tpl-ivory-minimalist__timeline-node" aria-hidden="true">
                    <Heart className="h-3.5 w-3.5" />
                  </span>

                  <div className="tpl-ivory-minimalist__timeline-card">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="tpl-ivory-minimalist__event-title">
                        {evt.title}
                      </h3>
                      {evt.subtitle && (
                        <span className="tpl-ivory-minimalist__event-tag">
                          {evt.subtitle}
                        </span>
                      )}
                    </div>

                    <div className="tpl-ivory-minimalist__event-meta">
                      <span>
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{dateLabel}</span>
                      </span>
                      {timeLabel && (
                        <span>
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{timeLabel}</span>
                        </span>
                      )}
                      <span>
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {evt.venue_name}
                          {evt.venue_address ? ` · ${evt.venue_address}` : ''}
                        </span>
                      </span>
                    </div>

                    {evt.description && (
                      <p className="tpl-ivory-minimalist__event-desc">
                        {evt.description}
                      </p>
                    )}

                    {evt.maps_url && (
                      <a
                        href={evt.maps_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inv-events__maps-link"
                      >
                        <span>Get Directions</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Sage Linen Keepsake Envelope + Polaroid */}
      <InviteEnvelopeCard
        tone="sage-linen"
        coupleNames={coupleTitle}
        formattedDate={formattedDate}
        venueName={content.venueGuide.mainVenueName}
        heroPhotoUrl={content.couple.heroPhotoUrl}
      />

      <GalleryLightboxSection
        urls={galleryUrls}
        coupleTitle={coupleTitle}
        activeIndex={lightbox.activeIndex}
        onSelectIndex={lightbox.onSelectIndex}
        onClose={lightbox.onClose}
        onPrev={lightbox.onPrev}
        onNext={lightbox.onNext}
      />

      <StoryVenueSection
        embedVideoUrl={embedVideoUrl}
        venueGuide={content.venueGuide}
        livestream={content.livestream}
      />

      <div className="relative">
        <RsvpConfettiBurst
          active={rsvp.isSubmitted && rsvp.status === 'attending'}
          palette={['#4f6354', '#c6a980', '#d98892', '#8fa394']}
        />
        <RsvpFormSection
          events={events}
          mode={mode}
          guestName={rsvp.guestName}
          status={rsvp.status}
          adultsCount={rsvp.adultsCount}
          childrenCount={rsvp.childrenCount}
          attendingEventIds={rsvp.attendingEventIds}
          message={rsvp.message}
          fieldErrors={rsvp.fieldErrors}
          submitError={rsvp.submitError}
          isSubmitting={rsvp.isSubmitting}
          isSubmitted={rsvp.isSubmitted}
          onGuestNameChange={rsvp.setGuestName}
          onStatusChange={rsvp.setStatus}
          onAdultsCountChange={rsvp.setAdultsCount}
          onChildrenCountChange={rsvp.setChildrenCount}
          onToggleEvent={rsvp.toggleEventId}
          onMessageChange={rsvp.setMessage}
          onSubmit={rsvp.handleSubmit}
          onReset={rsvp.resetSubmission}
        />
      </div>

      <OurFamiliesSection families={content.families} couple={content.couple} tone="ivory" />

      <ShareFooterSection
        whatsAppHref={share.whatsAppHref}
        copiedLink={share.copiedLink}
        footerText={footerText}
        onCopyLink={share.onCopyLink}
        onDownloadIcs={share.onDownloadIcs}
      />
    </TemplateShellChrome>
  );
}
