import React from 'react';
import {AlertTriangle, CheckCircle2, Printer, Save} from 'lucide-react';
import {BLOCKS, calculateResults} from '../data/blocks';
import {ObservationConclusion, ObservationMeta} from '../types/observation';

interface ResultTabProps {
  meta: ObservationMeta;
  scores: Record<string, number>;
  notes: Record<string, string>;
  conclusion: ObservationConclusion;
  onChangeConclusion: (key: keyof ObservationConclusion, value: string) => void;
  onSaveArchive: (percent: number, grade: string) => void;
}

export const ResultTab: React.FC<ResultTabProps> = ({
  meta,
  scores,
  notes,
  conclusion,
  onChangeConclusion,
  onSaveArchive,
}) => {
  const {final, grade} = calculateResults(scores);
  const scoredCount = Object.keys(scores).length;
  const isGood = final >= 70;

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Natija
        </h2>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          {scoredCount} / 30 mezon
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center">
          <div className="font-mono text-6xl sm:text-7xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
            {final}%
          </div>
          <div
            className={`mt-3 inline-flex items-center justify-center gap-2 text-base font-bold capitalize ${
              isGood
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-amber-600 dark:text-amber-400'
            }`}
          >
            {isGood ? (
              <CheckCircle2 className="h-5 w-5 shrink-0" />
            ) : (
              <AlertTriangle className="h-5 w-5 shrink-0" />
            )}
            <span>Baho: {grade}</span>
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {scoredCount} / 30 mezon baholangan
          </p>
        </section>

        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-3">
            Umumiy ma'lumot
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                O'qituvchi
              </dt>
              <dd className="font-semibold text-slate-900 dark:text-slate-100">
                {meta.teacher || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                Fan va sinf
              </dt>
              <dd className="font-semibold text-slate-900 dark:text-slate-100">
                {meta.subject || '—'} · {meta.klass || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                Mavzu
              </dt>
              <dd className="font-semibold text-slate-900 dark:text-slate-100">
                {meta.topic || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                Sana va kuzatuvchi
              </dt>
              <dd className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {meta.date || '—'} · {meta.observer || '—'}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-3">
          Bloklar bo'yicha
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BLOCKS.map((block) => {
            let sum = 0;
            let cnt = 0;
            block.items.forEach((it) => {
              if (scores[it.id] > 0) {
                sum += scores[it.id];
                cnt++;
              }
            });
            const pct = cnt ? Math.round((sum / (cnt * 4)) * 100) : 0;

            return (
              <section
                key={block.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-bold text-slate-900 dark:text-slate-50">
                    {block.id}. {block.name}{' '}
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      ({block.weight}%)
                    </span>
                  </h4>
                  <span className="font-mono text-sm font-bold tabular-nums text-teal-600 dark:text-teal-400">
                    {pct}%
                  </span>
                </div>
                <div className="mt-2 mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-teal-500 transition-all duration-300"
                    style={{width: `${pct}%`}}
                  />
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {block.items.map((it) => {
                    const sc = scores[it.id];
                    const note = notes[it.id];
                    return (
                      <div key={it.id} className="py-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-slate-700 dark:text-slate-200">
                            <strong className="font-mono text-slate-900 dark:text-slate-50 mr-1">
                              {it.id}
                            </strong>
                            {it.title}
                          </span>
                          <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-50 shrink-0">
                            {sc !== undefined ? sc : '—'}
                          </span>
                        </div>
                        {note && (
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="conc-str"
              className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Kuchli tomonlari
            </label>
            <textarea
              id="conc-str"
              rows={3}
              value={conclusion.str}
              onChange={(e) => onChangeConclusion('str', e.target.value)}
              placeholder="Darsning eng yaxshi jihatlari..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3.5 py-2.5 text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="conc-areas"
              className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Rivojlantirish zonalari
            </label>
            <textarea
              id="conc-areas"
              rows={3}
              value={conclusion.areas}
              onChange={(e) => onChangeConclusion('areas', e.target.value)}
              placeholder="Tavsiyalar va yaxshilash yo'nalishlari..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3.5 py-2.5 text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
        </div>

        <div className="no-print flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onSaveArchive(final, grade)}
            className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-600 hover:bg-teal-500 px-5 py-3 text-base font-semibold text-white transition-colors active:scale-[0.98] cursor-pointer"
          >
            <Save className="h-5 w-5" />
            <span>Arxivga saqlash</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Chop etish / PDF</span>
          </button>
        </div>
      </section>
    </div>
  );
};
