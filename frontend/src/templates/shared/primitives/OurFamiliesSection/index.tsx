'use client';

import { resolveFamiliesContent } from '@/lib/invite/families';
import type { OurFamiliesSectionProps } from './types';

export function OurFamiliesSection({
  families,
  couple,
  tone = 'ivory',
}: OurFamiliesSectionProps) {
  const resolved = resolveFamiliesContent({ families, couple });

  if (!resolved) {
    return null;
  }

  const groups = [
    { label: 'Best Compliments From', lines: resolved.bestComplimentsFrom },
    { label: 'Warm Regards', lines: resolved.warmRegards },
    {
      label: 'Inviting With Great Pleasure',
      lines: resolved.invitingWithPleasure,
    },
  ].filter((group) => group.lines.length > 0);

  return (
    <section
      className={`prim-families prim-families--${tone}`}
      aria-label="Our families"
    >
      <div className="prim-families__inner">
        <p className="prim-families__kicker">With Love &amp; Blessings</p>
        <h2 className="prim-families__heading">Our Families</h2>
        <div className="prim-families__divider" aria-hidden="true">
          <span className="prim-families__line" />
          <span className="prim-families__heart">♥</span>
          <span className="prim-families__line" />
        </div>

        <div className="prim-families__groups">
          {groups.map((group) => (
            <div key={group.label} className="prim-families__group">
              <h3 className="prim-families__group-title">{group.label}</h3>
              {group.lines.map((line, idx) => (
                <p key={`${group.label}-${idx}`} className="prim-families__item">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
