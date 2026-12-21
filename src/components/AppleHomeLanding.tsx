"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth, signInWithGoogle } from "@/lib/firebase";
import AppleTracksLanding from "@/components/AppleTracksLanding";
import FollowButton from "@/components/FollowButton";
import InstagramPhotoFeed from "@/components/InstagramPhotoFeed";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Braces,
  Code2,
  Cpu,
  FileCode2,
  GitBranch,
  Globe,
  Heart,
  Layers,
  MessageCircle,
  MoreHorizontal,
  Palette,
  Send,
  Server,
  Terminal,
  Zap,
} from "lucide-react";

const STORY_HIGHLIGHTS = [
  { id: "html", label: "HTML5", href: "/html", icon: <Globe className="w-6 h-6 text-emerald-400" /> },
  { id: "vba", label: "VBA (20)", href: "/libre/vba", icon: <Zap className="w-6 h-6 text-sky-400" /> },
  { id: "cli", label: "Win CLI", href: "/cli", icon: <Terminal className="w-6 h-6 text-emerald-300" /> },
  { id: "css", label: "CSS3", href: "/css", icon: <Palette className="w-6 h-6 text-pink-400" /> },
  { id: "js", label: "JS ES6+", href: "/javascript", icon: <Braces className="w-6 h-6 text-yellow-400" /> },
  { id: "react", label: "React", href: "/react", icon: <Layers className="w-6 h-6 text-cyan-400" /> },
  { id: "node", label: "Node.js", href: "/node", icon: <Server className="w-6 h-6 text-lime-400" /> },
  { id: "git", label: "GitHub", href: "/git", icon: <GitBranch className="w-6 h-6 text-orange-400" /> },
  { id: "writer", label: "Writer", href: "/libre/writer", icon: <FileCode2 className="w-6 h-6 text-amber-400" /> },
  { id: "cpp", label: "C / C++", href: "/cpp", icon: <Code2 className="w-6 h-6 text-violet-400" /> },
  { id: "dotnet", label: ".NET", href: "/dotnet", icon: <Cpu className="w-6 h-6 text-fuchsia-400" /> },
];

