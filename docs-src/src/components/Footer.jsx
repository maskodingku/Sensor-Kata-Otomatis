import { SITE_META } from '../data/siteMeta';

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <img
            src={SITE_META.iconPath}
            alt={SITE_META.name}
            className="h-8 w-8 rounded-lg border border-slate-800 bg-slate-900 p-1"
          />
          <div>
            <p className="font-semibold text-slate-200">
              {SITE_META.name} ({SITE_META.releaseTag})
            </p>
            <p className="text-xs text-slate-500">
              Dibuat oleh {SITE_META.author} • {SITE_META.manifestVersion}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <a
            href={SITE_META.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-blue-400"
          >
            Repository GitHub
          </a>
          <a
            href={SITE_META.releasesUrl}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-blue-400"
          >
            GitHub Releases
          </a>
          <a href="#top" className="transition hover:text-blue-400">
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
