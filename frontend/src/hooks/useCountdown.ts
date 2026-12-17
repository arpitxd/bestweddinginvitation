import { useEffect, useState } from 'react';
import { computeCountdownParts, type CountdownParts } from '@/lib/invite/countdown';

const INITIAL_COUNTDOWN: CountdownParts = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isComplete: false,
};

/**
 * Live countdown hook updating every second toward the primary wedding date.
 * Defers Date.now() evaluation to client effect so SSR/prerendering remains deterministic.
 */
export function useCountdown(targetIso: string): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>(INITIAL_COUNTDOWN);

  useEffect(() => {
    const sync = () => {
      setParts(computeCountdownParts(targetIso));
    };

    const initialTimer = window.setTimeout(sync, 0);
    const intervalId = window.setInterval(sync, 1000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(intervalId);
    };
  }, [targetIso]);

  return parts;
}
