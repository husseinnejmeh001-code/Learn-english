import { CURRICULUM_STAGES, TRANSITION_BANK } from '../data/index.js';

export const TOTAL_LESSONS = CURRICULUM_STAGES.reduce((acc, stage) => acc + stage.lessons.length, 0);

/** XP needed for the XP component of readiness to max out. */
export const XP_TARGET = 600;

/** Readiness = 60% lesson completion + 40% practice XP, capped at 100. */
export function computeReadiness(completedCount, xp, totalLessons = TOTAL_LESSONS) {
  const lessonWeight = totalLessons ? (completedCount / totalLessons) * 60 : 0;
  const xpWeight = Math.min(40, (Math.max(0, xp) / XP_TARGET) * 40);
  return Math.min(100, Math.round(lessonWeight + xpWeight));
}

export function rankFor(readiness) {
  if (readiness < 20) return 'Stage 1: Zero Foundations';
  if (readiness < 45) return 'Stage 2: Sentence Builder';
  if (readiness < 70) return 'Stage 3: Grade 8 Scholar';
  if (readiness < 90) return 'Stage 4: Brevet Contender';
  return 'Grade 9 Brevet Distinction';
}

/** Sum of points for correctly answered questions. */
export function scoreAnswers(questions, answers) {
  return questions.reduce((sum, q) => sum + (answers[q.id] === q.correctIndex ? (q.points ?? 1) : 0), 0);
}

export function countCorrect(questions, answers) {
  return questions.filter((q) => answers[q.id] === q.correctIndex).length;
}

const CONNECTORS = [
  ...new Set(
    Object.values(TRANSITION_BANK)
      .flat()
      .map((c) => c.toLowerCase().replace(/,/g, '').trim())
  ),
];
export const WEAK_PHRASES = ['very good', 'very bad', 'things', 'stuff', 'a lot of', 'nice', 'big problem'];

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const containsPhrase = (text, phrase) => new RegExp(`\\b${escapeRe(phrase)}\\b`, 'i').test(text);

/**
 * Heuristic rubric for a 4-paragraph Brevet essay (out of 10):
 * structure (4) + length (3) + cohesion (2) + vocabulary precision (1).
 */
export function analyzeEssay(draft) {
  const fullText = [draft.intro, draft.body1, draft.body2, draft.conclusion].join(' ').trim();
  const wordCount = fullText ? fullText.split(/\s+/).filter(Boolean).length : 0;
  const usedConnectors = CONNECTORS.filter((c) => containsPhrase(fullText, c));
  const foundWeakWords = WEAK_PHRASES.filter((w) => containsPhrase(fullText, w));
  const filledParagraphs = [
    draft.intro.trim().length > 15,
    draft.body1.trim().length > 20,
    draft.body2.trim().length > 20,
    draft.conclusion.trim().length > 15,
  ].filter(Boolean).length;

  let estimatedScore = 0;
  if (wordCount > 0) {
    estimatedScore += filledParagraphs;
    estimatedScore += wordCount >= 140 && wordCount <= 230 ? 3 : wordCount >= 80 ? 2 : 1;
    estimatedScore += usedConnectors.length >= 3 ? 2 : usedConnectors.length >= 1 ? 1 : 0;
    estimatedScore += foundWeakWords.length === 0 && wordCount >= 60 ? 1 : 0;
  }
  return { wordCount, usedConnectors, foundWeakWords, filledParagraphs, estimatedScore };
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
