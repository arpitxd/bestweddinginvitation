'use client';

import { Compass, ExternalLink, Radio } from 'lucide-react';
import type { StoryVenueSectionProps } from './types';

export function StoryVenueSection({
  embedVideoUrl,
  venueGuide,
  livestream,
}: StoryVenueSectionProps) {
  return (
    <section className="inv-venue" aria-label="Story video and venue guide">
      {embedVideoUrl && (
        <>
          <h2 className="inv-venue__heading">Our Story Film</h2>
          <div className="inv-venue__video-wrap">
            <iframe
              src={embedVideoUrl}
              title="Couple story video"
              className="inv-venue__iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </>
      )}

      <h2 className="inv-venue__heading">Venue &amp; Travel Guide</h2>

      <article className="inv-venue__card">
        <h3 className="inv-venue__title">
          <Compass className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{venueGuide.mainVenueName}</span>
        </h3>

        <p className="inv-venue__address">{venueGuide.address}</p>

        {venueGuide.travelNotes.length > 0 && (
          <ul className="inv-venue__notes">
            {venueGuide.travelNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        )}

        {venueGuide.mapsUrl && (
          <a
            href={venueGuide.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inv-venue__link"
          >
            <span>Open Main Venue in Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </article>

      {livestream?.enabled && (
        <article className="inv-venue__card">
          <h3 className="inv-venue__title">
            <Radio className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Ceremony Livestream</span>
          </h3>
          {livestream.note && (
            <p className="inv-venue__address">{livestream.note}</p>
          )}
          {livestream.url && (
            <a
              href={livestream.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inv-venue__link"
            >
              <span>Join Livestream</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </article>
      )}
    </section>
  );
}
