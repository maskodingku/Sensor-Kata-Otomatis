import {
  Activity,
  Database,
  Eye,
  FileText,
  FolderCog,
  Layers,
  Palette,
  RefreshCw
} from 'lucide-react';
import { CENSOR_PATTERNS, CORE_FEATURES } from '../data/features';

const FEATURE_ICONS = {
  'dom-observer': Activity,
  'live-storage': RefreshCw,
  'sensor-default': Database,
  'sensor-custom': FolderCog,
  'word-viewer': Eye,
  'txt-url-import': FileText,
  'style-customization': Palette,
  'reveal-patterns': Layers
};

export default function FeaturesSection() {
  return (
    <section id="fitur" className="border-b border-slate-800/80 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            Kemampuan Inti
          </span>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Dirancang untuk Kontrol Penuh atas Konten yang Anda Baca
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            Seluruh modul bekerja langsung di sisi browser dari daftar bawaan hingga gaya visual
            label sensor tanpa mengganggu tata letak halaman web.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id] || Activity;
            return (
              <article
                key={feature.id}
                className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-blue-500/40 hover:bg-slate-900"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                    {feature.badge}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 md:grid-cols-3">
          {CENSOR_PATTERNS.map((pattern) => (
            <div
              key={pattern.id}
              className="rounded-xl border border-slate-800/80 bg-slate-950/80 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{pattern.label}</span>
                <code className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-semibold text-rose-400">
                  {pattern.example}
                </code>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{pattern.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
