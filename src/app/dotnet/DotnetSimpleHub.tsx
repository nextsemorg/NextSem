"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Terminal, ArrowRight, BookOpen, Search, Sparkles, 
  ExternalLink, Code2, Layers, CheckCircle2
} from "lucide-react";
import Header from "@/components/Header";
import DotnetHeader from "@/components/DotnetHeader";
import Footer from "@/components/Footer";
import WindowsIcon from "@/components/WindowsIcon";
import { 
  NextSemMarkIcon, 
  NextSemEmeraldSparkleIcon, 
  NextSemTerminalIcon 
} from "@/components/icons/NextSemIconPack";
import { DOTNET_LESSONS, DOTNET_SPRINTS } from "@/data/dotnetPracticalData";

export default function DotnetSimpleHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSprint, setSelectedSprint] = useState<number | "all">("all");

  const filtered = DOTNET_LESSONS.filter((item) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.day.toString() === query ||
      `day ${item.day}`.includes(query);
    const matchesSprint = selectedSprint === "all" || item.sprint === selectedSprint;
    return matchesSearch && matchesSprint;
  });

  return (
    <div className="min-h-screen bg-[#17181c] text-white flex flex-col antialiased selection:bg-purple-600 selection:text-white">
      {/* GOOGLE FONTS: Outfit (Headings) + Plus Jakarta Sans (Reading) + JetBrains Mono (Code) */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Outfit:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" 
        rel="stylesheet" 
      />

      <style jsx global>{`
        body {
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
          background-color: #17181c;
        }
        h1, h2, h3, .heading-font {
          font-family: 'Outfit', sans-serif;
        }
        code, pre, .mono-font {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>

      {/* GLOBAL NEXTSEM DOTNET HEADER */}
      <DotnetHeader subtitle="dotnet lessons by NextSem" />

      {/* HERO SECTION - SIGNATURE NEXTSEM DARK THEME */}
      <section className="relative pt-12 pb-8 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-[#1a1b22] to-[#17181c]">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          
          {/* Top Brand Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-300 font-semibold shadow-inner">
              <NextSemMarkIcon size={18} glow={true} />
              <span className="text-purple-400 font-bold uppercase tracking-wider text-[11px]">NextSem .NET Academy</span>
              <span className="text-slate-500">•</span>
              <span>50-Day Enterprise C# Labs</span>
              <NextSemEmeraldSparkleIcon size={13} className="animate-pulse" />
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
            Master .NET 9 &amp; Modern C#{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-300">
              by Building Real Code.
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Zero fluff, production-grade hands-on coding labs. Verified on your{" "}
            <span className="text-white font-medium inline-flex items-center gap-1">
              <WindowsIcon className="w-3.5 h-3.5 text-cyan-400" /> Windows 11 PC
            </span>{" "}
            using standard VS Code &amp; .NET CLI.
          </p>

          {/* Fast Search Input */}
          <div className="pt-2 max-w-xl mx-auto relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, keyword, or day (e.g. Day 1, LINQ, Web API)..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-purple-500/80 focus:bg-white/[0.07] transition-all shadow-lg shadow-black/30 font-medium"
            />
          </div>

          {/* Sprint Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <button
              onClick={() => setSelectedSprint("all")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedSprint === "all"
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                  : "bg-white/[0.03] text-slate-400 border border-white/5 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              All 50 Days
            </button>
            {DOTNET_SPRINTS.map((s) => (
              <button
                key={s.sprintNumber}
                onClick={() => setSelectedSprint(s.sprintNumber)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  selectedSprint === s.sprintNumber
                    ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                    : "bg-white/[0.03] text-slate-400 border border-white/5 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <span>{s.badge}</span>
                <span className="hidden sm:inline text-slate-500 text-[10px]">({s.daysRange})</span>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* LESSONS BENTO GRID */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-6">
          <div className="text-xs sm:text-sm font-semibold text-slate-400">
            Showing <span className="text-white font-extrabold">{filtered.length}</span> Interactive Practical Lessons
          </div>
          <Link
            href="/worksheets/dotnet/index.html"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Printable Laser Worksheets</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((lesson) => {
            const dayNumStr = lesson.day < 10 ? `0${lesson.day}` : `${lesson.day}`;
            return (
              <div
                key={lesson.id}
                className="group rounded-2xl bg-white/[0.02] border border-white/10 hover:border-purple-500/40 p-5 transition-all hover:bg-white/[0.04] flex flex-col justify-between"
              >
                <div>
                  {/* Top Meta Bar */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-black mono-font">
                        DAY {dayNumStr}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        Sprint {lesson.sprint} • {lesson.estimatedTime}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white/[0.04] text-slate-400 border border-white/5">
                      {lesson.category}
                    </span>
                  </div>

                  {/* Lesson Title */}
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-purple-300 transition-colors leading-snug mb-2">
                    {lesson.title}
                  </h3>

                  {/* Short Overview */}
                  <p className="text-xs text-slate-400 font-normal line-clamp-2 leading-relaxed mb-4">
                    {lesson.concept.overview}
                  </p>

                  {/* Terminal CLI Command Box */}
                  {lesson.practicalLab?.cliCommand && (
                    <div className="mb-4 bg-black/40 border border-white/5 rounded-xl px-3 py-2 flex items-center justify-between text-[11px] mono-font text-slate-300">
                      <div className="flex items-center gap-2 truncate">
                        <Terminal className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        <span className="truncate">{lesson.practicalLab.cliCommand}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-bold shrink-0 ml-2">Terminal</span>
                    </div>
                  )}
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                  <Link
                    href={`/dotnet/${lesson.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/20"
                  >
                    <span>Start Day {lesson.day} Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/worksheets/dotnet/day${dayNumStr}.html`}
                    target="_blank"
                    title="View Printable Laser Worksheet"
                    className="p-2.5 rounded-xl border border-white/10 hover:border-purple-500/40 hover:bg-purple-500/10 text-slate-400 hover:text-purple-300 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* GLOBAL FOOTER */}
      <Footer />
    </div>
  );
}
