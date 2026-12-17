'use client';

import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import type { DoorCrestIcon, DoorRevealSplashProps } from './types';

function CrestMotif({
  crestIcon,
  monogramText,
}: {
  crestIcon: DoorCrestIcon;
  monogramText?: string;
}) {
  if (crestIcon === 'monogram') {
    return (
      <span className="prim-door-splash__crest-monogram">
        {monogramText || '♥'}
      </span>
    );
  }

  if (crestIcon === 'crescent') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path
          d="M28 8a14 14 0 1 0 12 21A11.5 11.5 0 1 1 28 8Z"
          fill="currentColor"
        />
        <path
          d="M34 15l1.6 3.4 3.7.5-2.7 2.6.6 3.7-3.2-1.8-3.3 1.8.6-3.7-2.6-2.6 3.7-.5L34 15Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (crestIcon === 'lotus') {
    return (
      <svg viewBox="0 0 64 48" className="h-8 w-10" aria-hidden="true">
        <path
          d="M32 6C27 16 25 25 32 34C39 25 37 16 32 6Z"
          fill="currentColor"
        />
        <path
          d="M21 13C17 22 19 30 29 35C26 26 24 19 21 13Z"
          fill="currentColor"
          fillOpacity="0.82"
        />
        <path
          d="M43 13C47 22 45 30 35 35C38 26 40 19 43 13Z"
          fill="currentColor"
          fillOpacity="0.82"
        />
        <path
          d="M12 22C12 31 18 36 28 37C20 31 16 27 12 22Z"
          fill="currentColor"
          fillOpacity="0.6"
        />
        <path
          d="M52 22C52 31 46 36 36 37C44 31 48 27 52 22Z"
          fill="currentColor"
          fillOpacity="0.6"
        />
        <path
          d="M18 40H46"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Stylized sacred Ganesha / auspicious kalash crest SVG
  return (
    <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden="true">
      <circle
        cx="32"
        cy="32"
        r="27"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="3 3"
      />
      <path
        d="M32 13c-5 0-9 3.6-9 8.2 0 3.2 2 5.9 5 7.2-.8 2.4-2.8 4.4-5.4 5.2 2.4 2.2 6.6 2.8 9.8 1.5 2.4-.9 4.5-.2 4.8 1.8.3 1.9-1.2 3.3-3.4 3.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M23 19c-4.5 1-7.5 4.2-7 7.8.4 2.8 2.6 4.7 5.2 4.7M41 19c4.5 1 7.5 4.2 7 7.8-.4 2.8-2.6 4.7-5.2 4.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="10" r="2.2" fill="currentColor" />
      <path
        d="M22 48c3.5-3.4 16.5-3.4 20 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoorRevealSplash({
  doorStyle = 'royal-wood',
  blessingText = '|| Shree Ganeshay Namah ||',
  crestIcon = 'ganesha',
  monogramText,
  partner1Name,
  partner2Name,
  formattedDate,
  guestName,
  hasMusic,
  onOpen,
}: DoorRevealSplashProps) {
  return (
    <motion.div
      className={`prim-door-splash prim-door-splash--${doorStyle}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
    >
      <div className="prim-door-splash__stage">
        {/* Swinging 3D palace double doors */}
        <motion.div
          className="prim-door-splash__panel prim-door-splash__panel--left"
          initial={{ rotateY: 0 }}
          exit={{ rotateY: -84 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="prim-door-splash__panel-arch" />
          <div className="prim-door-splash__studs">
            <span />
            <span />
            <span />
          </div>
        </motion.div>

        <motion.div
          className="prim-door-splash__panel prim-door-splash__panel--right"
          initial={{ rotateY: 0 }}
          exit={{ rotateY: 84 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="prim-door-splash__panel-arch" />
          <div className="prim-door-splash__studs">
            <span />
            <span />
            <span />
          </div>
        </motion.div>

        {/* Teal-marigold festive garland accent */}
        {doorStyle === 'teal-marigold' && (
          <svg
            viewBox="0 0 420 56"
            className="prim-door-splash__garland"
            aria-hidden="true"
          >
            <path
              d="M0 10 Q105 46 210 14 Q315 46 420 10"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {[36, 84, 134, 286, 336, 384].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="28" r="7" fill="#fb923c" />
                <circle cx={cx} cy="28" r="3.2" fill="#fde047" />
              </g>
            ))}
          </svg>
        )}

        {/* Center medallion card */}
        <motion.div
          className="prim-door-splash__medallion"
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.35 }}
        >
          <div className="prim-door-splash__crest">
            <CrestMotif crestIcon={crestIcon} monogramText={monogramText} />
          </div>

          <p className="prim-door-splash__blessing">{blessingText}</p>

          <InviteGreetingPill guestName={guestName} />

          <h1 className="prim-door-splash__names">
            {partner1Name} <span className="prim-door-splash__amp">&amp;</span>{' '}
            {partner2Name}
          </h1>

          <p className="prim-door-splash__date">{formattedDate}</p>

          <motion.button
            type="button"
            className="prim-door-splash__seal-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpen}
          >
            <span className="prim-door-splash__seal-ring">Open Invitation</span>
          </motion.button>

          {hasMusic && (
            <p className="prim-door-splash__audio-note">
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tap seal to swing open doors with celebration music</span>
            </p>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
