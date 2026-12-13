import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SCREENSHOTS } from '../data/screenshots';

export default function LightboxModal({ activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < SCREENSHOTS.length;
  const current = isOpen ? SCREENSHOTS[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length);
      }
      if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % SCREENSHOTS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, isOpen, onClose, onNavigate]);

  if (!current) return null;

  const prevIndex = (activeIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length;
  const nextIndex = (activeIndex + 1) % SCREENSHOTS.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div>
            <h3 className="text-sm font-semibold text-white sm:text-base">{current.title}</h3>
            <p className="text-xs text-slate-400">{current.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-300 transition hover:text-white"
            aria-label="Tutup pratinjau"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-900/60 p-4 sm:p-6">
          <img
            src={current.file}
            alt={current.title}
            className="max-h-[62vh] w-auto rounded-lg object-contain shadow-xl"
          />
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-slate-800 bg-slate-950 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-slate-300 sm:max-w-xl sm:text-sm">
            {current.description}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate(prevIndex)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500"
            >
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextIndex)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500"
            >
              Berikutnya
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
