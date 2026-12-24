"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

interface Props {
  exeFileName: string;
}

const SCENES = [
  {
    id: 1,
    badge: "Step 1 • Download Builder",
    caption: "1. Click 'Download .exe Builder (.bat)' to save the 1-click Windows app compiler.",
  },
  {
    id: 2,
    badge: "Step 2 • Build Real .exe",
    caption: "2. Double-click the .bat file on Windows — it creates your real double-clickable .exe app!",
  },
  {
    id: 3,
    badge: "Step 3 • GitHub Release",
    caption: "3. Open GitHub → Releases → Draft a new release, attach your .exe file & click Publish.",
  },
  {
    id: 4,
    badge: "Step 4 • Paste & Verify",
    caption: "4. Copy the Release link, paste it below, and click 'Verify .exe Release' to unlock!",
  },
  {
    id: 5,
    badge: "NextSem Academy",
    caption: "Thank You for Building Real Windows Apps with NextSem Academy! — Er. Manoj Kumar",
  },
];

export default function ReleaseGuideVideoPlayer({ exeFileName }: Props) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % SCENES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [playing]);

  const scene = SCENES[sceneIdx];
  const progressPct = ((sceneIdx + 1) / SCENES.length) * 100;

  return (
    <div className="rounded-2xl border border-slate-700/80 bg-[#050914] overflow-hidden shadow-lg">
      {/* Top Player Header */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 text-xs">
        <span className="font-black text-sky-300 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Video Guide: How to Create &amp; Submit {exeFileName} Release</span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSceneIdx(0);
              setPlaying(true);
            }}
            className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold inline-flex items-center gap-1 cursor-pointer"
            title="Restart Video"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Animated Viewport */}
      <div className="relative h-48 sm:h-52 flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#071124] via-[#050914] to-[#041a14] overflow-hidden">
        <span className="absolute top-2.5 left-3 px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-[10px] font-black uppercase">
          {scene.badge} ({sceneIdx + 1}/{SCENES.length})
        </span>

        {scene.id === 1 && (
          <div className="flex flex-col items-center gap-3 animate-fade-in">
            <div className="px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-sky-500/30 animate-bounce">
              ⬇ Download {exeFileName} Builder (.bat)
            </div>
            <div className="text-[11px] font-mono text-emerald-300">
              Saving Build-{exeFileName.replace(/\.exe$/i, "")}.bat ... ✓
            </div>
          </div>
        )}

        {scene.id === 2 && (
          <div className="w-full max-w-md rounded-xl border border-slate-700 bg-black/90 p-3 font-mono text-[11px] text-emerald-300 space-y-1 shadow-xl">
            <div className="text-slate-400">C:\Downloads&gt; Build-{exeFileName.replace(/\.exe$/i, "")}.bat</div>
            <div>Building {exeFileName} using Windows .NET Compiler...</div>
            <div className="text-sky-300 font-bold">SUCCESS! Created {exeFileName} ✓</div>
          </div>
        )}

        {scene.id === 3 && (
          <div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-900/90 p-3 space-y-2 text-xs">
            <div className="flex items-center justify-between font-bold text-slate-200">
              <span>GitHub → Releases → v1.0</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950 text-[10px] font-black">
                Publish Release
              </span>
            </div>
            <div className="border border-dashed border-sky-400/60 rounded-lg p-2 text-center text-sky-300 font-mono text-[11px]">
              📎 Attached: {exeFileName}
            </div>
          </div>
        )}

        {scene.id === 4 && (
          <div className="w-full max-w-md flex flex-col gap-2">
            <div className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-[11px] font-mono text-slate-300 truncate">
              https://github.com/you/you.github.io/releases/tag/v1.0
            </div>
            <div className="self-center px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/25">
              ✓ .exe Release Verified — Next Lesson Unlocked!
            </div>
          </div>
        )}

        {scene.id === 5 && (
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-950 border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.55)] animate-pulse">
              <span className="text-lg font-black text-emerald-400">NS</span>
            </div>
            <div className="text-lg sm:text-xl font-black text-white tracking-tight">
              Thank You! • <span className="text-emerald-400">NextSem Academy</span>
            </div>
            <div className="text-[11px] font-bold text-slate-300">
              Keep Building Real Applications • Er. Manoj Kumar
            </div>
          </div>
        )}
      </div>

      {/* Progress Bar + Scene Selector */}
      <div className="h-1 bg-slate-800 w-full">
        <div
          className="h-full bg-emerald-400 transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Live Captions Bar */}
      <div className="px-3.5 py-2.5 bg-slate-950 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800">
        <p className="text-xs font-bold text-amber-200">{scene.caption}</p>
        <div className="flex items-center gap-1">
          {SCENES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSceneIdx(idx)}
              className={`w-5 h-5 rounded-full text-[10px] font-black cursor-pointer ${
                idx === sceneIdx
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              {s.id}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
