'use client';

import type { OurFamiliesSectionProps } from './types';

function cleanLines(lines: string[] | undefined): string[] {
  return (lines ?? []).map((line) => line.trim()).filter(Boolean);
}

export function OurFamiliesSection({
  families,
  tone = 'ivory',
}: OurFamiliesSectionProps) {
  const bestCompliments = cleanLines(families?.bestComplimentsFrom);
  const warmRegards = cleanLines(families?.warmRegards);
  const invitingWithPleasure = cleanLines(families?.invitingWithPleasure);

  if (
    bestCompliments.length === 0 &&
    warmRegards.length === 0 &&
    invitingWithPleasure.length === 0
  ) {
    return null;
  }

  const groups = [
    { label: 'Best Compliments From', lines: bestCompliments },
    { label: 'Warm Regards', lines: warmRegards },
    { label: 'Inviting With Great Pleasure', lines: invitingWithPleasure },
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
