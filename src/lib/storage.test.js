import { describe, expect, it } from 'vitest';
import { DEFAULT_PROGRESS, loadProgress, saveProgress } from './storage.js';

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return { getItem: (k) => data[k] ?? null, setItem: (k, v) => (data[k] = String(v)), data };
}

describe('progress storage', () => {
  it('returns defaults when nothing is stored', () => expect(loadProgress(memoryStorage())).toEqual(DEFAULT_PROGRESS));

  it('round-trips saved progress', () => {
    const store = memoryStorage();
    const progress = { ...DEFAULT_PROGRESS, xp: 120, completedLessons: ['l1'], awarded: { 'lesson:l1': 30 } };
    saveProgress(progress, store);
    expect(loadProgress(store)).toEqual(progress);
  });

  it('migrates v2 data and marks old lessons as already rewarded', () => {
    const legacy = { xp: 90, completedLessons: ['l1', 'l2'], lebaneseBridge: false, accent: 'en-GB' };
    const p = loadProgress(memoryStorage({ hussein_brevet_academy_v2: JSON.stringify(legacy) }));
    expect(p.xp).toBe(90);
    expect(p.settings).toEqual({ lebaneseBridge: false, accent: 'en-GB' });
    expect(p.awarded).toEqual({ 'lesson:l1': 30, 'lesson:l2': 30 });
  });

  it('survives corrupt JSON and invalid values', () => {
    expect(loadProgress(memoryStorage({ 'brevet-academy:progress:v3': '{oops' }))).toEqual(DEFAULT_PROGRESS);
    const bad = { xp: -5, streak: 'x', completedLessons: [1, 'ok'], settings: { accent: 'fr-FR' } };
    const p = loadProgress(memoryStorage({ 'brevet-academy:progress:v3': JSON.stringify(bad) }));
    expect(p).toMatchObject({ xp: 0, streak: 1, completedLessons: ['ok'], settings: { accent: 'en-US' } });
  });

  it('does not throw when storage is unavailable', () => {
    const broken = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('full');
      },
    };
    expect(loadProgress(broken)).toEqual(DEFAULT_PROGRESS);
    expect(() => saveProgress(DEFAULT_PROGRESS, broken)).not.toThrow();
  });
});
