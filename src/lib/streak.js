/** Local calendar date as YYYY-MM-DD. */
export function toDayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function dayDiff(fromKey, toKey) {
  const [y1, m1, d1] = fromKey.split('-').map(Number);
  const [y2, m2, d2] = toKey.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

/**
 * Daily study streak: visiting on consecutive days extends it,
 * missing a day restarts it at 1, same-day visits change nothing.
 */
export function nextStreak(streak, lastActiveDay, today = toDayKey()) {
  if (!lastActiveDay) return { streak: 1, lastActiveDay: today };
  const diff = dayDiff(lastActiveDay, today);
  if (diff <= 0) return { streak: Math.max(1, streak), lastActiveDay };
  if (diff === 1) return { streak: Math.max(1, streak) + 1, lastActiveDay: today };
  return { streak: 1, lastActiveDay: today };
}
