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

export function NikahEmeraldTemplate(props: TemplateComponentProps) {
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
      templateClassName="tpl-nikah-emerald tex-mughal-jali"
      props={props}
      customSplash={
        <DoorRevealSplash
          doorStyle="emerald-gold"
          crestIcon="crescent"
          blessingText="Bismillah · With the Blessings of Allah"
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
        <AmbientParticles kind="gold-sparkles" density="medium" />
      )}

      {/* Geometric Arabesque Arch & Glowing Lantern Hero */}
      <header className="tpl-nikah-emerald__hero">
        <p className="tpl-nikah-emerald__edition">
          Nikah Mubarak · Emerald &amp; Gold Edition
        </p>

        {/* Hanging Moroccan lanterns & crescent 8-point star SVG */}
        <svg
          viewBox="0 0 420 74"
          className="tpl-nikah-emerald__lanterns"
          aria-hidden="true"
        >
          <line x1="78" y1="0" x2="78" y2="28" stroke="#d8b35a" strokeWidth="1.4" />
          <polygon points="78,28 88,42 84,56 72,56 68,42" fill="#d8b35a" fillOpacity="0.28" stroke="#d8b35a" strokeWidth="1.2" />
          <circle cx="78" cy="44" r="3" fill="#fde68a" />

          <line x1="342" y1="0" x2="342" y2="28" stroke="#d8b35a" strokeWidth="1.4" />
          <polygon points="342,28 352,42 348,56 336,56 332,42" fill="#d8b35a" fillOpacity="0.28" stroke="#d8b35a" strokeWidth="1.2" />
          <circle cx="342" cy="44" r="3" fill="#fde68a" />

          <rect x="196" y="18" width="28" height="28" fill="none" stroke="#d8b35a" strokeWidth="1.3" />
          <rect x="196" y="18" width="28" height="28" transform="rotate(45 210 32)" fill="none" stroke="#d8b35a" strokeWidth="1.3" />
          <circle cx="210" cy="32" r="4" fill="#d8b35a" />
        </svg>

        <div className="tpl-nikah-emerald__hero-arch">
          <InviteGreetingPill guestName={guestName} />

          {content.couple.heroPhotoUrl && (
            <div className="tpl-nikah-emerald__hero-photo">
              <PhotoFrame
                src={content.couple.heroPhotoUrl}
                alt={`${content.couple.partner2Name} and ${content.couple.partner1Name}`}
                shape="mughal-arch"
              />
            </div>
          )}

          <p className="tpl-nikah-emerald__kicker">
            In The Name Of Allah, The Most Merciful
          </p>
          <h1 className="tpl-nikah-emerald__names">
            {content.couple.partner2Name} &amp; {content.couple.partner1Name}
          </h1>
          <p className="tpl-nikah-emerald__date">{formattedDate}</p>
          {content.venueGuide.mainVenueName && (
            <p className="tpl-nikah-emerald__venue">
              {content.venueGuide.mainVenueName}
            </p>
          )}
          {content.couple.hashtag && (
            <p className="tpl-nikah-emerald__hashtag">
              {content.couple.hashtag}
            </p>
          )}
        </div>
      </header>

      {/* Couple & Families with Geometric Dividers */}
      <section className="tpl-nikah-emerald__section" aria-label="Couple and families">
        <h2 className="tpl-nikah-emerald__heading">The Blessed Union</h2>

        <div className="tpl-nikah-emerald__couple-grid">
          <article className="tpl-nikah-emerald__couple-card">
            {content.couple.partner2PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner2PhotoUrl}
                alt={content.couple.partner2Name}
                shape="mughal-arch"
                className="tpl-nikah-emerald__avatar"
              />
            )}
            <h3 className="tpl-nikah-emerald__person-name">
              {content.couple.partner2Name}
            </h3>
            <p className="tpl-nikah-emerald__parents">
              {content.couple.partner2Parents}
            </p>
          </article>

          <article className="tpl-nikah-emerald__couple-card">
            {content.couple.partner1PhotoUrl && (
              <PhotoFrame
                src={content.couple.partner1PhotoUrl}
                alt={content.couple.partner1Name}
                shape="mughal-arch"
                className="tpl-nikah-emerald__avatar"
              />
            )}
            <h3 className="tpl-nikah-emerald__person-name">
              {content.couple.partner1Name}
            </h3>
            <p className="tpl-nikah-emerald__parents">
              {content.couple.partner1Parents}
            </p>
          </article>
        </div>

        {(content.story.headline || content.story.message) && (
          <article className="tpl-nikah-emerald__story">
            {content.story.headline && (
              <h3 className="tpl-nikah-emerald__story-title">
                {content.story.headline}
              </h3>
            )}
            {content.story.message && (
              <p className="tpl-nikah-emerald__story-copy">
                {content.story.message}
              </p>
            )}
          </article>
        )}
      </section>

      <SaveTheDateCalendar
        primaryDateIso={content.primaryDateIso}
        frameStyle="oval-pearl"
        subtitle="Nikah & Walima Date"
      />

      {/* Tall Arched Ivory-on-Emerald Ceremony Cards */}
      {sortedEvents.length > 0 && (
        <section
          className="tpl-nikah-emerald__section"
          aria-label="Wedding events schedule"
        >
          <h2 className="tpl-nikah-emerald__heading">Ceremonies &amp; Gatherings</h2>

          <div className="tpl-nikah-emerald__events-grid">
            {sortedEvents.map((evt) => {
              const { dateLabel, timeLabel } = formatEventDateTime(evt.start_time);

              return (
                <article key={evt.id} className="tpl-nikah-emerald__event-arch">
                  <div className="tpl-nikah-emerald__event-card">
                    <h3 className="tpl-nikah-emerald__event-title">
                      {evt.title}
                    </h3>
                    {evt.subtitle && (
                      <span className="tpl-nikah-emerald__event-badge">
                        {evt.subtitle}
                      </span>
                    )}

                    <div className="tpl-nikah-emerald__event-divider" aria-hidden="true" />

                    <div className="tpl-nikah-emerald__event-meta">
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
                      <p className="tpl-nikah-emerald__event-desc">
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

      <InviteEnvelopeCard
        tone="emerald-gold"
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
          palette={['#d8b35a', '#f5e1a4', '#10b981', '#ffffff']}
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

      <OurFamiliesSection families={content.families} couple={content.couple} tone="emerald" />

      {/* Lantern-Lit Courtyard Finale */}
      <div className="tpl-nikah-emerald__finale">
        <p className="tpl-nikah-emerald__finale-quote">
          Barakallahu Lakuma · We Request the Honour of Your Duas &amp; Presence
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
