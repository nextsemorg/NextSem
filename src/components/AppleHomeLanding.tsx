"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth, signInWithGoogle } from "@/lib/firebase";
import AppleTracksLanding from "@/components/AppleTracksLanding";
import {
  ArrowRight,
  CheckCircle2,
  CloudUpload,
  Globe,
  Monitor,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

const HERO_TABS = [
  {
    id: "html",
    label: "HTML5",
    file: "index.html",
    code: `<h1>Hello, NextSem!</h1>\n<p>Built in Windows 11</p>\n<a href="#live">Live on github.io ↗</a>`,
    outputTitle: "Hello, NextSem!",
    outputSub: "Built in Windows 11 • Live on github.io ↗",
    href: "/html",
  },
  {
    id: "vba",
    label: "Libre VBA",
    file: "Module1.bas",
    code: `Sub SmartReport()\n    For i = 1 To 3\n        MsgBox "Step " & i\n    Next i\nEnd Sub`,
    outputTitle: "LibreOffice 24.8 MsgBox",
    outputSub: "Step 1  |  Step 2  |  Step 3",
    href: "/libre/vba",
  },
  {
    id: "cli",
    label: "Win11 CLI",
    file: "cmd.exe",
    code: `C:\\NextSem> mkdir my-app\nC:\\NextSem> cd my-app\nC:\\NextSem\\my-app> git init`,
    outputTitle: "Initialized empty Git repository",
    outputSub: "Ready to push to GitHub Pages!",
    href: "/cli",
  },
];

export default function AppleHomeLanding() {
  const [user, setUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // Auto-cycle hero preview tabs gently every 4.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % HERO_TABS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleGoogleStart = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch {
      // ignore cancelled popup
    } finally {
      setSigningIn(false);
    }
  };

  const tab = HERO_TABS[activeTab];

  return (
    <div className="w-full bg-[#030712] text-white overflow-x-hidden">
      {/* 1. APPLE-GRADE HERO SECTION */}
      <section className="relative max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24 text-center">
        {/* Ambient Radial Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-40 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.65) 0%, rgba(56,189,248,0.4) 45%, rgba(168,85,247,0.25) 75%, transparent 90%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 text-xs font-black tracking-widest uppercase text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            NEXTSEM ACADEMY • FREE INTERACTIVE CODING PLATFORM
          </span>

          <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.03] bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent">
            Learn Coding.
            <br />
            Ship Live to GitHub.
          </h1>

          <p className="mt-5 text-base sm:text-2xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
            Zero-clutter visual lessons, editable{" "}
            <span className="text-sky-400 font-bold">Windows 11 IDEs</span>, and{" "}
            <span className="text-emerald-400 font-bold">1-click GitHub Pages</span>{" "}
            for every student.
          </p>

          {/* Primary Hero CTAs */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {user ? (
              <Link
                href="/practical"
                className="inline-flex items-center gap-2.5 min-h-[56px] px-8 rounded-full bg-white text-slate-950 hover:bg-emerald-400 font-black text-base shadow-[0_0_50px_rgba(255,255,255,0.25)] transition-all hover:scale-[1.03]"
              >
                <span>Open Practical Portal</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleGoogleStart}
                disabled={signingIn}
                className="inline-flex items-center gap-3 min-h-[56px] px-8 rounded-full bg-white text-slate-950 hover:bg-emerald-400 font-black text-base shadow-[0_0_50px_rgba(255,255,255,0.25)] transition-all hover:scale-[1.03] cursor-pointer disabled:opacity-60"
              >
                <span>{signingIn ? "Signing in..." : "Start Free with Google"}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}

            <Link
              href="/html"
              className="inline-flex items-center gap-2 min-h-[56px] px-7 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.1] text-white font-bold text-base backdrop-blur-xl transition-all"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>Try HTML5 IDE</span>
            </Link>

            <Link
              href="/libre/vba"
              className="inline-flex items-center gap-2 min-h-[56px] px-7 rounded-full border border-sky-400/35 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 font-bold text-base transition-all"
            >
              <Zap className="w-4 h-4" />
              <span>VBA (20 Lessons)</span>
            </Link>
          </div>

          {/* Interactive Live Code + Output Showcase */}
          <div className="mt-14 max-w-4xl mx-auto rounded-[32px] border border-white/15 bg-white/[0.03] backdrop-blur-2xl p-4 sm:p-6 shadow-[0_30px_100px_-20px_rgba(16,185,129,0.25)] text-left">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-xs font-mono text-slate-400">{tab.file}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {HERO_TABS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(i)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-black transition cursor-pointer ${
                      activeTab === i
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-white/[0.05] text-slate-300 hover:bg-white/[0.1]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="rounded-2xl bg-[#090d14] border border-white/10 p-4 font-mono text-xs sm:text-sm text-emerald-300 leading-relaxed min-h-[130px] flex items-center">
                <pre className="whitespace-pre-wrap w-full">{tab.code}</pre>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-emerald-500/15 to-sky-500/10 border border-emerald-400/30 p-5 flex flex-col justify-between min-h-[130px]">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                    LIVE OUTPUT PREVIEW
                  </span>
                  <div className="mt-1 text-lg sm:text-xl font-black text-white">
                    {tab.outputTitle}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-slate-300 font-medium">
                    {tab.outputSub}
                  </div>
                </div>
                <div className="mt-3">
                  <Link
                    href={tab.href}
                    className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-300 hover:underline"
                  >
                    <span>Open Interactive Track</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Apple-style Feature Pills */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 flex items-start gap-3.5">
              <Monitor className="w-6 h-6 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-black text-sm text-white">Windows 11 Pro IDEs</div>
                <div className="text-xs text-slate-400 mt-1">
                  Edit &amp; run HTML5 or StarBasic right inside authentic Win11 windows.
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 flex items-start gap-3.5">
              <CloudUpload className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-black text-sm text-white">1-Click GitHub Pages</div>
                <div className="text-xs text-slate-400 mt-1">
                  Push every lesson live with automatic CDN checks &amp; Portfolio Index.
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 flex items-start gap-3.5">
              <Terminal className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-black text-sm text-white">100% Free &amp; Visual</div>
                <div className="text-xs text-slate-400 mt-1">
                  Step-by-step roadmap from CLI &amp; Macros to Full-Stack React &amp; Node.js.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. APPLE MACBOOK NEO STYLE SCROLL-COLOR-SHIFTING TRACKS SHOWCASE */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pb-16">
        <AppleTracksLanding
          userName={user?.displayName}
          completedDaysCount={0}
        />
      </div>

      {/* 3. FINAL CTA BANNER */}
      <section className="max-w-4xl mx-auto px-4 pb-20 text-center">
        <div className="rounded-[36px] border border-emerald-400/30 bg-gradient-to-b from-emerald-500/15 to-white/[0.02] p-8 sm:p-12 shadow-2xl">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Ready to Build Your Portfolio?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
            Start with Step 1 or jump straight into HTML5, VBA, or the Practical Portal.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/practical"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-slate-950 hover:bg-emerald-400 font-black text-sm sm:text-base shadow-xl transition-all"
            >
              <span>Go to Practical Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/full-stack-web-development-roadmap"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.1] text-white font-bold text-sm sm:text-base transition-all"
            >
              <span>View Full Roadmap</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
