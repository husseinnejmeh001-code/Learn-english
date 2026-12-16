import { useState } from 'react';
import { Clock } from 'lucide-react';
import { MOCK_EXAM_QUESTIONS } from '../data/index.js';
import { useAcademy } from '../context/AcademyContext.jsx';
import { useCountdown } from '../hooks/useCountdown.js';
import { formatTime, scoreAnswers } from '../lib/scoring.js';
import { Badge, Button, OptionButton, Panel } from '../components/ui.jsx';
import { cx, optionState } from '../lib/ui.js';

const EXAM_SECONDS = 10 * 60;
const TOTAL_POINTS = MOCK_EXAM_QUESTIONS.reduce((s, q) => s + q.points, 0);

export default function MockExam() {
  const { awardXP, notify } = useAcademy();
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = scoreAnswers(MOCK_EXAM_QUESTIONS, answers);

  const timer = useCountdown(EXAM_SECONDS, () => submit(true));

  function submit(timedOut = false) {
    setSubmitted(true);
    timer.stop();
    if (timedOut) notify("Time's up! Your exam was submitted automatically.");
    // XP pays out only when you beat your best score.
    if (score > 0) awardXP('exam:best', score, `Mock Brevet ${score}/${TOTAL_POINTS}`);
  }

  const retake = () => {
    setAnswers({});
    setSubmitted(false);
    timer.reset();
  };

  return (
    <Panel className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-center">
        <div>
          <Badge tone="amber">Official Brevet simulation</Badge>
          <h2 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
            Grade 9 comprehensive assessment ({TOTAL_POINTS} points)
          </h2>
          <p className="text-xs text-slate-400 sm:text-sm">
            Reading comprehension, passive voice, contrast clauses, error identification and thesis writing.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div
            className={cx(
              'flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 font-mono text-sm font-bold',
              timer.secondsLeft <= 60 && timer.running ? 'text-rose-400' : 'text-cyan-400'
            )}
            role="timer"
            aria-label="Time remaining"
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            {formatTime(timer.secondsLeft)}
          </div>
          {!timer.running && !submitted && (
            <Button variant="accent" className="py-2 text-xs" onClick={timer.start}>
              {timer.secondsLeft === EXAM_SECONDS ? 'Start timer' : 'Resume timer'}
            </Button>
          )}
        </div>
      </div>

      <ol className="space-y-6">
        {MOCK_EXAM_QUESTIONS.map((q, idx) => (
          <li key={q.id} className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950 p-5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-emerald-400">{q.section}</span>
              <span className="text-slate-500">{q.points} points</span>
            </div>
            <p className="text-sm font-bold text-white sm:text-base" id={`exam-${q.id}`}>
              {idx + 1}. {q.question}
            </p>
            <div className="grid grid-cols-1 gap-2.5 pt-1 md:grid-cols-2" role="group" aria-labelledby={`exam-${q.id}`}>
              {q.options.map((opt, oIdx) => (
                <OptionButton
                  key={opt}
                  className="bg-slate-900 text-xs sm:text-sm"
                  state={optionState({
                    index: oIdx,
                    chosen: answers[q.id],
                    correctIndex: q.correctIndex,
                    revealed: submitted,
                  })}
                  disabled={submitted}
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: oIdx }))}
                >
                  {opt}
                </OptionButton>
              ))}
            </div>
          </li>
        ))}
      </ol>

      {submitted ? (
        <div
          className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-emerald-950/40 p-5 sm:flex-row sm:items-center"
          role="status"
        >
          <div>
            <h3 className="text-lg font-extrabold text-white">
              Your score:{' '}
              <span className="text-emerald-400">
                {score} / {TOTAL_POINTS}
              </span>
            </h3>
            <p className="mt-0.5 text-xs text-slate-300">
              Review the highlighted answers above, then try again to beat your best.
            </p>
          </div>
          <Button variant="secondary" className="text-xs" onClick={retake}>
            Retake exam
          </Button>
        </div>
      ) : (
        <Button
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 py-3.5 font-extrabold"
          onClick={() => submit()}
        >
          Submit exam and see my score
        </Button>
      )}
    </Panel>
  );
}
