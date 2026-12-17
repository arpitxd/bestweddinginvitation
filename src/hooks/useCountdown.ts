import { useEffect, useState } from 'react';
import { computeCountdownParts, type CountdownParts } from '@/lib/invite/countdown';

/**
 * Live countdown hook updating every second toward the primary wedding date.
 */
export function useCountdown(targetIso: string): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>(() =>
    computeCountdownParts(targetIso)
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setParts(computeCountdownParts(targetIso));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [targetIso]);

  return parts;
}
