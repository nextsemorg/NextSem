import Link from "next/link";
import { Download, Monitor, Smartphone, ArrowLeft } from "lucide-react";
import { NEXTSEM_WALLPAPERS } from "@/data/nextsemWallpapers";

export const metadata = {
  title: "NextSem Academy Wallpapers | Windows 4K & Mobile 9:16",
  description:
    "13 exclusive NextSem Academy Windows 4K desktop wallpapers with scannable QR codes for matching 9:16 phone wallpapers. Free & open access.",
};

export default function WallpapersGalleryPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 pb-20">
      <header className="border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#070b1a]/90 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="self-start px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-mono font-bold inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>NextSem</span>
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                NextSem Academy Wallpapers (13 Themes)
              </h1>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-mono">
                nextsem.online/wallpapers &bull; 4K Windows (16:9) + Mobile (9:16)
              </p>
            </div>
          </div>
          <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold">
            13 Desktop + 13 Mobile • Open Access
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {NEXTSEM_WALLPAPERS.map((wp) => (
          <div
            key={wp.slug}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1022] overflow-hidden shadow-sm dark:shadow-xl flex flex-col"
          >
            <Link href={`/wallpapers/${wp.slug}`} className="block relative group">
              <img
                src={wp.desktopUrl}
                alt={wp.title}
                loading="lazy"
                className="w-full aspect-video object-cover group-hover:scale-[1.01] transition duration-300"
              />
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/85 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono font-bold">
                {wp.tag}
              </span>
            </Link>
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">{wp.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">{wp.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={wp.desktopUrl}
                  download={`${wp.slug}-windows-4k.png`}
                  className="px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition"
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Windows 4K</span>
                  <Download className="w-3.5 h-3.5" />
                </a>
                <Link
                  href={`/wallpapers/${wp.slug}`}
                  className="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Phone (9:16)</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
