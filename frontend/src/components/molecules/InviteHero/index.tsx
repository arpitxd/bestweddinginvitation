'use client';
/* eslint-disable @next/next/no-img-element */

import { motion } from 'framer-motion';
import { CalendarDays, MapPin } from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import type { InviteHeroProps } from './types';

export function InviteHero({
  partner1Name,
  partner2Name,
  formattedDate,
  venueName,
  hashtag,
  heroPhotoUrl,
  guestName,
}: InviteHeroProps) {
  return (
    <motion.header
      className="inv-hero"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <InviteGreetingPill guestName={guestName} />

      <div className="inv-hero__frame">
        {heroPhotoUrl && (
          <img
            src={heroPhotoUrl}
            alt={`${partner1Name} and ${partner2Name}`}
            className="inv-hero__media"
          />
        )}

        <div className="inv-hero__content">
          <p className="inv-hero__kicker">The Wedding Celebration Of</p>
          <h2 className="inv-hero__names">
            {partner1Name} &amp; {partner2Name}
          </h2>

          <div className="inv-hero__meta">
            <span className="inv-hero__meta-item">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>{formattedDate}</span>
            </span>
            {venueName && (
              <span className="inv-hero__meta-item">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{venueName}</span>
              </span>
            )}
          </div>

          {hashtag && <p className="inv-hero__hashtag">{hashtag}</p>}
        </div>
      </div>
    </motion.header>
  );
}
