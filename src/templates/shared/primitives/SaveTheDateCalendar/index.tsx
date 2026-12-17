'use client';

import { buildWeddingMonthGrid } from '@/lib/invite/calendarMonth';
import type { SaveTheDateCalendarProps } from './types';

export function SaveTheDateCalendar({
  primaryDateIso,
  frameStyle = 'oval-pearl',
  subtitle = 'Save The Date',
}: SaveTheDateCalendarProps) {
  const grid = buildWeddingMonthGrid(primaryDateIso);

  return (
    <section
      className={`prim-std-cal prim-std-cal--${frameStyle}`}
      aria-label="Save the date calendar"
    >
      <div className="prim-std-cal__frame">
        {frameStyle === 'arch-shehnai' && (
          <svg
            viewBox="0 0 120 32"
            className="prim-std-cal__shehnai"
            aria-hidden="true"
          >
            <path
              d="M12 24 L48 11 L52 15 L16 27 Z"
              fill="currentColor"
              fillOpacity="0.82"
            />
            <path
              d="M108 24 L72 11 L68 15 L104 27 Z"
              fill="currentColor"
              fillOpacity="0.82"
            />
            <circle cx="60" cy="12" r="4" fill="currentColor" />
          </svg>
        )}

        <p className="prim-std-cal__kicker">{subtitle}</p>
        <h3 className="prim-std-cal__month">{grid.monthLabel}</h3>

        <div className="prim-std-cal__grid" role="grid" aria-label={grid.monthLabel}>
          {grid.weekdayLabels.map((weekday) => (
            <span key={weekday} className="prim-std-cal__weekday" role="columnheader">
              {weekday}
            </span>
          ))}

          {grid.cells.map((cell) => {
            if (cell.dayNumber === null) {
              return (
                <span
                  key={cell.key}
                  className="prim-std-cal__cell prim-std-cal__cell--empty"
                  aria-hidden="true"
                />
              );
            }

            return (
              <span
                key={cell.key}
                role="gridcell"
                aria-selected={cell.isWeddingDay}
                aria-label={
                  cell.isWeddingDay
                    ? `Wedding date ${cell.dayNumber} ${grid.monthLabel}`
                    : String(cell.dayNumber)
                }
                className={`prim-std-cal__cell ${
                  cell.isWeddingDay ? 'prim-std-cal__cell--wedding' : ''
                }`}
              >
                {cell.isWeddingDay && (
                  <svg
                    viewBox="0 0 32 32"
                    className="prim-std-cal__heart"
                    aria-hidden="true"
                  >
                    <path
                      d="M16 27.5C15.3 27 4 19.6 4 11.4C4 7.7 6.9 4.8 10.6 4.8C12.9 4.8 14.9 5.9 16 7.7C17.1 5.9 19.1 4.8 21.4 4.8C25.1 4.8 28 7.7 28 11.4C28 19.6 16.7 27 16 27.5Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                    />
                  </svg>
                )}
                <span className="prim-std-cal__day-num">{cell.dayNumber}</span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
