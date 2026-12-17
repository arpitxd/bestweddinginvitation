import { describe, expect, it } from 'vitest';
import { buildWeddingMonthGrid } from './calendarMonth';

describe('buildWeddingMonthGrid', () => {
  it('computes correct weekday offset and highlights wedding date for YYYY-MM-DD', () => {
    // 2026-12-12 is a Saturday -> Dec 1 2026 is Tuesday (index 2)
    const grid = buildWeddingMonthGrid('2026-12-12T17:30:00.000Z');

    expect(grid.monthLabel).toBe('December 2026');
    expect(grid.weddingDay).toBe(12);
    expect(grid.cells.length % 7).toBe(0);

    // First 2 cells should be leading blanks (Sun, Mon), 3rd cell is Dec 1
    expect(grid.cells[0]?.dayNumber).toBeNull();
    expect(grid.cells[1]?.dayNumber).toBeNull();
    expect(grid.cells[2]?.dayNumber).toBe(1);

    const weddingCells = grid.cells.filter((c) => c.isWeddingDay);
    expect(weddingCells).toHaveLength(1);
    expect(weddingCells[0]?.dayNumber).toBe(12);
  });

  it('handles leap year February correctly', () => {
    const grid = buildWeddingMonthGrid('2024-02-29');

    expect(grid.monthLabel).toBe('February 2024');
    const dayCells = grid.cells.filter((c) => c.dayNumber !== null);
    expect(dayCells).toHaveLength(29);
    expect(dayCells[28]?.isWeddingDay).toBe(true);
  });

  it('falls back gracefully on invalid date strings', () => {
    const grid = buildWeddingMonthGrid('not-a-date');
    expect(grid.monthLabel).toBe('December 2026');
    expect(grid.weddingDay).toBe(12);
  });
});
