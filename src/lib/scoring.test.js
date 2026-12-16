import { describe, expect, it } from 'vitest';
import {
  analyzeEssay,
  computeReadiness,
  countCorrect,
  formatTime,
  rankFor,
  scoreAnswers,
  XP_TARGET,
} from './scoring.js';

describe('computeReadiness', () => {
  it('is 0 for a brand-new learner', () => expect(computeReadiness(0, 0, 10)).toBe(0));
  it('weights lessons at 60% and XP at 40%', () => {
    expect(computeReadiness(10, 0, 10)).toBe(60);
    expect(computeReadiness(0, XP_TARGET, 10)).toBe(40);
    expect(computeReadiness(5, XP_TARGET / 2, 10)).toBe(50);
  });
  it('caps XP contribution and the total at 100', () => expect(computeReadiness(10, XP_TARGET * 5, 10)).toBe(100));
  it('handles zero lessons safely', () => expect(computeReadiness(0, 0, 0)).toBe(0));
});

describe('rankFor', () => {
  it('maps readiness bands to ranks', () => {
    expect(rankFor(0)).toMatch(/Zero/);
    expect(rankFor(50)).toMatch(/Grade 8/);
    expect(rankFor(95)).toMatch(/Distinction/);
  });
});

describe('scoreAnswers / countCorrect', () => {
  const qs = [
    { id: 'a', correctIndex: 1, points: 20 },
    { id: 'b', correctIndex: 0, points: 30 },
    { id: 'c', correctIndex: 2 },
  ];
  it('sums points of correct answers, defaulting to 1', () => {
    expect(scoreAnswers(qs, { a: 1, b: 1, c: 2 })).toBe(21);
    expect(scoreAnswers(qs, {})).toBe(0);
  });
  it('counts correct answers', () => expect(countCorrect(qs, { a: 1, b: 0, c: 0 })).toBe(2));
});

describe('analyzeEssay', () => {
  const empty = { intro: '', body1: '', body2: '', conclusion: '' };
  it('scores an empty draft as zero', () => {
    expect(analyzeEssay(empty)).toMatchObject({ wordCount: 0, estimatedScore: 0, filledParagraphs: 0 });
  });
  it('detects connectors and weak words on word boundaries', () => {
    const r = analyzeEssay({ ...empty, intro: 'Furthermore, technology is nice. Something happened.' });
    expect(r.usedConnectors).toContain('furthermore');
    expect(r.foundWeakWords).toEqual(['nice']);
    // "things" must not match inside "Something"
    expect(r.foundWeakWords).not.toContain('things');
  });
  it('rewards a complete, well-connected essay', () => {
    const para = (lead) => `${lead} ${'students benefit greatly from practical learning at school '.repeat(5)}`;
    const r = analyzeEssay({
      intro: para('To begin with,'),
      body1: para('First and foremost,'),
      body2: para('Furthermore,'),
      conclusion: para('In conclusion,'),
    });
    expect(r.filledParagraphs).toBe(4);
    expect(r.wordCount).toBeGreaterThanOrEqual(140);
    expect(r.estimatedScore).toBe(10);
  });
});

describe('formatTime', () => {
  it('formats mm:ss', () => {
    expect(formatTime(600)).toBe('10:00');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(-3)).toBe('0:00');
  });
});
