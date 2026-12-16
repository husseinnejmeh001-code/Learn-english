const STORAGE_KEY = 'brevet-academy:progress:v3';
const LEGACY_KEY = 'hussein_brevet_academy_v2';

export const DEFAULT_PROGRESS = {
  xp: 0,
  streak: 1,
  lastActiveDay: null,
  completedLessons: [],
  awarded: {}, // one-time reward keys -> XP granted, prevents XP farming
  settings: { lebaneseBridge: true, accent: 'en-US' },
};

function sanitize(raw) {
  const p = { ...DEFAULT_PROGRESS, settings: { ...DEFAULT_PROGRESS.settings } };
  if (!raw || typeof raw !== 'object') return p;
  if (Number.isFinite(raw.xp) && raw.xp >= 0) p.xp = raw.xp;
  if (Number.isFinite(raw.streak) && raw.streak >= 1) p.streak = raw.streak;
  if (typeof raw.lastActiveDay === 'string') p.lastActiveDay = raw.lastActiveDay;
  if (Array.isArray(raw.completedLessons))
    p.completedLessons = raw.completedLessons.filter((x) => typeof x === 'string');
  if (raw.awarded && typeof raw.awarded === 'object') p.awarded = { ...raw.awarded };
  const s = raw.settings ?? raw; // v2 stored settings at the top level
  if (typeof s.lebaneseBridge === 'boolean') p.settings.lebaneseBridge = s.lebaneseBridge;
  if (s.accent === 'en-US' || s.accent === 'en-GB') p.settings.accent = s.accent;
  return p;
}

export function loadProgress(storage = globalThis.localStorage) {
  try {
    const current = storage?.getItem(STORAGE_KEY);
    if (current) return sanitize(JSON.parse(current));
    const legacy = storage?.getItem(LEGACY_KEY);
    if (legacy) {
      const migrated = sanitize(JSON.parse(legacy));
      // Lessons completed before v3 have already paid out their XP.
      migrated.completedLessons.forEach((id) => (migrated.awarded[`lesson:${id}`] = 30));
      return migrated;
    }
  } catch {
    // Corrupt JSON or storage disabled (private mode): start fresh.
  }
  return sanitize(null);
}

export function saveProgress(progress, storage = globalThis.localStorage) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Quota exceeded or storage disabled: progress stays in memory only.
  }
}
