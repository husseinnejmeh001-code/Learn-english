import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_PROGRESS, loadProgress, saveProgress } from '../lib/storage.js';
import { nextStreak } from '../lib/streak.js';

/**
 * Persistent learner progress (XP, streak, lessons, settings).
 * XP is granted through reward keys so the same exercise never pays twice.
 */
export function useProgress() {
  const [progress, setProgress] = useState(() => {
    const loaded = loadProgress();
    return { ...loaded, ...nextStreak(loaded.streak, loaded.lastActiveDay) };
  });

  // Mirror of the latest state so `reward` can report what it granted synchronously.
  const latest = useRef(progress);
  useEffect(() => {
    latest.current = progress;
    saveProgress(progress);
  }, [progress]);

  /** Grant XP for `key` up to `amount`; returns the XP actually added. */
  const reward = useCallback((key, amount) => {
    const previous = latest.current.awarded[key] ?? 0;
    const gained = Math.max(0, amount - previous);
    if (!gained) return 0;
    latest.current = { ...latest.current, awarded: { ...latest.current.awarded, [key]: amount } };
    setProgress((p) => ({ ...p, xp: p.xp + gained, awarded: { ...p.awarded, [key]: amount } }));
    return gained;
  }, []);

  const setLessonComplete = useCallback((lessonId, done) => {
    setProgress((p) => {
      const has = p.completedLessons.includes(lessonId);
      if (done === has) return p;
      return {
        ...p,
        completedLessons: done ? [...p.completedLessons, lessonId] : p.completedLessons.filter((id) => id !== lessonId),
      };
    });
  }, []);

  const updateSettings = useCallback((patch) => {
    setProgress((p) => ({ ...p, settings: { ...p.settings, ...patch } }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((p) => ({
      ...DEFAULT_PROGRESS,
      settings: p.settings,
      streak: p.streak,
      lastActiveDay: p.lastActiveDay,
    }));
  }, []);

  return { progress, reward, setLessonComplete, updateSettings, resetProgress };
}
