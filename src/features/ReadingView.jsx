import { useState } from 'react';
import { Search, Volume2 } from 'lucide-react';
import { READING_PASSAGES } from '../data/index.js';
import { useAcademy } from '../context/AcademyContext.jsx';
import { countCorrect } from '../lib/scoring.js';
import { Button, OptionButton, Panel } from '../components/ui.jsx';
import { cx, focusRing, optionState } from '../lib/ui.js';

const XP_PER_CORRECT = 15;

export default function ReadingView() {
  const { progress, awardXP, speak } = useAcademy();
  const [passageIdx, setPassageIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const passage = READING_PASSAGES[passageIdx];
  const answeredAll = passage.questions.every((q) => answers[q.id] !== undefined);

  const selectPassage = (idx) => {
    setPassageIdx(idx);
    setAnswers({});
    setChecked(false);
  };

  const check = () => {
    setChecked(true);
    const correct = countCorrect(passage.questions, answers);
    const label = `Reading score ${correct}/${passage.questions.length}`;
    if (correct > 0) awardXP(`reading:${passage.id}`, correct * XP_PER_CORRECT, label);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        {READING_PASSAGES.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPassage(idx)}
            aria-pressed={passageIdx === idx}
            className={cx(
              'rounded-xl border px-4 py-2.5 text-xs font-bold transition sm:text-sm',
              passageIdx === idx
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white',
              focusRing
            )}
          >
            Text {idx + 1}: {p.theme}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel as="article" className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">{passage.level}</p>
              <h2 className="mt-1 text-xl font-extrabold text-white">{passage.title}</h2>
            </div>
            <Button
              variant="ghost"
              className="bg-cyan-500/15 px-3 py-1.5 text-xs hover:bg-cyan-500/25"
              onClick={() => speak(passage.paragraphs.join(' '), 0.95)}
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" /> Read aloud
            </Button>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            {passage.paragraphs.map((para) => (
              <p key={para.slice(0, 24)} className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-4">
                {para}
              </p>
            ))}
          </div>
          <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Search className="h-3.5 w-3.5" aria-hidden="true" /> Key vocabulary in context
            </h3>
            <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {passage.glossary.map((item) => (
                <div
                  key={item.word}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900 p-2.5 text-xs"
                >
                  <div>
                    <dt className="inline font-bold text-cyan-300">{item.word}: </dt>
                    <dd className="inline text-slate-300">{item.meaning}</dd>
                  </div>
                  {progress.settings.lebaneseBridge && (
                    <span className="shrink-0 font-bold text-emerald-400" dir="rtl" lang="ar">
                      {item.ar}
                    </span>
                  )}
                </div>
              ))}
            </dl>
          </div>
        </Panel>

        <Panel className="space-y-5 lg:col-span-5">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-white">Text analysis questions</h3>
            <p className="text-xs text-slate-400">Answer every question, then check your comprehension score.</p>
          </div>
          <ol className="space-y-5">
            {passage.questions.map((q, qIdx) => (
              <li key={q.id} className="space-y-2.5">
                <span className="inline-block rounded bg-violet-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-violet-300">
                  Q{qIdx + 1} · {q.type}
                </span>
                <p className="text-sm font-bold text-white" id={`q-${q.id}`}>
                  {q.question}
                </p>
                <div className="space-y-1.5" role="group" aria-labelledby={`q-${q.id}`}>
                  {q.options.map((opt, oIdx) => (
                    <OptionButton
                      key={opt}
                      className="p-3 text-xs"
                      state={optionState({
                        index: oIdx,
                        chosen: answers[q.id],
                        correctIndex: q.correctIndex,
                        revealed: checked,
                      })}
                      disabled={checked}
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: oIdx }))}
                    >
                      {opt}
                    </OptionButton>
                  ))}
                </div>
                {checked && (
                  <p className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs text-slate-300">
                    {q.explanation}
                  </p>
                )}
              </li>
            ))}
          </ol>
          {checked ? (
            <Button variant="secondary" className="w-full" onClick={() => selectPassage(passageIdx)}>
              Try these questions again
            </Button>
          ) : (
            <Button className="w-full" disabled={!answeredAll} onClick={check}>
              {answeredAll ? 'Check my answers' : `Answer all ${passage.questions.length} questions to check`}
            </Button>
          )}
        </Panel>
      </div>
    </div>
  );
}
