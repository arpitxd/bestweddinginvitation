'use client';
/* eslint-disable @next/next/no-img-element */

import type { CoupleParentsSectionProps } from './types';

export function CoupleParentsSection({
  couple,
  story,
}: CoupleParentsSectionProps) {
  return (
    <section className="inv-couple" aria-label="Couple and families">
      <h2 className="inv-couple__heading">The Couple &amp; Blessings</h2>

      <div className="inv-couple__grid">
        <article className="inv-couple__card">
          {couple.partner2PhotoUrl && (
            <img
              src={couple.partner2PhotoUrl}
              alt={couple.partner2Name}
              className="inv-couple__avatar"
            />
          )}
          <h3 className="inv-couple__name">{couple.partner2Name}</h3>
          <p className="inv-couple__parents">{couple.partner2Parents}</p>
        </article>

        <article className="inv-couple__card">
          {couple.partner1PhotoUrl && (
            <img
              src={couple.partner1PhotoUrl}
              alt={couple.partner1Name}
              className="inv-couple__avatar"
            />
          )}
          <h3 className="inv-couple__name">{couple.partner1Name}</h3>
          <p className="inv-couple__parents">{couple.partner1Parents}</p>
        </article>
      </div>

      {(story.headline || story.message) && (
        <article className="inv-couple__story">
          {story.headline && (
            <h3 className="inv-couple__story-title">{story.headline}</h3>
          )}
          {story.message && (
            <p className="inv-couple__story-body">{story.message}</p>
          )}
        </article>
      )}
    </section>
  );
}
