'use client';

import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import type { EnvelopeSealSplashProps } from './types';

export function EnvelopeSealSplash({
  envelopeTone = 'sage-botanical',
  sealText = 'You Are Invited',
  partner1Name,
  partner2Name,
  formattedDate,
  guestName,
  hasMusic,
  onOpen,
}: EnvelopeSealSplashProps) {
  return (
    <motion.div
      className={`prim-env-splash prim-env-splash--${envelopeTone}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      <motion.div
        className="prim-env-splash__envelope"
        initial={{ opacity: 0, scale: 0.95, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.38 }}
      >
        {/* Scalloped lace top edge */}
        <svg
          viewBox="0 0 400 26"
          className="prim-env-splash__scallop"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 26 Q20 2 40 26 T80 26 T120 26 T160 26 T200 26 T240 26 T280 26 T320 26 T360 26 T400 26 L400 26 L0 26 Z"
            fill="currentColor"
          />
        </svg>

        {/* Botanical eucalyptus corner sprig */}
        <svg
          viewBox="0 0 96 96"
          className="prim-env-splash__sprig prim-env-splash__sprig--tl"
          aria-hidden="true"
        >
          <path
            d="M12 82 C24 58, 42 36, 76 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <ellipse cx="28" cy="60" rx="9" ry="4.5" transform="rotate(-35 28 60)" fill="currentColor" fillOpacity="0.28" />
          <ellipse cx="44" cy="44" rx="10" ry="5" transform="rotate(-25 44 44)" fill="currentColor" fillOpacity="0.34" />
          <ellipse cx="62" cy="28" rx="8.5" ry="4.2" transform="rotate(-15 62 28)" fill="currentColor" fillOpacity="0.28" />
        </svg>

        <div className="prim-env-splash__inner">
          <p className="prim-env-splash__kicker">{sealText}</p>

          <InviteGreetingPill guestName={guestName} />

          <h1 className="prim-env-splash__names">
            {partner1Name} &amp; {partner2Name}
          </h1>

          <p className="prim-env-splash__date">{formattedDate}</p>

          <div className="prim-env-splash__seal-wrap">
            <motion.button
              type="button"
              className="prim-env-splash__wax-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpen}
            >
              <span>Open Invitation</span>
            </motion.button>
            <div className="prim-env-splash__tassel" aria-hidden="true" />
          </div>

          {hasMusic && (
            <p className="prim-env-splash__audio-note">
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tap wax seal to unseal with acoustic music</span>
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
