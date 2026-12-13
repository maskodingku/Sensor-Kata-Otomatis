import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { SCREENSHOTS, SCREENSHOT_CATEGORIES } from '../data/screenshots';

export default function ScreenshotGallery({ onSelectScreenshot }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleItems =
    activeCategory === 'all'
      ? SCREENSHOTS
      : SCREENSHOTS.filter((item) => item.category === activeCategory);

  return (
    <section id="galeri" className="border-b border-slate-800/80 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Galeri Antarmuka
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Tampilan UI Ekstensi &amp; Hasil Sensor di Web
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
              Klik gambar mana saja untuk memperbesar dan membaca penjelasan lengkap tiap jendela
              pengaturan.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCREENSHOT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  activeCategory === cat.id
                    ? 'border-blue-500 bg-blue-500/15 text-blue-200'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleItems.map((item) => {
            const globalIndex = SCREENSHOTS.findIndex((s) => s.id === item.id);
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 transition hover:border-blue-500/40"
              >
                <button
                  type="button"
                  onClick={() => onSelectScreenshot(globalIndex)}
                  className="group relative flex h-64 items-center justify-center overflow-hidden border-b border-slate-800 bg-slate-950 p-4 text-left"
                >
                  <img
                    src={item.file}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="max-h-full max-w-full rounded-lg object-contain shadow-lg transition duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-950/90 px-2.5 py-1 text-[11px] font-medium text-slate-200 opacity-90 transition group-hover:border-blue-500 group-hover:text-blue-300">
                    <Maximize2 className="h-3 w-3" />
                    Perbesar
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-1 text-xs font-medium text-blue-300">{item.caption}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
