import { useState } from 'react';
import { Download, ExternalLink, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteMeta';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={SITE_META.iconPath}
            alt={SITE_META.name}
            className="h-9 w-9 rounded-lg border border-slate-700/80 bg-slate-900 p-1"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-white sm:text-base">
                {SITE_META.name}
              </span>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[11px] font-semibold text-blue-300">
                {SITE_META.releaseTag}
              </span>
            </div>
            <p className="hidden text-xs text-slate-400 sm:block">
              Chrome Extension ({SITE_META.manifestVersion})
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex">
          <a
            href={SITE_META.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
          >
            GitHub
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </a>
          <a
            href={SITE_META.releasesUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-blue-950/50 transition hover:bg-blue-500"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh Rilis
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 transition hover:text-white lg:hidden"
          aria-label="Buka navigasi"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-slate-800 pt-3">
              <a
                href={SITE_META.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-900 py-2 text-center text-xs font-medium text-slate-200"
              >
                GitHub Repo
              </a>
              <a
                href={SITE_META.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-lg bg-blue-600 py-2 text-center text-xs font-semibold text-white"
              >
                Unduh {SITE_META.releaseTag}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
