import { describe, expect, it } from 'vitest';
import {
  BREVET_GRAMMAR_DRILLS,
  CURRICULUM_STAGES,
  ESSAY_PROMPTS,
  MOCK_EXAM_QUESTIONS,
  READING_PASSAGES,
} from './index.js';

const questionSets = {
  grammar: BREVET_GRAMMAR_DRILLS,
  reading: READING_PASSAGES.flatMap((p) => p.questions),
  exam: MOCK_EXAM_QUESTIONS,
};

describe('content integrity', () => {
  it.each(Object.entries(questionSets))('%s questions have a valid answer key', (_, questions) => {
    for (const q of questions) {
      expect(q.options.length, q.id).toBeGreaterThanOrEqual(2);
      expect(Number.isInteger(q.correctIndex), q.id).toBe(true);
      expect(q.correctIndex, q.id).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex, q.id).toBeLessThan(q.options.length);
      expect(new Set(q.options).size, `${q.id} has duplicate options`).toBe(q.options.length);
    }
  });

  it('uses unique ids everywhere', () => {
    const ids = [
      ...CURRICULUM_STAGES.map((s) => s.id),
      ...CURRICULUM_STAGES.flatMap((s) => s.lessons.map((l) => l.id)),
      ...READING_PASSAGES.map((p) => p.id),
      ...ESSAY_PROMPTS.map((e) => e.id),
      ...Object.values(questionSets)
        .flat()
        .map((q) => q.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('mock exam totals 100 points', () => {
    expect(MOCK_EXAM_QUESTIONS.reduce((s, q) => s + q.points, 0)).toBe(100);
  });
});
