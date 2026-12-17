'use client';

import { useState } from 'react';
import { Calendar, Clock, Drum, ExternalLink, MapPin } from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import { CountdownSection } from '@/components/molecules/CountdownSection';
import { GalleryLightboxSection } from '@/components/molecules/GalleryLightboxSection';
import { RsvpFormSection } from '@/components/molecules/RsvpFormSection';
import { ShareFooterSection } from '@/components/molecules/ShareFooterSection';
import { StoryVenueSection } from '@/components/molecules/StoryVenueSection';
import { playShubhDholakBeat } from '@/lib/invite/dholakBeat';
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

function resolveCeremonyTone(title: string): 'haldi' | 'mehendi' | 'sangeet' | 'wedding' {
  const lower = title.toLowerCase();
  if (lower.includes('haldi')) return 'haldi';
  if (lower.includes('mehendi') || lower.includes('mehndi')) return 'mehendi';
  if (lower.includes('sangeet') || lower.includes('nalungu')) return 'sangeet';
  return 'wedding';
}

export function TempleLotusTemplate(props: TemplateComponentProps) {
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
  const [beatCount, setBeatCount] = useState(0);

  const handleDholakBeat = () => {
    playShubhDholakBeat();
    setBeatCount((prev) => prev + 1);
  };

  return (
    <TemplateShellChrome
      templateClassName="tpl-temple-lotus"
      props={props}
      customSplash={
        <DoorRevealSplash
          doorStyle="teal-marigold"
          crestIcon="lotus"
          blessingText="|| Subha Muhurtham · Om Sri Ganeshaya Namah ||"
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
        <AmbientParticles kind="marigold-petals" density="medium" />
      )}

      {/* Festive Temple Mandap & Hanging Brass Bells Hero */}
      <header className="tpl-temple-lotus__hero">
        <p className="tpl-temple-lotus__blessing">
          Subha Muhurtham · Temple Lotus Edition
        </p>

        {/* Mandap arch + hanging temple bells SVG */}
        <svg
          viewBox="0 0 420 58"
          className="tpl-temple-lotus__toran"
          aria-hidden="true"
        >
          <path
            d="M12 10 Q110 42 210 14 Q310 42 408 10"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {[56, 134, 286, 364].map((x) => (
            <g key={x} fill="#fbbf24">
              <line x1={x} y1="18" x2={x} y2="33" stroke="#f59e0b" strokeWidth="1.5" />
              <path d={`M${x - 7} 42 L${x + 7} 42 L${x + 4} 33 L${x - 4} 33 Z`} />
              <circle cx={x} cy="44" r="2.2" />
            </g>
          ))}
        </svg>

        <div className="tpl-temple-lotus__hero-card">
          <InviteGreetingPill guestName={guestName} />

          {content.couple.heroPhotoUrl && (
            <div className="tpl-temple-lotus__hero-photo">
              <PhotoFrame
                src={content.couple.heroPhotoUrl}
                alt={`${content.couple.partner2Name} and ${content.couple.partner1Name}`}
                shape="marigold-arch"
              />
            </div>
          )}

          <p className="tpl-temple-lotus__sanskrit">
            Mangalam Bhagavan Vishnu · Subha Vivah
          </p>
          <h1 className="tpl-temple-lotus__names">
            {content.couple.partner2Name} &amp; {content.couple.partner1Name}
          </h1>
          <p className="tpl-temple-lotus__date">{formattedDate}</p>
          {content.venueGuide.mainVenueName && (
            <p className="tpl-temple-lotus__venue">
              {content.venueGuide.mainVenueName}
            </p>
          )}
          {content.couple.hashtag && (
            <p className="tpl-temple-lotus__hashtag">{content.couple.hashtag}</p>
          )}

          <button
            type="button"
            onClick={handleDholakBeat}
            className="tpl-temple-lotus__dholak-btn"
          >
            <Drum className="h-4 w-4" aria-hidden="true" />
            <span>
              {beatCount > 0
                ? `Tap for Shubh Dholak Beat (${beatCount})`
                : 'Tap for Shubh Dholak Beat'}
            </span>
          </button>
        </div>
      </header>

      {/* Couple Under Mango-Leaf Bandanwar Toran */}
      <section className="tpl-temple-lotus__section" aria-label="Couple and families">
        <h2 className="tpl-temple-lotus__heading">With Blessings of Our Elders</h2>

        <div className="tpl-temple-lotus__couple-grid">
          <article className="tpl-temple-lotus__couple-card">
            {content.couple.partner2PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner2PhotoUrl}
                alt={content.couple.partner2Name}
                shape="marigold-arch"
                className="tpl-temple-lotus__avatar"
              />
            )}
            <h3 className="tpl-temple-lotus__person-name">
              {content.couple.partner2Name}
            </h3>
            <p className="tpl-temple-lotus__parents">
              {content.couple.partner2Parents}
            </p>
          </article>

          <article className="tpl-temple-lotus__couple-card">
            {content.couple.partner1PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner1PhotoUrl}
                alt={content.couple.partner1Name}
                shape="marigold-arch"
                className="tpl-temple-lotus__avatar"
              />
            )}
            <h3 className="tpl-temple-lotus__person-name">
              {content.couple.partner1Name}
            </h3>
            <p className="tpl-temple-lotus__parents">
              {content.couple.partner1Parents}
            </p>
          </article>
        </div>

        {(content.story.headline || content.story.message) && (
          <article className="tpl-temple-lotus__story">
            {content.story.headline && (
              <h3 className="tpl-temple-lotus__story-title">
                {content.story.headline}
              </h3>
            )}
            {content.story.message && (
              <p className="tpl-temple-lotus__story-copy">
                {content.story.message}
              </p>
            )}
          </article>
        )}
      </section>

      {/* Shehnai-Crested Save the Date Calendar */}
      <SaveTheDateCalendar
        primaryDateIso={content.primaryDateIso}
        frameStyle="arch-shehnai"
        subtitle="Auspicious Muhurtham Date"
      />

      {/* Color-Coded Ceremony Cards */}
      {sortedEvents.length > 0 && (
        <section
          className="tpl-temple-lotus__section"
          aria-label="Wedding events schedule"
        >
          <h2 className="tpl-temple-lotus__heading">Ceremonies &amp; Utsav</h2>

          <div className="tpl-temple-lotus__events-grid">
            {sortedEvents.map((evt) => {
              const { dateLabel, timeLabel } = formatEventDateTime(evt.start_time);
              const tone = resolveCeremonyTone(evt.title);

              return (
                <article
                  key={evt.id}
                  className={`tpl-temple-lotus__event-card tpl-temple-lotus__event-card--${tone}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="tpl-temple-lotus__event-title">{evt.title}</h3>
                    {evt.subtitle && (
                      <span className="tpl-temple-lotus__event-badge">
                        {evt.subtitle}
                      </span>
                    )}
                  </div>

                  <div className="tpl-temple-lotus__event-meta">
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
                    <p className="tpl-temple-lotus__event-desc">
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
        tone="maroon-gold"
        coupleNames={coupleTitle}
        formattedDate={formattedDate}
        venueName={content.venueGuide.mainVenueName}
        heroPhotoUrl={content.couple.heroPhotoUrl}
      />

      <StoryVenueSection
        embedVideoUrl={embedVideoUrl}
        venueGuide={content.venueGuide}
        livestream={content.livestream}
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

      <div className="relative">
        <RsvpConfettiBurst
          active={rsvp.isSubmitted && rsvp.status === 'attending'}
          palette={['#f59e0b', '#fde047', '#ec4899', '#10b981']}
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

      <OurFamiliesSection families={content.families} couple={content.couple} tone="maroon" />

      {/* Festive Shehnai & Dholak Finale Banner */}
      <div className="tpl-temple-lotus__finale">
        <p className="tpl-temple-lotus__finale-title">
          Shubh Vivah Mangalam · Grace Us With Your Presence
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
