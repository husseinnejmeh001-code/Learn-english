/** Class-name and state helpers shared by UI components. */

export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';

/** Resolve an option's visual state for a question. */
export function optionState({ index, chosen, correctIndex, revealed }) {
  if (revealed) {
    if (index === correctIndex) return 'correct';
    if (index === chosen) return 'wrong';
    return 'idle';
  }
  return index === chosen ? 'selected' : 'idle';
}
