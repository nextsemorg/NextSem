import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, Monitor, Smartphone } from "lucide-react";
import { NEXTSEM_WALLPAPERS } from "@/data/nextsemWallpapers";

export function generateStaticParams() {
  return NEXTSEM_WALLPAPERS.map((wp) => ({ slug: wp.slug }));
}

export default async function WallpaperDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const wp = NEXTSEM_WALLPAPERS.find((item) => item.slug === slug);
  if (!wp) return notFound();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 pb-20">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#070b1a]/90 backdrop-blur sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <Link
            href="/wallpapers"
            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-mono font-bold inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All 13 Wallpapers</span>
          </Link>
          <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-bold">
            NextSem Academy • 9:16 Phone Fit
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        <div className="text-center space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold">
            {wp.tag}
          </span>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">{wp.title}</h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{wp.description}</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="w-full max-w-[340px] rounded-[28px] border-4 border-slate-300 dark:border-slate-800 overflow-hidden shadow-2xl bg-slate-950">
            <img
              src={wp.mobileUrl}
              alt={`${wp.title} Mobile Wallpaper`}
              className="w-full aspect-[9/16] object-cover"
            />
          </div>

          <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={wp.mobileUrl}
              download={`${wp.slug}-mobile-9x16.png`}
              className="px-4 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-mono font-bold flex items-center justify-center gap-2 shadow-lg transition"
            >
              <Smartphone className="w-4 h-4" />
              <span>Download Phone (9:16)</span>
              <Download className="w-4 h-4" />
            </a>
            <a
              href={wp.desktopUrl}
              download={`${wp.slug}-windows-4k.png`}
              className="px-4 py-3.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm font-mono font-bold flex items-center justify-center gap-2 transition"
            >
              <Monitor className="w-4 h-4" />
              <span>Windows 4K (16:9)</span>
              <Download className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 text-center max-w-md">
            Tip: Tap <strong>Download Phone (9:16)</strong> or press and hold the preview image to save directly to your phone gallery and set as Lock Screen / Home Screen.
          </p>
        </div>
      </main>
    </div>
  );
}
