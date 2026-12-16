import { useRef } from 'react';
import { cx, focusRing } from '../lib/ui.js';

/** Accessible tab list with arrow-key navigation (WAI-ARIA tabs pattern). */
export default function TabNav({ tabs, active, onChange }) {
  const refs = useRef([]);
  const onKeyDown = (e, idx) => {
    const delta = { ArrowRight: 1, ArrowLeft: -1, Home: -idx, End: tabs.length - 1 - idx }[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    const next = (idx + delta + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <nav aria-label="Academy sections">
      <div
        role="tablist"
        className="flex snap-x gap-2 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 p-1.5 [scrollbar-width:none] lg:grid lg:grid-cols-5 lg:overflow-visible"
      >
        {tabs.map((tab, idx) => {
          const Icon = tab.icon;
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => (refs.current[idx] = el)}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => onKeyDown(e, idx)}
              className={cx(
                'flex shrink-0 snap-start items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all sm:text-sm',
                selected
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'text-slate-300 hover:bg-slate-800',
                focusRing
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
