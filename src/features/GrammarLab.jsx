import { useState } from 'react';
import { ChevronRight, Volume2 } from 'lucide-react';
import { BREVET_GRAMMAR_DRILLS, LEBANESE_FRENCH_TRAPS } from '../data/index.js';
import { useAcademy } from '../context/AcademyContext.jsx';
import { Badge, Button, OptionButton, Panel } from '../components/ui.jsx';
import { cx, optionState } from '../lib/ui.js';

const DRILL_XP = 25;

export default function GrammarLab() {
  const { progress, awardXP, speak } = useAcademy();
  const [drillIdx, setDrillIdx] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const drill = BREVET_GRAMMAR_DRILLS[drillIdx];
  const isCorrect = chosen === drill.correctIndex;

  const check = () => {
    setSubmitted(true);
    if (isCorrect) awardXP(`drill:${drill.id}`, DRILL_XP, 'Grammar rule mastered!');
  };
  const next = () => {
    setDrillIdx((i) => (i + 1) % BREVET_GRAMMAR_DRILLS.length);
    setChosen(null);
    setSubmitted(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <Panel className="flex flex-col justify-between space-y-5 lg:col-span-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge tone="cyan">
              Brevet grammar drill {drillIdx + 1}/{BREVET_GRAMMAR_DRILLS.length}
            </Badge>
            <span className="text-xs font-bold text-amber-400">+{DRILL_XP} XP</span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{drill.category}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-white" id="drill-prompt">
              {drill.prompt}
            </h3>
          </div>
          <div className="space-y-2.5" role="group" aria-labelledby="drill-prompt">
            {drill.options.map((opt, idx) => (
              <OptionButton
                key={opt}
                state={optionState({ index: idx, chosen, correctIndex: drill.correctIndex, revealed: submitted })}
                disabled={submitted}
                onClick={() => setChosen(idx)}
              >
                {opt}
              </OptionButton>
            ))}
          </div>
          {submitted && (
            <div
              role="status"
              className={cx(
                'rounded-xl border p-4 text-xs leading-relaxed sm:text-sm',
                isCorrect
                  ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                  : 'border-amber-500/40 bg-amber-950/40 text-amber-200'
              )}
            >
              <strong>{isCorrect ? 'Correct! ' : 'Not quite. '}</strong>
              {drill.explanation}
            </div>
          )}
        </div>
        <div className="pt-2">
          {submitted ? (
            <Button variant="accent" className="w-full" onClick={next}>
              Next question <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button className="w-full" disabled={chosen === null} onClick={check}>
              Check answer
            </Button>
          )}
        </div>
      </Panel>

      <Panel className="space-y-4 lg:col-span-6">
        <div>
          <Badge tone="rose">Lebanese &amp; French interference fixer</Badge>
          <h3 className="mt-2 text-lg font-bold text-white">Avoid faux amis and literal Arabic transfers</h3>
          <p className="text-xs text-slate-400">
            Official exam graders spot these {LEBANESE_FRENCH_TRAPS.length} errors immediately. Listen to the natural
            English version of each.
          </p>
        </div>
        <ul className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
          {LEBANESE_FRENCH_TRAPS.map((trap) => (
            <li key={trap.id} className="space-y-2 rounded-xl border border-slate-800 bg-slate-950 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">{trap.origin}</span>
                <Button variant="ghost" className="px-0 py-0 text-xs" onClick={() => speak(trap.correct, 1)}>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" /> Hear correct
                </Button>
              </div>
              <p className="text-xs text-rose-400 line-through sm:text-sm">
                <span className="sr-only">Incorrect: </span>✗ {trap.wrong}
              </p>
              <p className="text-xs font-bold text-emerald-400 sm:text-sm">
                <span className="sr-only">Correct: </span>✓ {trap.correct}
              </p>
              <p className="text-xs text-slate-300">{trap.rule}</p>
              {progress.settings.lebaneseBridge && (
                <p className="border-t border-slate-800 pt-2 text-xs text-slate-400" dir="rtl" lang="ar">
                  {trap.arNote}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
