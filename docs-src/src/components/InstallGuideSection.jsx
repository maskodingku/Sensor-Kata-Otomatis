import { useState } from 'react';
import { Check, Copy, Download, FolderGit2 } from 'lucide-react';
import { INSTALL_STEPS, REPO_ARCHITECTURE } from '../data/presetsAndInstall';
import { SITE_META } from '../data/siteMeta';

export default function InstallGuideSection() {
  const [copiedUrl, setCopiedUrl] = useState('');

  const handleCopy = (value) => {
    navigator.clipboard?.writeText(value);
    setCopiedUrl(value);
    setTimeout(() => setCopiedUrl(''), 1800);
  };

  return (
    <section id="instalasi" className="border-b border-slate-800/80 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Instalasi Manual
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Cara Pasang di Google Chrome &amp; Microsoft Edge
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
              Ekstensi didistribusikan gratis melalui GitHub Releases menggunakan metode{' '}
              <strong>Load unpacked</strong>.
            </p>

            <div className="mt-6 space-y-3">
              {INSTALL_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {['chrome://extensions/', 'edge://extensions/'].map((url) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => handleCopy(url)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-blue-500/60"
                >
                  {copiedUrl === url ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                  )}
                  <span>{url}</span>
                </button>
              ))}
              <a
                href={SITE_META.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
              >
                <Download className="h-3.5 w-3.5" />
                Halaman Releases
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
                <FolderGit2 className="h-4 w-4" />
                <span>Arsitektur Proyek</span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-white">
                Struktur File Ekstensi &amp; Dokumentasi
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                Sumber aplikasi dokumentasi dipisahkan di <code className="text-blue-300">docs-src/</code>{' '}
                dan dikompilasi ke <code className="text-blue-300">docs/</code>, sedangkan workflow
                rilis GitHub hanya mengemas file inti ekstensi ke dalam <code className="text-slate-300">.zip</code>.
              </p>

              <div className="mt-5 divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-slate-950/80">
                {REPO_ARCHITECTURE.map((entry) => (
                  <div key={entry.name} className="px-4 py-3">
                    <code className="text-xs font-semibold text-blue-300">{entry.name}</code>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{entry.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
