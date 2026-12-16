import { describe, expect, it } from 'vitest';
import { nextStreak, toDayKey } from './streak.js';

describe('toDayKey', () => {
  it('formats a local date', () => expect(toDayKey(new Date(2026, 0, 5))).toBe('2026-01-05'));
});

describe('nextStreak', () => {
  it('starts at 1 on the first visit', () =>
    expect(nextStreak(1, null, '2026-03-01')).toEqual({ streak: 1, lastActiveDay: '2026-03-01' }));
  it('does not change on a same-day visit', () => expect(nextStreak(4, '2026-03-01', '2026-03-01').streak).toBe(4));
  it('extends on the next day, across month boundaries', () => {
    expect(nextStreak(4, '2026-02-28', '2026-03-01')).toEqual({ streak: 5, lastActiveDay: '2026-03-01' });
    expect(nextStreak(2, '2025-12-31', '2026-01-01').streak).toBe(3);
  });
  it('resets after a missed day', () => expect(nextStreak(9, '2026-03-01', '2026-03-03').streak).toBe(1));
});
