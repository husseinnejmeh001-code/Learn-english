import { useState } from 'react';
import { CheckCircle2, Lightbulb, Volume2 } from 'lucide-react';
import { CURRICULUM_STAGES } from '../data/index.js';
import { useAcademy } from '../context/AcademyContext.jsx';
import { Button, Panel } from '../components/ui.jsx';
import { cx, focusRing } from '../lib/ui.js';

const LESSON_XP = 30;

export default function RoadmapView() {
  const { progress, setLessonComplete, awardXP, speak } = useAcademy();
  const [stageIdx, setStageIdx] = useState(0);
  const stage = CURRICULUM_STAGES[stageIdx];
  const { lebaneseBridge } = progress.settings;
  const isDone = (id) => progress.completedLessons.includes(id);

  const toggleLesson = (lesson) => {
    const done = !isDone(lesson.id);
    setLessonComplete(lesson.id, done);
    if (done) awardXP(`lesson:${lesson.id}`, LESSON_XP, 'Lesson mastered!');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CURRICULUM_STAGES.map((s, idx) => {
          const selected = idx === stageIdx;
          const doneCount = s.lessons.filter((l) => isDone(l.id)).length;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStageIdx(idx)}
              aria-pressed={selected}
              className={cx(
                'rounded-2xl border p-4 text-left transition-all',
                selected
                  ? 'border-emerald-500 bg-slate-900 shadow-lg shadow-emerald-500/10'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700',
                focusRing
              )}
            >
              <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                <span className={selected ? 'text-emerald-400' : 'text-slate-400'}>
                  Stage {s.number} · {s.levelTag}
                </span>
                <span className="text-emerald-400">
                  {doneCount}/{s.lessons.length} done
                </span>
              </div>
              <h3 className="text-base font-bold text-white">{s.title}</h3>
              <p className="mt-1 line-clamp-1 text-xs text-slate-400">{s.subtitle}</p>
            </button>
          );
        })}
      </div>

      <Panel className="space-y-6">
        <div className="space-y-1 border-b border-slate-800 pb-4">
          <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
            Stage {stage.number} ({stage.levelTag})
          </span>
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">{stage.title}</h2>
          <p className="text-sm text-slate-400">{stage.description}</p>
        </div>

        {lebaneseBridge && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/35 p-4">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
            <div className="space-y-1 text-sm">
              <p className="font-bold text-emerald-300">Lebanese &amp; French interference bridge</p>
              <p className="leading-relaxed text-slate-300">{stage.bridgeNote}</p>
            </div>
          </div>
        )}

        <div className="space-y-5">
          {stage.lessons.map((lesson) => {
            const done = isDone(lesson.id);
            return (
              <article
                key={lesson.id}
                className={cx(
                  'space-y-4 rounded-2xl border bg-slate-950 p-5 transition',
                  done ? 'border-emerald-500/40' : 'border-slate-800'
                )}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-lg font-bold text-white">{lesson.title}</h3>
                    <p className="mt-1 text-xs font-medium text-cyan-300 sm:text-sm">Rule: {lesson.rule}</p>
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() => toggleLesson(lesson)}
                    aria-pressed={done}
                    className={cx(
                      'self-start text-xs sm:self-center',
                      done && 'border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/25'
                    )}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {done ? 'Mastered' : `Mark as mastered (+${LESSON_XP} XP)`}
                  </Button>
                </div>

                <ul className="grid grid-cols-1 gap-3 pt-2">
                  {lesson.examples.map((ex) => (
                    <li key={ex.en} className="space-y-2 rounded-xl border border-slate-800/90 bg-slate-900/90 p-4">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <p className="text-sm font-semibold text-white sm:text-base" lang="en">
                          {ex.en}
                        </p>
                        <div className="flex shrink-0 items-center gap-2">
                          <Button
                            variant="ghost"
                            className="bg-cyan-500/15 px-2.5 py-1 text-xs hover:bg-cyan-500/25"
                            onClick={() => speak(ex.en, 1)}
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" /> Listen
                          </Button>
                          <Button
                            variant="secondary"
                            className="px-2 py-1 text-xs"
                            onClick={() => speak(ex.en, 0.7)}
                            aria-label={`Listen slowly: ${ex.en}`}
                          >
                            0.7× slow
                          </Button>
                        </div>
                      </div>
                      {lebaneseBridge && (
                        <div className="space-y-1 border-t border-slate-800/80 pt-2 text-xs">
                          <p className="font-bold text-emerald-400" dir="rtl" lang="ar">
                            {ex.ar}
                          </p>
                          <p className="text-slate-400">{ex.arabizi}</p>
                          <p className="font-medium text-amber-300/90">Exam tip: {ex.trap}</p>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
