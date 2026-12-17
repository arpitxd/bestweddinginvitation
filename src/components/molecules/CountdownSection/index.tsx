'use client';

import { padCountdownUnit } from '@/lib/invite/countdown';
import type { CountdownSectionProps } from './types';

export function CountdownSection({ countdown }: CountdownSectionProps) {
  const units = [
    { label: 'Days', value: padCountdownUnit(countdown.days) },
    { label: 'Hours', value: padCountdownUnit(countdown.hours) },
    { label: 'Minutes', value: padCountdownUnit(countdown.minutes) },
    { label: 'Seconds', value: padCountdownUnit(countdown.seconds) },
  ];

  return (
    <section className="inv-countdown" aria-label="Wedding countdown">
      <h2 className="inv-countdown__heading">Counting Down the Days</h2>

      {countdown.isComplete ? (
        <p className="inv-countdown__complete">
          The celebration is here — we cannot wait to welcome you!
        </p>
      ) : (
        <div className="inv-countdown__grid">
          {units.map((unit) => (
            <div key={unit.label} className="inv-countdown__tile">
              <span className="inv-countdown__value">{unit.value}</span>
              <span className="inv-countdown__label">{unit.label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
