"use client";

import React, { useState, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Video, Sparkles } from "lucide-react";
import { HTML_SHORTS_MAP } from "@/data/htmlShortsMap";

interface LessonShortsPlayerProps {
  lessonId: number;
  slug: string;
  title: string;
  unit: string;
}

export default function LessonShortsPlayer({
  lessonId,
  slug,
  title,
  unit,
}: LessonShortsPlayerProps) {
  const youtubeId = HTML_SHORTS_MAP[slug];
  const cleanTitle = title.replace(/\s*\(Pure HTML\)/gi, "");

  const scenes = [
    {
      label: "01 • HOOK",
      headline: cleanTitle,
      caption: `Master Lesson ${lessonId} in 30 seconds — fast, practical, zero fluff.`,
      accent: "from-emerald-500/25 to-cyan-500/20",
    },
    {
      label: "02 • SYNTAX",
      headline: "Clean HTML5 Structure",
      caption: "Write semantic, readable markup step-by-step in VS Code.",
      accent: "from-cyan-500/25 to-blue-500/20",
    },
    {
      label: "03 • OUTPUT",
      headline: "Instant Browser Preview",
      caption: "Save with Ctrl+S and verify live rendering in Chrome.",
      accent: "from-violet-500/25 to-emerald-500/20",
    },
    {
      label: "04 • TAKEAWAY",
      headline: "Practice Free on NextSem",
      caption: `nextsem.online/html/${slug}`,
      accent: "from-emerald-500/30 to-teal-500/20",
    },
  ];

  const [activeScene, setActiveScene] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || youtubeId) return;
    const timer = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % scenes.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [playing, youtubeId, scenes.length]);

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b101d] p-4 sm:p-6 shadow-sm dark:shadow-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
            <Video size={16} />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              Short Video Lesson (9:16 Reel)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {unit} &bull; Quick 30-second visual recap
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30">
          <Sparkles size={12} />
          <span>{youtubeId ? "YouTube #Shorts" : "Interactive 9:16 Reel"}</span>
        </span>
      </div>

      <div className="flex justify-center">
        {youtubeId ? (
          <div className="w-full max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-slate-700 bg-black shadow-xl">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
              title={`${cleanTitle} - NextSem Short`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="w-full max-w-[320px] aspect-[9/16] rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-[#030712] text-white p-4 flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className={`absolute inset-0 bg-gradient-to-br ${scenes[activeScene].accent} pointer-events-none`} />

            {/* Story Progress Bars */}
            <div className="relative z-10 space-y-3">
              <div className="grid grid-cols-4 gap-1.5">
                {scenes.map((sc, idx) => (
                  <button
                    key={sc.label}
                    type="button"
                    onClick={() => setActiveScene(idx)}
                    aria-label={sc.label}
                    className={`h-1 rounded-full transition-all cursor-pointer ${
                      idx <= activeScene ? "bg-emerald-400" : "bg-slate-700"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-md bg-slate-900/90 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
                  NS • NextSem Shorts
                </span>
                <span className="text-[10px] font-mono text-slate-300">
                  {scenes[activeScene].label}
                </span>
              </div>
            </div>

            {/* Center Visual Slide */}
            <div className="relative z-10 my-auto text-center space-y-3 px-2">
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold">
                HTML5 • Lesson {lessonId}
              </div>
              <h3 className="text-xl font-black leading-snug text-white">
                {scenes[activeScene].headline}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-900/75 border border-slate-700/80 rounded-xl p-3">
                {scenes[activeScene].caption}
              </p>
            </div>

            {/* Reel Controls */}
            <div className="relative z-10 flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveScene((prev) => (prev - 1 + scenes.length) % scenes.length)}
                className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-white cursor-pointer"
                aria-label="Previous scene"
              >
                <SkipBack size={16} />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-lg"
              >
                {playing ? <Pause size={15} /> : <Play size={15} />}
                <span>{playing ? "Pause Reel" : "Play Reel"}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveScene((prev) => (prev + 1) % scenes.length)}
                className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-white cursor-pointer"
                aria-label="Next scene"
              >
                <SkipForward size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
