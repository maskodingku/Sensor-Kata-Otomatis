import { CheckCircle2, Database, Lock } from 'lucide-react';
import { PRESET_FILES, PRIVACY_POINTS } from '../data/presetsAndInstall';
import { SITE_META } from '../data/siteMeta';

export default function PresetsAndPrivacySection() {
  return (
    <section
      id="preset-privasi"
      className="border-b border-slate-800/80 bg-slate-900/25 py-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
            <Database className="h-4 w-4" />
            <span>Daftar Kata Bawaan (teks-sensor/)</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            1.593 Entri Terkurasi Siap Pakai
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            Seluruh preset bawaan dapat diaktifkan atau dinonaktifkan kapan saja, diperiksa lewat
            tombol <strong>View</strong>, serta diperbarui langsung dari repository GitHub tanpa
            memasang ulang ekstensi.
          </p>

          <div className="mt-6 space-y-3.5">
            {PRESET_FILES.map((preset) => (
              <div
                key={preset.file}
                className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-white">{preset.label}</h3>
                    <code className="text-xs text-slate-400">{preset.file}</code>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-slate-200">
                      {preset.count.toLocaleString('id-ID')} kata
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        preset.defaultEnabled
                          ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                          : 'border border-slate-700 bg-slate-900 text-slate-400'
                      }`}
                    >
                      {preset.defaultEnabled ? 'Aktif Default' : 'Opsional'}
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{preset.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-xs font-medium text-slate-400">
              Contoh tautan raw untuk fitur <strong>Impor dari URL (.txt)</strong> atau{' '}
              <strong>Add Via URL</strong>:
            </p>
            <code className="mt-1.5 block overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-blue-300">
              {SITE_META.rawIdPresetUrl}
            </code>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-emerald-500/20 bg-slate-950 p-6 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              <Lock className="h-4 w-4" />
              <span>Privasi &amp; Keamanan</span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-white">
              Pemrosesan Lokal di Browser Anda
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Dirancang mengikuti prinsip privasi minimal izin Manifest V3: hanya meminta{' '}
              <code className="rounded bg-slate-900 px-1.5 py-0.5 text-xs text-slate-200">
                storage
              </code>{' '}
              dan izin konten halaman web agar penyensoran berjalan langsung di perangkat Anda.
            </p>

            <ul className="mt-6 space-y-4">
              {PRIVACY_POINTS.map((point) => (
                <li key={point.title} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">{point.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
