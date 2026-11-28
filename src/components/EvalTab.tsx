import React, {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {BLOCKS} from '../data/blocks';

interface EvalTabProps {
  scores: Record<string, number>;
  notes: Record<string, string>;
  onToggleScore: (itemId: string, score: number) => void;
  onChangeNote: (itemId: string, note: string) => void;
}

export const EvalTab: React.FC<EvalTabProps> = ({
  scores,
  notes,
  onToggleScore,
  onChangeNote,
}) => {
  const [openBlocks, setOpenBlocks] = useState<Record<string, boolean>>({
    A: true,
  });

  const scoredTotal = Object.keys(scores).length;
  const pct = Math.round((scoredTotal / 30) * 100);

  const toggleBlock = (id: string) => {
    setOpenBlocks((prev) => ({...prev, [id]: !prev[id]}));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Baholash
        </h2>
        <span className="font-mono text-sm font-bold tabular-nums text-teal-600 dark:text-teal-400">
          {scoredTotal} / 30
        </span>
      </div>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-100">
          <span>Baholangan: {scoredTotal} / 30</span>
          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {pct}%
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-teal-500 transition-all duration-300"
            style={{width: `${pct}%`}}
          />
        </div>
        <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          4 — a'lo · 3 — yaxshi · 2 — qoniqarli · 1 — qoniqarsiz · 0 —
          kuzatilmadi
        </p>
      </section>

      <div className="space-y-3">
        {BLOCKS.map((block) => {
          const isOpen = Boolean(openBlocks[block.id]);
          const blockScored = block.items.filter(
            (it) => scores[it.id] !== undefined,
          ).length;

          return (
            <section
              key={block.id}
              className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => toggleBlock(block.id)}
                aria-expanded={isOpen}
                className="flex w-full min-h-[60px] items-center gap-3 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-left transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-sm font-extrabold text-white">
                  {block.id}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-slate-900 dark:text-slate-50 truncate">
                    {block.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Vazn: {block.weight}%
                  </div>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-slate-700 dark:text-slate-300">
                  {blockScored}/{block.items.length}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 px-4 sm:px-5">
                  {block.items.map((item) => {
                    const currentScore = scores[item.id];
                    return (
                      <div key={item.id} className="py-4 space-y-2.5">
                        <div>
                          <h4 className="text-base font-bold text-slate-900 dark:text-slate-50">
                            <span className="font-mono text-teal-600 dark:text-teal-400 mr-1.5">
                              {item.id}
                            </span>
                            {item.title}
                          </h4>
                          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                            {item.q}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                          {[4, 3, 2, 1, 0].map((sc) => {
                            const selected = currentScore === sc;
                            const text = item.opts[4 - sc] || 'Kuzatilmadi';
                            return (
                              <button
                                key={sc}
                                type="button"
                                onClick={() => onToggleScore(item.id, sc)}
                                className={`flex min-h-[48px] items-center gap-2.5 rounded-xl border p-2.5 text-left text-sm transition-colors active:scale-[0.99] cursor-pointer ${
                                  selected
                                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/60 text-slate-900 dark:text-slate-50 font-semibold'
                                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                                }`}
                              >
                                <span
                                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${
                                    selected
                                      ? 'bg-teal-600 text-white'
                                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  {sc}
                                </span>
                                <span className="leading-snug">{text}</span>
                              </button>
                            );
                          })}
                        </div>

                        <textarea
                          rows={2}
                          value={notes[item.id] || ''}
                          onChange={(e) => onChangeNote(item.id, e.target.value)}
                          placeholder="Fakt (nima ko'rdingiz)"
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3.5 py-2.5 text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
