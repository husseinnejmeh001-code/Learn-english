import { Flame, Globe, Zap } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext.jsx';
import { cx, focusRing } from '../lib/ui.js';

export default function Header() {
  const { progress, updateSettings } = useAcademy();
  const { lebaneseBridge, accent } = progress.settings;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-lg font-extrabold text-white shadow-lg shadow-emerald-500/20"
          >
            H9
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">Hussein’s Brevet Academy</h1>
              <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400 sm:inline-block">
                Lebanese CRDP Grade 9
              </span>
            </div>
            <p className="text-xs text-slate-400">Zero to Grade 9 mastery · Grammar, reading &amp; essay writing</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => updateSettings({ lebaneseBridge: !lebaneseBridge })}
            aria-pressed={lebaneseBridge}
            title="Show Arabic, Arabizi and Lebanese/French interference notes"
            className={cx(
              'flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition',
              lebaneseBridge
                ? 'border-emerald-500/40 bg-emerald-950/60 text-emerald-300'
                : 'border-slate-800 bg-slate-900 text-slate-400',
              focusRing
            )}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            Lebanese Bridge: {lebaneseBridge ? 'On' : 'Off'}
          </button>

          <label className="sr-only" htmlFor="accent">
            Pronunciation accent
          </label>
          <select
            id="accent"
            value={accent}
            onChange={(e) => updateSettings({ accent: e.target.value })}
            className={cx(
              'rounded-xl border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-200',
              focusRing
            )}
          >
            <option value="en-US">US English voice</option>
            <option value="en-GB">UK English voice</option>
          </select>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-bold">
            <span className="flex items-center gap-1 text-amber-400" title="Daily study streak">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" /> {progress.streak} day
              {progress.streak === 1 ? '' : 's'}
            </span>
            <span className="text-slate-700" aria-hidden="true">
              |
            </span>
            <span className="flex items-center gap-1 text-emerald-400">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" /> {progress.xp} XP
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
