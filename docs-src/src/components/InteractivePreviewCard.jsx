import { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { CENSOR_PATTERNS } from '../data/features';

function maskSampleWord(word, pattern) {
  const chars = Array.from(word);
  const len = chars.length;
  if (pattern === 'full' || len <= 2) return '*'.repeat(len);
  if (pattern === 'first_mid_last' && len > 4) {
    const mid = Math.floor((len - 1) / 2);
    return chars.map((ch, i) => (i === 0 || i === mid || i === len - 1 ? ch : '*')).join('');
  }
  return chars[0] + '*'.repeat(len - 2) + chars[len - 1];
}

export default function InteractivePreviewCard() {
  const [pattern, setPattern] = useState('first_last');
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(true);
  const [transparency, setTransparency] = useState(38);
  const [revealed, setRevealed] = useState(false);

  const sampleWords = {
    spoiler: maskSampleWord('spoiler', pattern),
    kasar: maskSampleWord('kasar', pattern),
    judi: maskSampleWord('judi', pattern)
  };

  const bgAlpha = Math.max(0, Math.min(1, 1 - transparency / 100)).toFixed(2);
  const censorBadgeStyle = {
    color: '#ff1100',
    backgroundColor: `rgba(0, 0, 0, ${bgAlpha})`,
    padding: '2px 5px',
    borderRadius: '4px',
    fontWeight: bold ? 700 : 400,
    fontStyle: italic ? 'italic' : 'normal'
  };

  const renderWord = (original, masked) => (
    <span
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      style={censorBadgeStyle}
      title="Arahkan kursor atau klik untuk melihat teks asli"
      className="cursor-pointer transition-all"
    >
      {revealed ? original : masked}
    </span>
  );

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl shadow-black/50">
      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-blue-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Simulasi Live Sensor &amp; Style Teks
          </span>
        </div>
        <span className="rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] text-slate-400">
          Hover / Klik kata merah
        </span>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 text-sm leading-relaxed text-slate-300">
        <p>
          Hindari {renderWord('spoiler', sampleWords.spoiler)} cerita film terbaru, jauhi komentar
          berkata {renderWord('kasar', sampleWords.kasar)}, serta tautan promosi{' '}
          {renderWord('judi', sampleWords.judi)} online di halaman web mana pun.
        </p>
      </div>

      <div className="mt-4 space-y-3 text-xs">
        <div>
          <span className="mb-1.5 block font-medium text-slate-400">Pola Sensor:</span>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
            {CENSOR_PATTERNS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPattern(item.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-left transition ${
                  pattern === item.id
                    ? 'border-blue-500 bg-blue-500/15 text-blue-200'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-mono font-semibold">{item.example}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBold((prev) => !prev)}
              className={`rounded-md border px-2.5 py-1 font-bold transition ${
                bold
                  ? 'border-blue-500 bg-blue-500/15 text-blue-200'
                  : 'border-slate-800 bg-slate-950 text-slate-400'
              }`}
            >
              Bold
            </button>
            <button
              type="button"
              onClick={() => setItalic((prev) => !prev)}
              className={`rounded-md border px-2.5 py-1 italic transition ${
                italic
                  ? 'border-blue-500 bg-blue-500/15 text-blue-200'
                  : 'border-slate-800 bg-slate-950 text-slate-400'
              }`}
            >
              Italic
            </button>
          </div>

          <label className="flex items-center gap-2 text-slate-400">
            <span>Transparansi Bg: {transparency}%</span>
            <input
              type="range"
              min="0"
              max="100"
              value={transparency}
              onChange={(e) => setTransparency(Number(e.target.value))}
              className="w-24 accent-blue-500"
            />
          </label>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
          <Eye className="h-3.5 w-3.5 text-blue-400" />
          <span>Mode simulasi mencerminkan pengaturan default Style Teks (#ff1100 pada #000000).</span>
        </div>
      </div>
    </div>
  );
}
