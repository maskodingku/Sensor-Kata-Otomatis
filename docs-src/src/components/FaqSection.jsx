import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export default function FaqSection() {
  return (
    <section id="faq" className="border-b border-slate-800/80 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
          <HelpCircle className="h-4 w-4" />
          <span>Pertanyaan Umum (FAQ)</span>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Jawaban Seputar Penggunaan &amp; Pengaturan
        </h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Informasi singkat mengenai cara kerja, instalasi manual, daftar bawaan, serta keamanan
          privasi ekstensi.
        </p>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx < 2}
              className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-5 open:border-blue-500/40 open:bg-slate-900"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition duration-200 group-open:rotate-180 group-open:text-blue-400" />
              </summary>
              <p className="mt-3 border-t border-slate-800/80 pt-3 text-sm leading-relaxed text-slate-300">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
