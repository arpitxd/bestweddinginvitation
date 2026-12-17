'use client';

import { motion } from 'framer-motion';
import { MailOpen, Volume2 } from 'lucide-react';
import { InviteGreetingPill } from '@/components/atoms/InviteGreetingPill';
import type { InviteSplashProps } from './types';

export function InviteSplash({
  partner1Name,
  partner2Name,
  formattedDate,
  guestName,
  hasMusic,
  onOpen,
}: InviteSplashProps) {
  return (
    <motion.div
      className="inv-splash"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
    >
      <motion.div
        className="inv-splash__card"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="inv-splash__kicker">Together with our families</p>

        <InviteGreetingPill guestName={guestName} />

        <h1 className="inv-splash__names">
          {partner1Name} &amp; {partner2Name}
        </h1>

        <p className="inv-splash__date">{formattedDate}</p>

        <motion.button
          type="button"
          className="inv-splash__cta"
          whileTap={{ scale: 0.97 }}
          onClick={onOpen}
        >
          <MailOpen className="h-4 w-4" aria-hidden="true" />
          <span>Open Invitation</span>
        </motion.button>

        {hasMusic && (
          <p className="inv-splash__audio-note">
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tap to open with ambient celebration music</span>
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
