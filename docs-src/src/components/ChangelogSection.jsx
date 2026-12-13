import { History } from 'lucide-react';
import { CHANGELOG_ITEMS } from '../data/changelog';

export default function ChangelogSection() {
  return (
    <section id="changelog" className="border-b border-slate-800/80 bg-slate-900/25 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
          <History className="h-4 w-4" />
          <span>Riwayat Pembaruan</span>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Ringkasan Changelog
        </h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Catatan rilis dari <code className="text-slate-300">CHANGELOG.md</code> sejak peluncuran awal hingga versi terbaru.
        </p>

        <div className="mt-8 space-y-5 border-l border-slate-800 pl-5 sm:pl-7">
          {CHANGELOG_ITEMS.map((release) => (
            <article
              key={release.version}
              className="relative rounded-2xl border border-slate-800 bg-slate-950/90 p-5"
            >
              <span
                className={`absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 sm:-left-[35px] ${
                  release.latest
                    ? 'border-blue-400 bg-blue-500'
                    : 'border-slate-600 bg-slate-900'
                }`}
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-mono text-lg font-bold text-white">{release.version}</h3>
                {release.latest && (
                  <span className="rounded-full border border-blue-500/30 bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
                    Rilis Terbaru
                  </span>
                )}
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-300">
                {release.changes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
