import { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { ESSAY_PROMPTS, TRANSITION_BANK } from '../data/index.js';
import { useAcademy } from '../context/AcademyContext.jsx';
import { analyzeEssay } from '../lib/scoring.js';
import { Button, Panel } from '../components/ui.jsx';
import { cx, focusRing } from '../lib/ui.js';

const ESSAY_XP = 50;
const MIN_WORDS = 80;
const EMPTY_DRAFT = { intro: '', body1: '', body2: '', conclusion: '' };
const FIELDS = [
  {
    key: 'intro',
    label: 'Paragraph 1 — Introduction (hook, background, clear thesis)',
    placeholder: 'Start with a strong hook, introduce the topic, and end with your two-part thesis statement…',
  },
  {
    key: 'body1',
    label: 'Paragraph 2 — Body 1 (topic sentence + supporting details)',
    placeholder: 'First and foremost, state your first main point and support it with an explanation or example…',
  },
  {
    key: 'body2',
    label: 'Paragraph 3 — Body 2 (second point or solution + evidence)',
    placeholder: 'Furthermore, introduce your second argument or practical solution and explain its impact…',
  },
  {
    key: 'conclusion',
    label: 'Paragraph 4 — Conclusion (restate thesis + final advice)',
    placeholder: 'In conclusion, summarise your main points in fresh words and end with a memorable thought…',
  },
];

function RubricRow({ label, ok, value, warn = 'text-amber-400' }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3">
      <span className="text-slate-300">{label}</span>
      <span className={cx('font-bold', ok ? 'text-emerald-400' : warn)}>{value}</span>
    </div>
  );
}

export default function WritingStudio() {
  const { awardXP, notify } = useAcademy();
  const [promptIdx, setPromptIdx] = useState(0);
  const [drafts, setDrafts] = useState({}); // one draft per prompt
  const [activeField, setActiveField] = useState('intro');
  const [showModel, setShowModel] = useState(false);
  const prompt = ESSAY_PROMPTS[promptIdx];
  const draft = drafts[prompt.id] ?? EMPTY_DRAFT;
  const analysis = useMemo(() => analyzeEssay(draft), [draft]);

  const setDraft = (patch) => setDrafts((d) => ({ ...d, [prompt.id]: { ...(d[prompt.id] ?? EMPTY_DRAFT), ...patch } }));

  const insertPhrase = (phrase) => {
    const current = draft[activeField];
    const spacer = current && !current.endsWith(' ') ? ' ' : '';
    setDraft({ [activeField]: `${current}${spacer}${phrase} ` });
  };

  const submit = () => {
    if (analysis.wordCount < MIN_WORDS) {
      notify(`Write at least ${MIN_WORDS} words to earn essay XP (${analysis.wordCount} so far).`);
      return;
    }
    awardXP(`essay:${prompt.id}`, ESSAY_XP, `Essay scored ${analysis.estimatedScore}/10`);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {ESSAY_PROMPTS.map((ep, idx) => (
          <button
            key={ep.id}
            type="button"
            aria-pressed={promptIdx === idx}
            onClick={() => {
              setPromptIdx(idx);
              setShowModel(false);
            }}
            className={cx(
              'rounded-2xl border p-4 text-left transition',
              promptIdx === idx
                ? 'border-emerald-500 bg-slate-900 shadow-lg shadow-emerald-500/10'
                : 'border-slate-800 bg-slate-900/60 hover:border-slate-700',
              focusRing
            )}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">{ep.type}</span>
            <h3 className="mt-0.5 text-sm font-bold text-white">{ep.title}</h3>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel className="space-y-5 lg:col-span-8">
          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase text-amber-400">Grade 9 writing prompt</span>
              <Button
                variant="ghost"
                className="px-0 py-0 text-xs"
                aria-expanded={showModel}
                onClick={() => setShowModel((v) => !v)}
              >
                {showModel ? 'Hide model hook & thesis' : 'Show model hook & thesis'}
              </Button>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">{prompt.prompt}</p>
            {showModel && (
              <div className="mt-2 space-y-1.5 border-t border-slate-800 pt-3 text-xs">
                <p className="text-emerald-300">
                  <strong>Model hook:</strong> “{prompt.modelHook}”
                </p>
                <p className="text-cyan-300">
                  <strong>Model thesis:</strong> “{prompt.modelThesis}”
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-400">
              Insert a transition phrase into the paragraph you’re editing (
              {FIELDS.find((f) => f.key === activeField).label.split(' —')[0]}):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(TRANSITION_BANK).flatMap(([group, phrases]) =>
                phrases.map((phrase) => (
                  <button
                    key={group + phrase}
                    type="button"
                    title={group}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => insertPhrase(phrase)}
                    className={cx(
                      'rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs text-slate-300 transition hover:border-emerald-500/40 hover:bg-emerald-500/20 hover:text-emerald-300',
                      focusRing
                    )}
                  >
                    + {phrase}
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="space-y-4">
            {FIELDS.map((field) => (
              <div key={field.key} className="space-y-1.5">
                <label htmlFor={`essay-${field.key}`} className="block text-xs font-bold text-emerald-400">
                  {field.label}
                </label>
                <textarea
                  id={`essay-${field.key}`}
                  rows={3}
                  value={draft[field.key]}
                  onFocus={() => setActiveField(field.key)}
                  onChange={(e) => setDraft({ [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-sm leading-relaxed text-white placeholder-slate-600 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button variant="secondary" className="text-xs" onClick={() => setDraft(EMPTY_DRAFT)}>
              Clear draft
            </Button>
            <Button onClick={submit}>Submit draft (+{ESSAY_XP} XP)</Button>
          </div>
        </Panel>

        <Panel as="aside" className="h-fit space-y-5 lg:col-span-4" aria-label="Rubric analysis">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="flex items-center gap-2 text-lg font-bold text-white">
              <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" /> Live rubric check
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Instant feedback modelled on Lebanese Grade 9 writing criteria. An estimate, not an official grade.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3" aria-live="polite">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5">
              <p className="text-[11px] font-bold uppercase text-slate-400">Word count</p>
              <p
                className={cx(
                  'mt-0.5 text-xl font-extrabold',
                  analysis.wordCount >= 140 && analysis.wordCount <= 230 ? 'text-emerald-400' : 'text-white'
                )}
              >
                {analysis.wordCount} <span className="text-xs font-normal text-slate-500">/ 150–200</span>
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5">
              <p className="text-[11px] font-bold uppercase text-slate-400">Estimated score</p>
              <p className="mt-0.5 text-xl font-extrabold text-cyan-400">
                {analysis.estimatedScore} <span className="text-xs font-normal text-slate-500">/ 10</span>
              </p>
            </div>
          </div>
          <div className="space-y-2.5 text-xs">
            <RubricRow
              label="Four-paragraph structure"
              ok={analysis.filledParagraphs === 4}
              value={`${analysis.filledParagraphs}/4 paragraphs`}
            />
            <RubricRow
              label="Academic connectors"
              ok={analysis.usedConnectors.length >= 3}
              value={`${analysis.usedConnectors.length} used`}
            />
            <RubricRow
              label="Informal or weak words"
              ok={analysis.foundWeakWords.length === 0}
              value={analysis.foundWeakWords.length === 0 ? 'None ✓' : `${analysis.foundWeakWords.length} found`}
              warn="text-rose-400"
            />
            {analysis.foundWeakWords.length > 0 && (
              <p className="text-[11px] text-rose-300">
                Replace “{analysis.foundWeakWords.join('”, “')}” with precise words such as{' '}
                <em>beneficial, detrimental, significant</em>.
              </p>
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}