const HERO_SLIDES = [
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
  const [activeSlide, setActiveSlide] = useState(0);
  const [heroLiked, setHeroLiked] = useState(true);
  const [heroSaved, setHeroSaved] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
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

  const slide = HERO_SLIDES[activeSlide];

  return (
    <div className="w-full bg-black text-white overflow-x-hidden">
      {/* 1. INSTAGRAM DESKTOP SHELL: FEED (LEFT) + SUGGESTED SIDEBAR (RIGHT) */}
      <section className="max-w-[1060px] mx-auto px-3 sm:px-6 pt-5 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: STORIES TRAY + MAIN FEED POST */}
          <div className="lg:col-span-8 space-y-6">
            {/* Instagram Story Highlights Strip */}
            <div className="rounded-2xl border border-[#262626] bg-[#0a0a0a] px-3 py-3.5 overflow-x-auto scrollbar-none">
              <div className="flex items-start gap-4 w-max">
                {STORY_HIGHLIGHTS.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="flex flex-col items-center gap-1.5 w-[64px] shrink-0 group text-center"
                  >
                    <div className="p-[2.5px] rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] group-hover:scale-105 transition-transform">
                      <div className="w-12 h-12 rounded-full bg-black border-2 border-black flex items-center justify-center">
                        {item.icon}
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-200 truncate max-w-full group-hover:text-white">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Featured Instagram Carousel Post */}
            <article className="rounded-2xl border border-[#262626] bg-[#0a0a0a] overflow-hidden shadow-2xl">
              {/* Post Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#262626]">
                <div className="flex items-center gap-3">
                  <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]">
                    <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-xs font-black text-emerald-400">
                      NS
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-white leading-none">
                      <span>nextsem.academy</span>
                      <BadgeCheck className="w-4 h-4 text-[#0095f6] fill-[#0095f6]/20" />
                    </div>
                    <span className="text-[11px] text-slate-400">
                      Windows 11 Interactive Labs • Free Forever
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <FollowButton targetId="nextsem-academy" targetName="NextSem Academy" compact />
                  <MoreHorizontal className="w-5 h-5 text-slate-400" />
                </div>
              </div>

              {/* Post Visual Carousel Canvas */}
              <div className="p-5 sm:p-7 bg-gradient-to-br from-[#060d18] via-black to-[#0d1117]">
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.06] text-white">
                  Learn Coding.{" "}
                  <span className="bg-gradient-to-r from-emerald-400 via-sky-400 to-fuchsia-400 bg-clip-text text-transparent">
                    Ship Live to GitHub.
                  </span>
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300">
                  Interactive Windows 11 IDEs, zero-clutter lessons, and 1-click GitHub Pages.
                </p>

                {/* Carousel Tab Pills */}
                <div className="mt-5 flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                        activeSlide === idx
                          ? "bg-[#0095f6] text-white"
                          : "bg-[#1a1a1a] text-slate-300 hover:bg-[#262626]"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {/* Live Code + Output Split */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-[#0b0f17] border border-[#262626] p-4 font-mono text-xs text-emerald-300 leading-relaxed min-h-[120px] flex items-center">
                    <pre className="whitespace-pre-wrap w-full">{slide.code}</pre>
                  </div>
                  <div className="rounded-xl bg-[#111827]/70 border border-emerald-500/30 p-4 flex flex-col justify-between min-h-[120px]">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                        LIVE OUTPUT • {slide.file}
                      </span>
                      <div className="mt-1 text-base font-black text-white">
                        {slide.outputTitle}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-300">{slide.outputSub}</div>
                    </div>
                    <Link
                      href={slide.href}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0095f6] hover:underline"
                    >
                      <span>Try {slide.label} Live</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Instagram Carousel Dots */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        activeSlide === idx ? "w-4 bg-[#0095f6]" : "w-1.5 bg-slate-600"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Instagram Post Action Bar */}
              <div className="px-4 py-3 border-t border-[#262626] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setHeroLiked((v) => !v)}
                      aria-label="Like"
                      className="cursor-pointer transition-transform active:scale-125"
                    >
                      <Heart
                        className={`w-6 h-6 ${
                          heroLiked ? "text-rose-500 fill-rose-500" : "text-white hover:text-slate-300"
                        }`}
                      />
                    </button>
                    <Link href="/practical" aria-label="Explore tracks" className="text-white hover:text-slate-300">
                      <MessageCircle className="w-6 h-6" />
                    </Link>
                    <Link href="/html" aria-label="Open HTML5" className="text-white hover:text-slate-300">
                      <Send className="w-6 h-6" />
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHeroSaved((v) => !v)}
                    aria-label="Save"
                    className="cursor-pointer transition-transform active:scale-125"
                  >
                    <Bookmark
                      className={`w-6 h-6 ${
                        heroSaved ? "text-white fill-white" : "text-white hover:text-slate-300"
                      }`}
                    />
                  </button>
                </div>

                <div className="text-xs font-bold text-white">
                  {heroLiked ? "1,248 learners" : "1,247 learners"} building live projects
                </div>
                <p className="text-xs text-slate-300">
                  <span className="font-bold text-white mr-1.5">nextsem.academy</span>
                  Free step-by-step coding tracks with Windows 11 previews &amp; GitHub Pages.{" "}
                  <span className="text-[#0095f6]">#HTML5 #VBA #FullStack #NextSem</span>
                </p>

                {/* Primary CTA Row */}
                <div className="pt-2 flex flex-wrap gap-2.5">
                  {user ? (
                    <Link
                      href="/practical"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0095f6] hover:bg-[#1877f2] text-white font-bold text-xs sm:text-sm transition"
                    >
                      <span>Open Practical Feed</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={handleGoogleStart}
                      disabled={signingIn}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0095f6] hover:bg-[#1877f2] text-white font-bold text-xs sm:text-sm transition cursor-pointer disabled:opacity-60"
                    >
                      <span>{signingIn ? "Signing in..." : "Continue with Google"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  <Link
                    href="/html"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1a1a1a] hover:bg-[#262626] border border-[#262626] text-white font-bold text-xs sm:text-sm transition"
                  >
                    <span>Try HTML5 IDE</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Student Photo & Project Feed (+ New Post + Follow Buttons) */}
            <InstagramPhotoFeed />
          </div>

          {/* RIGHT SIDEBAR (INSTAGRAM DESKTOP PROFILE + SUGGESTED TRACKS) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-5">
            {/* User Profile / Sign-in Card */}
            <div className="rounded-2xl border border-[#262626] bg-[#0a0a0a] p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {user?.photoURL ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "Profile"}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border border-[#262626]"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2px] shrink-0">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-xs font-black text-emerald-400">
                      NS
                    </div>
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white truncate">
                    {user?.displayName || "Guest Learner"}
                  </div>
                  <div className="text-xs text-slate-400 truncate">
                    {user?.email || "Sign in to save progress"}
                  </div>
                </div>
              </div>

              {user ? (
                <Link
                  href="/profile"
                  className="text-xs font-bold text-[#0095f6] hover:text-white shrink-0"
                >
                  Profile
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleStart}
                  disabled={signingIn}
                  className="text-xs font-bold text-[#0095f6] hover:text-white shrink-0 cursor-pointer"
                >
                  Sign In
                </button>
              )}
            </div>

            {/* Suggested Tracks For You */}
            <div className="rounded-2xl border border-[#262626] bg-[#0a0a0a] p-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">Suggested for you</span>
                <Link href="/practical" className="text-xs font-bold text-white hover:text-slate-300">
                  See All
                </Link>
              </div>

              {[
                { title: "HTML5 Interactive", sub: "10 Lessons • Chrome IDE", href: "/html", badge: "Start" },
                { title: "LibreOffice VBA", sub: "20 Lessons • StarBasic", href: "/libre/vba", badge: "Start" },
                { title: "Windows 11 CLI", sub: "100+ CMD Commands", href: "/cli", badge: "Open" },
                { title: "50-Day Practicals", sub: "Full-Stack GitHub Labs", href: "/practical", badge: "Open" },
                { title: "My Progress Dashboard", sub: "All Languages & Portfolios", href: "/profile", badge: "View" },
              ].map((s) => (
                <div key={s.title} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{s.title}</div>
                    <div className="text-[11px] text-slate-400 truncate">{s.sub}</div>
                  </div>
                  <Link
                    href={s.href}
                    className="text-xs font-bold text-[#0095f6] hover:text-white shrink-0"
                  >
                    {s.badge}
                  </Link>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* 2. FULL INTERACTIVE LEARNING FEED BELOW */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pb-16">
        <AppleTracksLanding
          userName={user?.displayName}
          completedDaysCount={0}
        />
      </div>
    </div>
  );
}
