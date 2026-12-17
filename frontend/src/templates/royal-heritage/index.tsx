'use client';

import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import { CountdownSection } from '@/components/molecules/CountdownSection';
import { GalleryLightboxSection } from '@/components/molecules/GalleryLightboxSection';
import { RsvpFormSection } from '@/components/molecules/RsvpFormSection';
import { ShareFooterSection } from '@/components/molecules/ShareFooterSection';
import { StoryVenueSection } from '@/components/molecules/StoryVenueSection';
import { formatEventDateTime } from '@/lib/invite/formatters';
import {
  AmbientParticles,
  DoorRevealSplash,
  InviteEnvelopeCard,
  OurFamiliesSection,
  PhotoFrame,
  RsvpConfettiBurst,
  SaveTheDateCalendar,
} from '@/templates/shared/primitives';
import { TemplateShellChrome } from '@/templates/shared/TemplateShellChrome';
import type { TemplateComponentProps } from '@/templates/shared/types';

export function RoyalHeritageTemplate(props: TemplateComponentProps) {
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
      templateClassName="tpl-royal-heritage tex-mughal-jali"
      props={props}
      customSplash={
        <DoorRevealSplash
          doorStyle="royal-wood"
          crestIcon="ganesha"
          blessingText="|| Shree Ganeshay Namah ||"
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
        <AmbientParticles kind="gold-sparkles" density="low" />
      )}

      {/* Palace Dusk Hero */}
      <header className="tpl-royal-heritage__hero">
        <p className="tpl-royal-heritage__crest">Shubh Vivah · Royal Edition</p>

        {/* Flying bird & Rajasthani chhatri dome skyline SVG */}
        <svg
          viewBox="0 0 640 96"
          className="tpl-royal-heritage__skyline"
          aria-hidden="true"
        >
          <path
            d="M110 28 Q118 20 126 28 Q134 20 142 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M500 22 Q506 16 512 22 Q518 16 524 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M0 94 H90 V68 Q106 48 122 68 V94 H210 V58 C236 48 256 30 272 20 C288 30 308 48 334 58 V94 H386 V48 Q404 28 422 48 V94 H520 V64 Q536 44 552 64 V94 H640"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <line x1="272" y1="8" x2="272" y2="20" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="272" cy="7" r="2.2" fill="currentColor" />
        </svg>

        <div className="tpl-royal-heritage__hero-card">
          <InviteGreetingPill guestName={guestName} />

          {content.couple.heroPhotoUrl && (
            <div className="tpl-royal-heritage__hero-photo">
              <PhotoFrame
                src={content.couple.heroPhotoUrl}
                alt={`${content.couple.partner2Name} and ${content.couple.partner1Name}`}
                shape="mughal-arch"
              />
            </div>
          )}

          <p className="tpl-royal-heritage__kicker">Royal Wedding Celebration</p>
          <h1 className="tpl-royal-heritage__names">
            {content.couple.partner2Name} &amp; {content.couple.partner1Name}
          </h1>
          <p className="tpl-royal-heritage__date">{formattedDate}</p>
          {content.venueGuide.mainVenueName && (
            <p className="tpl-royal-heritage__venue">
              {content.venueGuide.mainVenueName}
            </p>
          )}
          {content.couple.hashtag && (
            <p className="tpl-royal-heritage__hashtag">{content.couple.hashtag}</p>
          )}
        </div>
      </header>

      {/* Couple & Parents with Floral Wreath / Pearl Frames */}
      <section className="tpl-royal-heritage__section" aria-label="Couple and families">
        <h2 className="tpl-royal-heritage__heading">The Royal Pair &amp; Families</h2>

        <div className="tpl-royal-heritage__couple-grid">
          <article className="tpl-royal-heritage__arch-card">
            {content.couple.partner2PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner2PhotoUrl}
                alt={content.couple.partner2Name}
                shape="floral-wreath"
                className="tpl-royal-heritage__avatar"
              />
            )}
            <h3 className="tpl-royal-heritage__person-name">
              {content.couple.partner2Name}
            </h3>
            <p className="tpl-royal-heritage__parents">
              {content.couple.partner2Parents}
            </p>
          </article>

          <article className="tpl-royal-heritage__arch-card">
            {content.couple.partner1PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner1PhotoUrl}
                alt={content.couple.partner1Name}
                shape="floral-wreath"
                className="tpl-royal-heritage__avatar"
              />
            )}
            <h3 className="tpl-royal-heritage__person-name">
              {content.couple.partner1Name}
            </h3>
            <p className="tpl-royal-heritage__parents">
              {content.couple.partner1Parents}
            </p>
          </article>
        </div>

        {(content.story.headline || content.story.message) && (
          <article className="tpl-royal-heritage__story-box">
            {content.story.headline && (
              <h3 className="tpl-royal-heritage__story-title">
                {content.story.headline}
              </h3>
            )}
            {content.story.message && (
              <p className="tpl-royal-heritage__story-copy">
                {content.story.message}
              </p>
            )}
          </article>
        )}
      </section>

      {/* Oval Pearl Save-The-Date Calendar */}
      <SaveTheDateCalendar
        primaryDateIso={content.primaryDateIso}
        frameStyle="oval-pearl"
        subtitle="Save The Muhurat"
      />

      {/* Double Gold-Ruled Mughal Arch Event Cards */}
      {sortedEvents.length > 0 && (
        <section
          className="tpl-royal-heritage__section"
          aria-label="Wedding events schedule"
        >
          <h2 className="tpl-royal-heritage__heading">Royal Festivities</h2>

          <div className="tpl-royal-heritage__events-grid">
            {sortedEvents.map((evt) => {
              const { dateLabel, timeLabel } = formatEventDateTime(evt.start_time);

              return (
                <article key={evt.id} className="tpl-royal-heritage__event-arch">
                  <div className="tpl-royal-heritage__event-inner">
                    <h3 className="tpl-royal-heritage__event-title">{evt.title}</h3>
                    {evt.subtitle && (
                      <p className="tpl-royal-heritage__event-sub">{evt.subtitle}</p>
                    )}

                    <div className="tpl-royal-heritage__event-meta">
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
                      <p className="tpl-royal-heritage__event-desc">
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

      {/* Mid-Page Rising Scalloped Envelope + Polaroid */}
      <InviteEnvelopeCard
        tone="maroon-gold"
        coupleNames={coupleTitle}
        formattedDate={formattedDate}
        venueName={content.venueGuide.mainVenueName}
        heroPhotoUrl={content.couple.heroPhotoUrl}
      />

      <CountdownSection countdown={countdown} />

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
          palette={['#d4af37', '#f7d87c', '#9f1239', '#ffffff']}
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

      <OurFamiliesSection families={content.families} couple={content.couple} tone="plum" />

      {/* Day-to-Night Starry Palace Fireworks Finale + Share */}
      <div className="tpl-royal-heritage__finale tex-night-stars">
        <svg
          viewBox="0 0 640 84"
          className="tpl-royal-heritage__fireworks"
          aria-hidden="true"
        >
          <g stroke="#f6d56f" strokeWidth="1.4" strokeLinecap="round">
            <line x1="120" y1="26" x2="120" y2="10" />
            <line x1="120" y1="26" x2="134" y2="16" />
            <line x1="120" y1="26" x2="136" y2="30" />
            <line x1="120" y1="26" x2="106" y2="16" />
            <line x1="120" y1="26" x2="104" y2="30" />
            <line x1="510" y1="30" x2="510" y2="12" />
            <line x1="510" y1="30" x2="526" y2="19" />
            <line x1="510" y1="30" x2="526" y2="36" />
            <line x1="510" y1="30" x2="494" y2="19" />
            <line x1="510" y1="30" x2="494" y2="36" />
          </g>
          <path
            d="M0 84 H150 V58 C178 44 202 26 220 20 C238 26 262 44 290 58 V84 H350 V48 Q380 28 410 48 V84 H640"
            fill="#d4af37"
            fillOpacity="0.16"
          />
        </svg>

        <p className="tpl-royal-heritage__finale-note">
          Under starry skies &amp; palace lights, we await your blessings.
        </p>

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
