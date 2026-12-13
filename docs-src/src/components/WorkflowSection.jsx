import { WORKFLOW_STEPS } from '../data/features';

export default function WorkflowSection() {
  return (
    <section id="alur" className="border-b border-slate-800/80 bg-slate-900/25 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            Alur Penggunaan
          </span>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Dari Pengaturan Cepat hingga Kustomisasi Lanjutan
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            Antarmuka dipisah rapi agar popup utama tetap ringkas sementara pengaturan lanjutan
            tersedia di jendela khusus tanpa menumpuk.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-slate-800 bg-slate-950/90 p-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 font-mono text-xs font-bold text-blue-300">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
