'use client';

import { Calendar, Clock, ExternalLink, MapPin, Plane } from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import { CountdownSection } from '@/components/molecules/CountdownSection';
import { GalleryLightboxSection } from '@/components/molecules/GalleryLightboxSection';
import { RsvpFormSection } from '@/components/molecules/RsvpFormSection';
import { ShareFooterSection } from '@/components/molecules/ShareFooterSection';
import { StoryVenueSection } from '@/components/molecules/StoryVenueSection';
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

export function CoastalBreezeTemplate(props: TemplateComponentProps) {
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
  const sortedEvents = [...events].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <TemplateShellChrome
      templateClassName="tpl-coastal-breeze"
      props={props}
      customSplash={
        <EnvelopeSealSplash
          envelopeTone="champagne-lace"
          sealText="Grace, Joy & Sea Breeze"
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

      {/* Coastal Wooden Floral Arch Hero */}
      <header className="tpl-coastal-breeze__hero">
        <p className="tpl-coastal-breeze__edition">
          Coastal Breeze · Destination Edition
        </p>

        <div className="tpl-coastal-breeze__arch-stage">
          {/* Wooden wedding arbor + blush roses SVG */}
          <svg
            viewBox="0 0 380 86"
            className="tpl-coastal-breeze__wood-arch"
            aria-hidden="true"
          >
            <path
              d="M28 84 V28 L190 12 L352 28 V84"
              fill="none"
              stroke="#8f6239"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="88" cy="24" r="9" fill="#f2b5b0" />
            <circle cx="104" cy="18" r="6" fill="#709485" />
            <circle cx="190" cy="14" r="10" fill="#eab5a8" />
            <circle cx="276" cy="18" r="6" fill="#709485" />
            <circle cx="292" cy="24" r="9" fill="#f2b5b0" />
          </svg>

          <div className="tpl-coastal-breeze__hero-card">
            <InviteGreetingPill guestName={guestName} />

            {content.couple.heroPhotoUrl && (
              <div className="tpl-coastal-breeze__hero-photo">
                <PhotoFrame
                  src={content.couple.heroPhotoUrl}
                  alt={`${content.couple.partner2Name} and ${content.couple.partner1Name}`}
                  shape="oval-pearl"
                />
              </div>
            )}

            <p className="tpl-coastal-breeze__kicker">Together By The Sea</p>
            <h1 className="tpl-coastal-breeze__names">
              {content.couple.partner2Name} &amp; {content.couple.partner1Name}
            </h1>
            <p className="tpl-coastal-breeze__date">{formattedDate}</p>
            {content.venueGuide.mainVenueName && (
              <p className="tpl-coastal-breeze__venue">
                {content.venueGuide.mainVenueName}
              </p>
            )}
            {content.couple.hashtag && (
              <p className="tpl-coastal-breeze__hashtag">
                {content.couple.hashtag}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Sheer Draped Curtain SVG Framed Couple Section */}
      <section
        className="tpl-coastal-breeze__section tpl-coastal-breeze__couple-wrap"
        aria-label="Couple and families"
      >
        <svg
          viewBox="0 0 640 42"
          className="tpl-coastal-breeze__drapes"
          aria-hidden="true"
        >
          <path
            d="M0 0 Q160 40 320 12 Q480 40 640 0"
            fill="rgba(223, 211, 195, 0.35)"
            stroke="#c4a47c"
            strokeWidth="1.2"
          />
        </svg>

        <h2 className="tpl-coastal-breeze__heading">The Bride &amp; Groom</h2>

        <div className="tpl-coastal-breeze__couple-grid">
          <article className="tpl-coastal-breeze__couple-card tex-handmade-paper">
            {content.couple.partner2PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner2PhotoUrl}
                alt={content.couple.partner2Name}
                shape="oval-pearl"
                className="tpl-coastal-breeze__avatar"
              />
            )}
            <h3 className="tpl-coastal-breeze__person-name">
              {content.couple.partner2Name}
            </h3>
            <p className="tpl-coastal-breeze__parents">
              {content.couple.partner2Parents}
            </p>
          </article>

          <article className="tpl-coastal-breeze__couple-card tex-handmade-paper">
            {content.couple.partner1PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner1PhotoUrl}
                alt={content.couple.partner1Name}
                shape="oval-pearl"
                className="tpl-coastal-breeze__avatar"
              />
            )}
            <h3 className="tpl-coastal-breeze__person-name">
              {content.couple.partner1Name}
            </h3>
            <p className="tpl-coastal-breeze__parents">
              {content.couple.partner1Parents}
            </p>
          </article>
        </div>

        {(content.story.headline || content.story.message) && (
          <article className="tpl-coastal-breeze__story tex-handmade-paper">
            {content.story.headline && (
              <h3 className="tpl-coastal-breeze__story-title">
                {content.story.headline}
              </h3>
            )}
            {content.story.message && (
              <p className="tpl-coastal-breeze__story-copy">
                {content.story.message}
              </p>
            )}
          </article>
        )}
      </section>

      {/* Travel & Airport-First Resort Guide Highlight */}
      <section
        className="tpl-coastal-breeze__travel-highlight"
        aria-label="Destination arrival guide"
      >
        <div className="tpl-coastal-breeze__travel-banner tex-handmade-paper">
          <div className="tpl-coastal-breeze__travel-head">
            <Plane className="h-4 w-4 text-[#8f6239]" aria-hidden="true" />
            <span>Airport, Resort Check-In &amp; Coastal Guide</span>
          </div>
          <p className="text-sm font-semibold text-[#223033]">
            {content.venueGuide.mainVenueName}
            {content.venueGuide.address ? ` — ${content.venueGuide.address}` : ''}
          </p>
          {content.venueGuide.travelNotes.length > 0 && (
            <ul className="tpl-coastal-breeze__travel-list">
              {content.venueGuide.travelNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <SaveTheDateCalendar
        primaryDateIso={content.primaryDateIso}
        frameStyle="deckle-floral"
        subtitle="Coastal Weekend"
      />

      {/* Deckle-Edged Handmade Paper Event Cards (3-col Desktop Grid) */}
      {sortedEvents.length > 0 && (
        <section
          className="tpl-coastal-breeze__events-wrap"
          aria-label="Wedding events schedule"
        >
          <h2 className="tpl-coastal-breeze__heading">Order of Celebrations</h2>

          <div className="tpl-coastal-breeze__events-grid">
            {sortedEvents.map((evt) => {
              const { dateLabel, timeLabel } = formatEventDateTime(evt.start_time);

              return (
                <article
                  key={evt.id}
                  className="tpl-coastal-breeze__event-card tex-handmade-paper"
                >
                  <h3 className="tpl-coastal-breeze__event-title">{evt.title}</h3>
                  {evt.subtitle && (
                    <span className="tpl-coastal-breeze__event-sub">
                      {evt.subtitle}
                    </span>
                  )}

                  <div className="tpl-coastal-breeze__event-meta">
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
                    <p className="tpl-coastal-breeze__event-desc">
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
                </article>
              );
            })}
          </div>
        </section>
      )}

      <CountdownSection countdown={countdown} />

      <InviteEnvelopeCard
        tone="taupe-champagne"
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
          palette={['#8f6239', '#5b807e', '#e5b8b0', '#ffffff']}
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

      <OurFamiliesSection families={content.families} couple={content.couple} tone="coastal" />

      {/* Coastal Champagne Footer */}
      <div className="tpl-coastal-breeze__champagne-footer">
        <ShareFooterSection
          whatsAppHref={share.whatsAppHref}
          copiedLink={share.copiedLink}
          footerText={footerText}
          onCopyLink={share.onCopyLink}
          onDownloadIcs={share.onDownloadIcs}
        />
      </div>
    </TemplateShellChrome>
  );
}
