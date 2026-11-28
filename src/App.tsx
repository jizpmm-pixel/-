import {useEffect, useState} from 'react';
import {
  BarChart3,
  ClipboardList,
  FolderArchive,
  Moon,
  Star,
  Sun,
  Timer,
} from 'lucide-react';
import {createDefaultState} from './data/blocks';
import {
  ArchivedObservation,
  LessonCounters,
  ObservationConclusion,
  ObservationMeta,
  ObservationState,
  SeatMarker,
  TabId,
} from './types/observation';
import {StartTab} from './components/StartTab';
import {LessonTab} from './components/LessonTab';
import {EvalTab} from './components/EvalTab';
import {ResultTab} from './components/ResultTab';
import {ArchiveTab} from './components/ArchiveTab';
import {PWAInstallButton} from './components/PWAInstallButton';
import {OfflineIndicator} from './components/OfflineIndicator';

const STATE_KEY = 'darsState';
const ARCHIVE_KEY = 'darsArchive';
const THEME_KEY = 'theme';

function loadInitialState(): ObservationState {
  const base = createDefaultState();
  try {
    const rawState = localStorage.getItem(STATE_KEY);
    if (rawState) {
      const parsed = JSON.parse(rawState);
      Object.assign(base, parsed);
      if (!base.lesson?.seats || base.lesson.seats.length !== 24) {
        base.lesson.seats = Array(24).fill(null);
      }
    }
    const rawArchive = localStorage.getItem(ARCHIVE_KEY);
    if (rawArchive) {
      const parsedArchive = JSON.parse(rawArchive);
      if (Array.isArray(parsedArchive)) {
        base.archive = parsedArchive;
      }
    }
  } catch {
    // localStorage unavailable — operate in memory
  }
  return base;
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore
  }
  return 'dark';
}

