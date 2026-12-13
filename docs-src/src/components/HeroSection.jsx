import { ArrowDownRight, Download, ShieldCheck } from 'lucide-react';
import { SITE_META } from '../data/siteMeta';
import InteractivePreviewCard from './InteractivePreviewCard';

const QUICK_STATS = [
  { label: 'Entri Bawaan ID', value: '1.075 kata' },
  { label: 'Dataset EN & Global', value: '518 entri' },
  { label: 'Pola Sensor', value: '3 mode' },
  { label: 'Pemrosesan', value: '100% Lokal' }
];

export default function HeroSection() {
  return (
    <section
      id="top"
      className="bg-grid-pattern relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-blue-600/10 via-transparent to-transparent" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Ekstensi Chrome {SITE_META.manifestVersion} • Versi {SITE_META.releaseTag}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-tight">
            Saring Kata Tidak Pantas &amp; Spoiler Web{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Secara Otomatis
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            <strong>{SITE_META.name}</strong> menyembunyikan dan memformat kata sensitif di seluruh
            halaman web secara real-time. Dilengkapi preset Bahasa Indonesia (1.075 kata),
            English (EN), Narkotika (Global), daftar custom per kategori, impor file/URL{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-sm text-blue-300">.txt</code>,
            serta kustomisasi gaya teks penuh.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={SITE_META.latestZipUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 transition hover:bg-blue-500"
            >
              <Download className="h-4 w-4" />
              Unduh {SITE_META.latestZipName}
            </a>
            <a
              href="#instalasi"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              Panduan Instalasi
              <ArrowDownRight className="h-4 w-4 text-blue-400" />
            </a>
            <a
              href="#galeri"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              Lihat 8 Screenshot UI
            </a>
          </div>

          <dl className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {QUICK_STATS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-800/90 bg-slate-900/70 px-3.5 py-3"
              >
                <dt className="text-[11px] font-medium text-slate-400">{item.label}</dt>
                <dd className="mt-0.5 text-sm font-bold text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <InteractivePreviewCard />
        </div>
      </div>
    </section>
  );
}
