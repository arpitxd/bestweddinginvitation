'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { PhotoFrame } from '../PhotoFrame';
import type { InviteEnvelopeCardProps } from './types';

export function InviteEnvelopeCard({
  tone = 'maroon-gold',
  coupleNames,
  formattedDate,
  venueName,
  heroPhotoUrl,
  note = 'Together with our families, we joyfully invite you to bless our union.',
}: InviteEnvelopeCardProps) {
  const [isCardLifted, setIsCardLifted] = useState(true);

  return (
    <section
      className={`prim-env-card prim-env-card--${tone}`}
      aria-label="You are invited keepsake card"
    >
      <div className="prim-env-card__layout">
        <div className="prim-env-card__envelope-wrap">
          <motion.div
            className="prim-env-card__letter"
            animate={{ y: isCardLifted ? -14 : 6 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <p className="prim-env-card__eyebrow">You Are Cordially Invited</p>
            <h3 className="prim-env-card__couple">{coupleNames}</h3>
            <p className="prim-env-card__meta">
              {formattedDate}
              {venueName ? ` · ${venueName}` : ''}
            </p>
            <p className="prim-env-card__note">{note}</p>
          </motion.div>

          <div className="prim-env-card__pocket">
            <button
              type="button"
              onClick={() => setIsCardLifted((prev) => !prev)}
              className="prim-env-card__seal-toggle"
              aria-expanded={isCardLifted}
            >
              <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isCardLifted ? 'Tuck Card Into Envelope' : 'Pull Invitation Card'}</span>
            </button>
          </div>
        </div>

        {heroPhotoUrl && (
          <div className="prim-env-card__polaroid">
            <PhotoFrame
              src={heroPhotoUrl}
              alt={`${coupleNames} keepsake portrait`}
              shape="polaroid"
              caption={coupleNames}
            />
          </div>
        )}
      </div>
    </section>
  );
}