export default function App() {
  const [state, setState] = useState<ObservationState>(loadInitialState);
  const [tab, setTab] = useState<TabId>('start');
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [now, setNow] = useState<number>(() => Date.now());
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    } else {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      localStorage.setItem(ARCHIVE_KEY, JSON.stringify(state.archive));
    } catch {
      // ignore
    }
  }, [state]);

  useEffect(() => {
    if (!state.lesson.start) return;
    setNow(Date.now());
    const id = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [state.lesson.start]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const formatTimer = () => {
    if (!state.lesson.start) return '0:00';
    const sec = Math.max(0, Math.floor((now - state.lesson.start) / 1000));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const timerText = formatTimer();
  const scoredCount = Object.keys(state.scores).length;

  const handleMetaChange = <K extends keyof ObservationMeta>(
    key: K,
    value: ObservationMeta[K],
  ) => {
    setState((prev) => ({
      ...prev,
      meta: {...prev.meta, [key]: value},
    }));
  };

  const handleReset = () => {
    const fresh = createDefaultState();
    setState((prev) => ({
      ...fresh,
      archive: prev.archive,
    }));
    showToast('Varaq tozalandi');
  };

  const handleStartTimer = () => {
    if (!state.lesson.start) {
      setNow(Date.now());
      setState((prev) => ({
        ...prev,
        lesson: {...prev.lesson, start: Date.now()},
      }));
      showToast('Dars boshlandi');
    }
  };

  const handleStopTimer = () => {
    setState((prev) => ({
      ...prev,
      lesson: {...prev.lesson, start: null},
    }));
    showToast("Taymer to'xtatildi");
  };

  const handleToggleStamp = (key: string) => {
    setState((prev) => {
      const nextStamps = {...prev.lesson.stamps};
      if (nextStamps[key]) delete nextStamps[key];
      else nextStamps[key] = Date.now();
      return {
        ...prev,
        lesson: {...prev.lesson, stamps: nextStamps},
      };
    });
  };

  const handleChangeCounter = (key: keyof LessonCounters, delta: number) => {
    setState((prev) => {
      const current = prev.lesson.counters[key] || 0;
      const nextVal = Math.max(0, current + delta);
      return {
        ...prev,
        lesson: {
          ...prev.lesson,
          counters: {...prev.lesson.counters, [key]: nextVal},
        },
      };
    });
  };

  const handleToggleSeat = (index: number) => {
    setState((prev) => {
      const nextSeats = [...prev.lesson.seats];
      nextSeats[index] =
        nextSeats[index] === prev.lesson.marker ? null : prev.lesson.marker;
      return {
        ...prev,
        lesson: {...prev.lesson, seats: nextSeats},
      };
    });
  };

  const handleSelectMarker = (marker: SeatMarker) => {
    setState((prev) => ({
      ...prev,
      lesson: {...prev.lesson, marker},
    }));
  };

  const handleClearSeats = () => {
    setState((prev) => ({
      ...prev,
      lesson: {...prev.lesson, seats: Array(24).fill(null)},
    }));
  };

  const handleToggleScore = (itemId: string, score: number) => {
    setState((prev) => {
      const nextScores = {...prev.scores};
      if (nextScores[itemId] === score) delete nextScores[itemId];
      else nextScores[itemId] = score;
      return {...prev, scores: nextScores};
    });
  };

  const handleChangeNote = (itemId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      notes: {...prev.notes, [itemId]: note},
    }));
  };

  const handleChangeConclusion = (
    key: keyof ObservationConclusion,
    value: string,
  ) => {
    setState((prev) => ({
      ...prev,
      conclusion: {...prev.conclusion, [key]: value},
    }));
  };

  const handleSaveArchive = (percent: number, grade: string) => {
    const entry: ArchivedObservation = {
      id: Date.now(),
      meta: {...state.meta},
      percent,
      grade,
      date: new Date().toLocaleString('uz'),
      scores: {...state.scores},
      notes: {...state.notes},
      conclusion: {...state.conclusion},
      lesson: {
        ...state.lesson,
        stamps: {...state.lesson.stamps},
        counters: {...state.lesson.counters},
        seats: [...state.lesson.seats],
      },
    };
    setState((prev) => ({
      ...prev,
      archive: [entry, ...prev.archive],
    }));
    showToast('Saqlandi');
    setTab('archive');
  };

  const handleDeleteArchive = (id: number) => {
    setState((prev) => ({
      ...prev,
      archive: prev.archive.filter((x) => x.id !== id),
    }));
    showToast("O'chirildi");
  };

  const handleLoadArchive = (item: ArchivedObservation) => {
    setState((prev) => ({
      ...prev,
      meta: {...item.meta},
      scores: item.scores ? {...item.scores} : {},
      notes: item.notes ? {...item.notes} : {},
      conclusion: item.conclusion ? {...item.conclusion} : {str: '', areas: ''},
      lesson: item.lesson ? {...item.lesson} : createDefaultState().lesson,
    }));
    setTab('result');
    showToast('Kuzatuv ochildi');
  };

  const handleImportArchive = (items: ArchivedObservation[]) => {
    setState((prev) => {
      const existingIds = new Set(prev.archive.map((a) => a.id));
      const merged = [
        ...items.filter((i) => i && i.meta && !existingIds.has(i.id)),
        ...prev.archive,
      ];
      return {...prev, archive: merged};
    });
    showToast('Arxiv tiklandi');
  };

  const tabs: {
    id: TabId;
    label: string;
    badge?: string;
    icon: typeof ClipboardList;
  }[] = [
    {id: 'start', label: 'Boshlash', icon: ClipboardList},
    {id: 'lesson', label: 'Dars', icon: Timer},
    {id: 'eval', label: 'Baholash', badge: `${scoredCount}/30`, icon: Star},
    {id: 'result', label: 'Natija', icon: BarChart3},
    {id: 'archive', label: 'Arxiv', icon: FolderArchive},
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-50 pb-24 md:pb-10">
      <header className="sticky top-0 z-30 h-13 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-4 px-4">
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0">
            Dars Kuzatuvi Pro
          </span>

          <nav className="hidden md:flex items-center gap-1" aria-label="Bo'limlar">
            {tabs.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {item.badge ? ` (${item.badge})` : ''}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <span
              aria-label="Dars vaqti"
              className="font-mono text-sm font-bold tabular-nums text-teal-700 dark:text-teal-300 px-2"
            >
              {timerText}
            </span>
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={
                theme === 'dark'
                  ? "Yorug' rejimga o'tish"
                  : "Tungi rejimga o'tish"
              }
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-4 sm:py-6">
        {tab === 'start' && (
          <StartTab
            meta={state.meta}
            onChangeMeta={handleMetaChange}
            onGoLesson={() => setTab('lesson')}
            onReset={handleReset}
          />
        )}
        {tab === 'lesson' && (
          <LessonTab
            lesson={state.lesson}
            presentCount={state.meta.present}
            timerText={timerText}
            onStartTimer={handleStartTimer}
            onStopTimer={handleStopTimer}
            onToggleStamp={handleToggleStamp}
            onChangeCounter={handleChangeCounter}
            onToggleSeat={handleToggleSeat}
            onSelectMarker={handleSelectMarker}
            onClearSeats={handleClearSeats}
          />
        )}
        {tab === 'eval' && (
          <EvalTab
            scores={state.scores}
            notes={state.notes}
            onToggleScore={handleToggleScore}
            onChangeNote={handleChangeNote}
          />
        )}
        {tab === 'result' && (
          <ResultTab
            meta={state.meta}
            scores={state.scores}
            notes={state.notes}
            conclusion={state.conclusion}
            onChangeConclusion={handleChangeConclusion}
            onSaveArchive={handleSaveArchive}
          />
        )}
        {tab === 'archive' && (
          <ArchiveTab
            archive={state.archive}
            onDeleteItem={handleDeleteArchive}
            onLoadItem={handleLoadArchive}
            onImportArchive={handleImportArchive}
          />
        )}
      </main>

      <nav
        aria-label="Asosiy menyu"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md pb-safe"
      >
        <div className="grid grid-cols-5 h-[58px]">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors cursor-pointer ${
                  active
                    ? 'text-teal-600 dark:text-teal-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                  {item.label}
                  {item.id === 'eval' ? ` ${scoredCount}/30` : ''}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineIndicator />

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-slate-900 dark:bg-slate-100 px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-900 shadow-xl whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
