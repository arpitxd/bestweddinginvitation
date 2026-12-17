'use client';

import { Sparkles } from 'lucide-react';
import type { InviteGreetingPillProps } from './types';

export function InviteGreetingPill({ guestName }: InviteGreetingPillProps) {
  if (!guestName) {
    return null;
  }

  return (
    <p className="inv-greeting-pill" data-testid="personalized-greeting">
      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Warmly inviting {guestName}</span>
    </p>
  );
}
