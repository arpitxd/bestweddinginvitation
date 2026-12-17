export interface CalendarDayCell {
  key: string;
  dayNumber: number | null;
  isWeddingDay: boolean;
}

export interface WeddingMonthGrid {
  year: number;
  monthIndex: number;
  monthLabel: string;
  weddingDay: number;
  weekdayLabels: readonly string[];
  cells: CalendarDayCell[];
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function parseCalendarDateParts(primaryDateIso: string): {
  year: number;
  monthIndex: number;
  day: number;
} {
  const dateOnlyMatch = primaryDateIso.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const monthIndex = Number(dateOnlyMatch[2]) - 1;
    const day = Number(dateOnlyMatch[3]);
    if (
      year >= 1900 &&
      monthIndex >= 0 &&
      monthIndex <= 11 &&
      day >= 1 &&
      day <= 31
    ) {
      return { year, monthIndex, day };
    }
  }

  const parsed = new Date(primaryDateIso);
  if (!Number.isNaN(parsed.getTime())) {
    return {
      year: parsed.getUTCFullYear(),
      monthIndex: parsed.getUTCMonth(),
      day: parsed.getUTCDate(),
    };
  }

  return { year: 2026, monthIndex: 11, day: 12 };
}

/**
 * Generates a pure Sunday-first month matrix centered on `primaryDateIso`
 * so templates can render an accurate Save-the-Date calendar without timezone drift.
 */
export function buildWeddingMonthGrid(primaryDateIso: string): WeddingMonthGrid {
  const { year, monthIndex, day } = parseCalendarDateParts(primaryDateIso);
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const safeWeddingDay = Math.min(Math.max(1, day), daysInMonth);

  const cells: CalendarDayCell[] = [];

  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push({
      key: `lead-${i}`,
      dayNumber: null,
      isWeddingDay: false,
    });
  }

  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({
      key: `day-${d}`,
      dayNumber: d,
      isWeddingDay: d === safeWeddingDay,
    });
  }

  const trailingCount = (7 - (cells.length % 7)) % 7;
  for (let i = 0; i < trailingCount; i += 1) {
    cells.push({
      key: `trail-${i}`,
      dayNumber: null,
      isWeddingDay: false,
    });
  }

  return {
    year,
    monthIndex,
    monthLabel: `${MONTH_NAMES[monthIndex]} ${year}`,
    weddingDay: safeWeddingDay,
    weekdayLabels: WEEKDAY_LABELS,
    cells,
  };
}
