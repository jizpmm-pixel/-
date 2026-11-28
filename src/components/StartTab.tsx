import React, {useState} from 'react';
import {ArrowRight, ChevronDown, Download, RotateCcw, Smartphone} from 'lucide-react';
import {ObservationMeta} from '../types/observation';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {ConfirmModal} from './ConfirmModal';

interface StartTabProps {
  meta: ObservationMeta;
  onChangeMeta: <K extends keyof ObservationMeta>(
    key: K,
    value: ObservationMeta[K],
  ) => void;
  onGoLesson: () => void;
  onReset: () => void;
}

const inputCls =
  'w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-3.5 py-2.5 text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-colors';

const selectCls =
  'w-full min-h-[44px] appearance-none rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950/70 pl-3.5 pr-10 py-2.5 text-base text-slate-900 dark:text-slate-100 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-colors';

const labelCls =
  'block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5';

export const StartTab: React.FC<StartTabProps> = ({
  meta,
  onChangeMeta,
  onGoLesson,
  onReset,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Yangi kuzatuv
        </h2>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          {meta.date}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <section className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls} htmlFor="meta-teacher">
                O'qituvchi F.I.Sh.
              </label>
              <input
                id="meta-teacher"
                className={inputCls}
                value={meta.teacher}
                placeholder="Masalan: Karimova D."
                onChange={(e) => onChangeMeta('teacher', e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-subject">
                Fan
              </label>
              <input
                id="meta-subject"
                className={inputCls}
                value={meta.subject}
                placeholder="Masalan: Matematika"
                onChange={(e) => onChangeMeta('subject', e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-klass">
                Sinf
              </label>
              <input
                id="meta-klass"
                className={inputCls}
                value={meta.klass}
                placeholder="Masalan: 7-A"
                onChange={(e) => onChangeMeta('klass', e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-topic">
                Mavzu
              </label>
              <input
                id="meta-topic"
                className={inputCls}
                value={meta.topic}
                placeholder="Dars mavzusi"
                onChange={(e) => onChangeMeta('topic', e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-total">
                Ro'yxat bo'yicha
              </label>
              <input
                id="meta-total"
                type="number"
                min={0}
                className={`${inputCls} tabular-nums`}
                value={meta.total}
                onChange={(e) =>
                  onChangeMeta('total', Math.max(0, Number(e.target.value) || 0))
                }
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-present">
                Qatnashganlar
              </label>
              <input
                id="meta-present"
                type="number"
                min={0}
                className={`${inputCls} tabular-nums`}
                value={meta.present}
                onChange={(e) =>
                  onChangeMeta(
                    'present',
                    Math.max(0, Number(e.target.value) || 0),
                  )
                }
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-date">
                Sana
              </label>
              <input
                id="meta-date"
                type="date"
                className={`${inputCls} tabular-nums`}
                value={meta.date}
                onChange={(e) => onChangeMeta('date', e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-school">
                Maktab
              </label>
              <input
                id="meta-school"
                className={inputCls}
                value={meta.school}
                placeholder="Maktab raqami yoki nomi"
                onChange={(e) => onChangeMeta('school', e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-observer">
                Kuzatuvchi
              </label>
              <input
                id="meta-observer"
                className={inputCls}
                value={meta.observer}
                placeholder="Kuzatuvchi F.I.Sh."
                onChange={(e) => onChangeMeta('observer', e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-num">
                Raqami
              </label>
              <div className="relative">
                <select
                  id="meta-num"
                  className={selectCls}
                  value={meta.num}
                  onChange={(e) => onChangeMeta('num', e.target.value)}
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-type">
                Kuzatuv turi
              </label>
              <div className="relative">
                <select
                  id="meta-type"
                  className={selectCls}
                  value={meta.type}
                  onChange={(e) =>
                    onChangeMeta(
                      'type',
                      e.target.value as ObservationMeta['type'],
                    )
                  }
                >
                  <option value="rejali">rejali</option>
                  <option value="rejadan tashqari">rejadan tashqari</option>
                  <option value="takroriy">takroriy</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-form7">
                Blank 7 kun oldin?
              </label>
              <div className="relative">
                <select
                  id="meta-form7"
                  className={selectCls}
                  value={meta.form7}
                  onChange={(e) =>
                    onChangeMeta(
                      'form7',
                      e.target.value as ObservationMeta['form7'],
                    )
                  }
                >
                  <option value="ha">ha</option>
                  <option value="yo'q">yo'q</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-lang">
                Til
              </label>
              <div className="relative">
                <select
                  id="meta-lang"
                  className={selectCls}
                  value={meta.lang}
                  onChange={(e) =>
                    onChangeMeta(
                      'lang',
                      e.target.value as ObservationMeta['lang'],
                    )
                  }
                >
                  <option value="o'zbek">o'zbek</option>
                  <option value="rus">rus</option>
                  <option value="boshqa">boshqa</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>

            <div>
              <label className={labelCls} htmlFor="meta-lessonType">
                Dars turi
              </label>
              <div className="relative">
                <select
                  id="meta-lessonType"
                  className={selectCls}
                  value={meta.lessonType}
                  onChange={(e) =>
                    onChangeMeta(
                      'lessonType',
                      e.target.value as ObservationMeta['lessonType'],
                    )
                  }
                >
                  <option value="yangi mavzu">yangi mavzu</option>
                  <option value="mustahkamlash">mustahkamlash</option>
                  <option value="takrorlash">takrorlash</option>
                  <option value="nazorat">nazorat</option>
                  <option value="aralash">aralash</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-3">
              Yo'riqnoma
            </h3>
            <ol className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>1. Ma'lumotlarni to'ldiring.</li>
              <li>2. Dars bo'limida qo'ng'iroq tugmasini bosing.</li>
              <li>3. Vaqt belgilari va hisoblagichlarni bosing.</li>
              <li>4. Baholashda ball qo'ying.</li>
              <li>5. Natijada saqlang.</li>
            </ol>
          </div>

          {!isInstalled && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <Smartphone className="h-5 w-5 text-teal-600 dark:text-teal-400 shrink-0" />
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                  Telefonga o'rnatish
                </h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isIOS
                  ? "Safari da pastdagi Ulashish (Share) tugmasini bosib, «Bosh ekranga qo'shish» ni tanlang."
                  : "Ilovani telefoningiz bosh ekraniga o'rnatib, internetsiz ham foydalaning."}
              </p>
              {isInstallable && (
                <button
                  type="button"
                  onClick={install}
                  className="mt-3 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-500 transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Ilovani o'rnatish</span>
                </button>
              )}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onGoLesson}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-600 hover:bg-teal-500 px-5 py-3 text-base font-semibold text-white transition-colors active:scale-[0.99] cursor-pointer"
            >
              <span>Darsga o'tish</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Toza varaq</span>
            </button>
          </div>
        </aside>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Toza varaq"
        message="Hamma kiritilgan ma'lumotlar o'chirilsinmi? Arxivdagi yozuvlar saqlanib qoladi."
        confirmLabel="O'chirish"
        danger
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          onReset();
        }}
      />
    </div>
  );
};
