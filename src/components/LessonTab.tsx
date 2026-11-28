import React from 'react';
import {Bell, Eraser, Minus, Plus, Square} from 'lucide-react';
import {
  COUNTER_DEFINITIONS,
  SEAT_MARKERS,
  STAMP_DEFINITIONS,
} from '../data/blocks';
import {LessonCounters, LessonState, SeatMarker} from '../types/observation';

interface LessonTabProps {
  lesson: LessonState;
  presentCount: number;
  timerText: string;
  onStartTimer: () => void;
  onStopTimer: () => void;
  onToggleStamp: (key: string) => void;
  onChangeCounter: (key: keyof LessonCounters, delta: number) => void;
  onToggleSeat: (index: number) => void;
  onSelectMarker: (marker: SeatMarker) => void;
  onClearSeats: () => void;
}

export const LessonTab: React.FC<LessonTabProps> = ({
  lesson,
  presentCount,
  timerText,
  onStartTimer,
  onStopTimer,
  onToggleStamp,
  onChangeCounter,
  onToggleSeat,
  onSelectMarker,
  onClearSeats,
}) => {
  const answeredCount = lesson.seats.filter((x) => x === '×').length;

  const getSeatStyle = (val: SeatMarker | null) => {
    if (!val) {
      return 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-teal-500';
    }
    const found = SEAT_MARKERS.find((m) => m.marker === val);
    return found
      ? found.tone
      : 'border-teal-500 bg-teal-600 text-white';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Dars
        </h2>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Jonli kuzatuv paneli
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 text-center">
            <div className="font-mono text-6xl sm:text-7xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-slate-50 my-2">
              {timerText}
            </div>
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={onStartTimer}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-600 hover:bg-teal-500 px-5 py-3 text-base font-semibold text-white transition-colors active:scale-[0.98] cursor-pointer"
              >
                <Bell className="h-5 w-5" />
                <span>
                  {lesson.start ? 'Dars davom etmoqda' : "Qo'ng'iroq — boshlash"}
                </span>
              </button>

              {lesson.start && (
                <button
                  type="button"
                  onClick={onStopTimer}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <Square className="h-4 w-4 fill-current" />
                  <span>To'xtatish</span>
                </button>
              )}
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Qo'ng'iroq jiringlaganda bosing
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-3">
              Vaqt belgilari
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
              {STAMP_DEFINITIONS.map((st) => {
                const ts = lesson.stamps[st.key];
                const active = Boolean(ts);
                const formatted = ts
                  ? new Date(ts).toLocaleTimeString('uz', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '—';
                return (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => onToggleStamp(st.key)}
                    className={`min-h-[58px] rounded-xl border p-3 text-left transition-colors active:scale-[0.98] cursor-pointer ${
                      active
                        ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/60'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span className="block font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-50">
                      {formatted}
                    </span>
                    <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                      {st.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-2">
              Hisoblagichlar
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {COUNTER_DEFINITIONS.map((cnt) => {
                const value = lesson.counters[cnt.key] || 0;
                return (
                  <div
                    key={cnt.key}
                    className="flex items-center gap-3 py-2.5"
                  >
                    <span className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                      {cnt.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeCounter(cnt.key, -1)}
                      aria-label={`${cnt.label} kamaytirish`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 transition-transform cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-mono text-xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
                      {value}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeCounter(cnt.key, 1)}
                      aria-label={`${cnt.label} oshirish`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 transition-transform cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-3 mb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                Sinf sxemasi
              </h3>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                Javob bergan: {answeredCount} / {presentCount || 24}
              </span>
            </div>

            <div className="rounded-xl bg-teal-700 dark:bg-teal-900/80 px-4 py-2.5 text-center text-xs font-bold tracking-wider text-white mb-3">
              DOSKA · O'QITUVCHI STOLI
            </div>

            <div className="grid grid-cols-6 gap-2 rounded-2xl bg-slate-200/70 dark:bg-slate-950/80 p-2.5">
              {lesson.seats.map((seatVal, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleSeat(idx)}
                  aria-label={`O'rin ${idx + 1}${seatVal ? `, belgi: ${seatVal}` : ''}`}
                  className={`aspect-square min-h-[44px] rounded-xl border-2 font-mono text-base font-bold flex items-center justify-center transition-transform active:scale-95 cursor-pointer ${getSeatStyle(
                    seatVal,
                  )}`}
                >
                  {seatVal || idx + 1}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2 mt-3">
              {SEAT_MARKERS.map((item) => {
                const selected = lesson.marker === item.marker;
                return (
                  <button
                    key={item.marker}
                    type="button"
                    onClick={() => onSelectMarker(item.marker)}
                    className={`min-h-[48px] rounded-xl border px-1 py-2 text-center text-xs font-semibold transition-colors cursor-pointer ${
                      selected
                        ? 'border-teal-500 bg-teal-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="block text-base leading-none mb-1">
                      {item.marker}
                    </span>
                    <span className="block truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onClearSeats}
              className="mt-3 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <Eraser className="h-4 w-4" />
              <span>Belgilarni tozalash</span>
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
