import { useState } from 'react';
import { GraduationCap, RotateCcw } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext.jsx';
import { TOTAL_LESSONS, computeReadiness, rankFor } from '../lib/scoring.js';
import { focusRing } from '../lib/ui.js';

export default function ReadinessHero() {
  const { progress, resetProgress, notify } = useAcademy();
  const [confirming, setConfirming] = useState(false);
  const readiness = computeReadiness(progress.completedLessons.length, progress.xp);

  return (
    <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 p-5 shadow-xl sm:p-6">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            Target: Official Grade 9 Brevet certificate
          </p>
          <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
            Welcome back, Hussein! Build your Grade 9 English step by step.
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Progress from phonics and sentence basics up to the Brevet’s passive voice, reported speech, reading
            analysis and four-paragraph essays.
          </p>
        </div>

        <div className="min-w-[280px] space-y-3 rounded-2xl border border-slate-800 bg-slate-950/90 p-4 sm:min-w-[320px] sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Brevet readiness</p>
              <p className="text-base font-bold text-emerald-400">{rankFor(readiness)}</p>
            </div>
            <span className="text-2xl font-extrabold text-white">{readiness}%</span>
          </div>
          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-label="Brevet readiness"
            aria-valuenow={readiness}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
              style={{ width: `${readiness}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Lessons: <strong className="text-white">{progress.completedLessons.length}</strong>/{TOTAL_LESSONS}
            </span>
            {confirming ? (
              <span className="flex items-center gap-2">
                <span className="text-rose-300">Erase all progress?</span>
                <button
                  type="button"
                  className={`font-bold text-rose-400 hover:text-rose-300 ${focusRing}`}
                  onClick={() => {
                    resetProgress();
                    setConfirming(false);
                    notify('Progress reset. Fresh start!');
                  }}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={`font-bold text-slate-300 hover:text-white ${focusRing}`}
                  onClick={() => setConfirming(false)}
                >
                  No
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className={`flex items-center gap-1 text-slate-500 transition hover:text-rose-400 ${focusRing}`}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
