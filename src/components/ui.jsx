/** Small shared UI primitives used across all views. */
import { cx, focusRing } from '../lib/ui.js';

export function Panel({ as: Tag = 'section', className, children, ...rest }) {
  return (
    <Tag className={cx('rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6', className)} {...rest}>
      {children}
    </Tag>
  );
}

const TONES = {
  emerald: 'bg-emerald-500/15 text-emerald-300',
  cyan: 'bg-cyan-500/15 text-cyan-300',
  amber: 'bg-amber-500/15 text-amber-300',
  rose: 'bg-rose-500/15 text-rose-300',
  violet: 'bg-violet-500/15 text-violet-300',
};

export function Badge({ tone = 'emerald', className, children }) {
  return (
    <span
      className={cx(
        'inline-block rounded-lg px-2.5 py-1 text-xs font-bold uppercase tracking-wide',
        TONES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * Multiple-choice option. `state` is one of: idle | selected | correct | wrong.
 */
export function OptionButton({ state = 'idle', disabled, onClick, className, children }) {
  const styles = {
    idle: 'border-slate-800 bg-slate-950 text-slate-200 hover:border-slate-600',
    selected: 'border-cyan-500 bg-slate-800 text-white',
    correct: 'border-emerald-500 bg-emerald-950/70 font-semibold text-emerald-200',
    wrong: 'border-rose-500 bg-rose-950/70 text-rose-200',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={state === 'selected'}
      className={cx(
        'w-full rounded-xl border p-3.5 text-left text-sm transition disabled:cursor-default',
        styles[state],
        focusRing,
        className
      )}
    >
      {state === 'correct' && <span className="sr-only">Correct answer: </span>}
      {state === 'wrong' && <span className="sr-only">Your answer, incorrect: </span>}
      {children}
    </button>
  );
}

export function Button({ variant = 'primary', className, children, ...rest }) {
  const styles = {
    primary: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
    secondary: 'bg-slate-800 text-slate-100 hover:bg-slate-700',
    accent: 'bg-cyan-500 text-slate-950 hover:bg-cyan-400',
    ghost: 'text-cyan-300 hover:text-cyan-200',
  };
  return (
    <button
      type="button"
      className={cx(
        'inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-40',
        styles[variant],
        focusRing,
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
