import React, {useRef, useState} from 'react';
import {Download, FolderOpen, Trash2, Upload} from 'lucide-react';
import {ArchivedObservation} from '../types/observation';
import {ConfirmModal} from './ConfirmModal';

interface ArchiveTabProps {
  archive: ArchivedObservation[];
  onDeleteItem: (id: number) => void;
  onLoadItem: (item: ArchivedObservation) => void;
  onImportArchive: (items: ArchivedObservation[]) => void;
}

export const ArchiveTab: React.FC<ArchiveTabProps> = ({
  archive,
  onDeleteItem,
  onLoadItem,
  onImportArchive,
}) => {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(archive, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dars-arxiv.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          onImportArchive(parsed);
        }
      } catch {
        // Ignore invalid JSON file
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Arxiv
        </h2>
        <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          {archive.length} ta yozuv
        </span>
      </div>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Ma'lumotlar faqat shu qurilmada saqlanadi.
        </p>
        <div className="mt-3 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>JSON zaxira yuklab olish</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            <span>JSON tiklash</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImport}
          />
        </div>
      </section>

      {archive.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Hozircha bo'sh
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {archive.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 truncate">
                    {item.meta.teacher || 'Nomsiz'}
                  </h3>
                  <span className="font-mono text-base font-extrabold tabular-nums text-teal-600 dark:text-teal-400 shrink-0">
                    {item.percent}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {item.meta.subject || 'Fan kiritilmagan'} ·{' '}
                  {item.meta.klass || '—'} · {item.grade}
                </p>
                <p className="mt-1 text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                  {item.date}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {item.scores && (
                  <button
                    type="button"
                    onClick={() => onLoadItem(item)}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 px-3 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <FolderOpen className="h-4 w-4" />
                    <span>Ochish</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDeleteId(item.id)}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 hover:border-rose-300 dark:hover:border-rose-800 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>O'chirish</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmModal
        open={deleteId !== null}
        title="Yozuvni o'chirish"
        message="Tanlangan kuzatuv arxivdan butunlay o'chirilsinmi?"
        confirmLabel="O'chirish"
        danger
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId !== null) onDeleteItem(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
};
