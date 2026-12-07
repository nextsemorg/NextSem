"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  GraduationCap,
  Play,
  Printer,
  Sparkles,
  Terminal,
  UserCheck
} from "lucide-react";
import SeamlessHeroSearch from "@/components/SeamlessHeroSearch";
import WindowsIcon from "@/components/WindowsIcon";
import {
  CLASSROOM_LAB_GUIDES,
  COMPLETE_TRACKS,
  RESEARCH_ITEMS
} from "@/data/rolePathwaysData";

type RolePathway = "student" | "teacher" | "researcher";

const ROLE_TABS: Array<{
  id: RolePathway;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "student",
    label: "Student",
    subtitle: "Guided Zero-Login Tracks",
    icon: UserCheck
  },
  {
    id: "teacher",
    label: "Teacher",
    subtitle: "Lab Guides & Syllabus",
    icon: GraduationCap
  },
  {
    id: "researcher",
    label: "Researcher",
    subtitle: "Systems, .NET/C++ & Data",
    icon: Cpu
  }
];

export default function SimpleHeroClient() {
  const [activeRole, setActiveRole] = useState<RolePathway>("student");
  const [selectedId, setSelectedId] = useState<string>("html");
  const [showSampleOutput, setShowSampleOutput] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedTrack =
    COMPLETE_TRACKS.find((t) => t.id === selectedId) ?? COMPLETE_TRACKS[0];

  const handleCopy = async (key: string, path: string) => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}${path}`
        : `https://nextsem.online${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="flex-1 flex flex-col w-full bg-slate-50 dark:bg-[#17181c] text-slate-900 dark:text-white font-sans">
      {/* 1. CLEAN NO-LOGIN HERO + ROLE PATHWAY SWITCHER */}
      <section className="pt-8 pb-10 sm:pt-12 sm:pb-12 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#1d1f26] dark:to-[#17181c]">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#04AA6D]/10 border border-[#04AA6D]/30 text-xs font-bold text-[#04AA6D]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Free • No Login Required • Student, Teacher &amp; Researcher Ready</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            What do you want to{" "}
            <span className="text-[#04AA6D]">learn today?</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Choose your pathway below — guided W3Schools-style{" "}
            <strong className="text-slate-900 dark:text-white">Try it Yourself »</strong>{" "}
            tracks,{" "}
            <span className="inline-flex items-center gap-1 text-slate-900 dark:text-white font-semibold">
              <WindowsIcon className="w-3.5 h-3.5 text-[#04AA6D]" /> Windows 11
            </span>{" "}
            classroom lab guides, and CS systems architecture references.
          </p>

          {/* Role Pathway Selector (44px+ touch targets) */}
          <div
            role="tablist"
            aria-label="Choose your learning pathway"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-3xl mx-auto pt-1"
          >
            {ROLE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeRole === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveRole(tab.id)}
                  className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#04AA6D] border-[#04AA6D] text-white shadow-lg shadow-[#04AA6D]/25"
                      : "bg-white dark:bg-[#1f2128] border-slate-200 dark:border-white/10 hover:border-[#04AA6D]/60 text-slate-900 dark:text-white"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#04AA6D]/10 text-[#04AA6D]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold leading-tight">
                      {tab.label}
                    </div>
                    <div
                      className={`text-[11px] font-medium truncate ${
                        isActive
                          ? "text-white/90"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {tab.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto pt-1">
            <SeamlessHeroSearch />
          </div>
        </div>
      </section>

      {/* 2. ROLE-SPECIFIC PATHWAY WORKSPACE */}
      {activeRole === "student" && (
        <>
          {/* Student Quick Track Pill Picker + W3Schools-style Interactive Preview */}
          <section className="py-10 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#141519]">
            <div className="max-w-5xl mx-auto space-y-8">
              {/* Quick Pill Picker */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {COMPLETE_TRACKS.map((track) => {
                  const active = track.id === selectedTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(track.id);
                        setShowSampleOutput(false);
                      }}
                      className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#04AA6D] text-white shadow-lg shadow-[#04AA6D]/25"
                          : "bg-slate-100 dark:bg-white/[0.05] hover:bg-slate-200 dark:hover:bg-white/[0.1] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10"
                      }`}
                    >
                      {track.shortName}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 space-y-4 text-center lg:text-left">
                  <span className="inline-block px-3 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-extrabold uppercase tracking-wider">
                    {selectedTrack.lessonsCount} • Complete Track
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {selectedTrack.name}
                  </h2>
                  <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedTrack.tagline}
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                    <Link
                      href={selectedTrack.href}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors"
                    >
                      <span>Start Learning {selectedTrack.shortName}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href={selectedTrack.hubHref}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-900 dark:text-slate-100 font-bold text-sm border border-slate-200 dark:border-white/10 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-[#04AA6D]" />
                      <span>All Topics</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-[#04AA6D]" />
                      <span>{selectedTrack.sampleTitle}</span>
                    </h3>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      No login required
                    </span>
                  </div>

                  <pre className="p-4 rounded-lg bg-[#111318] border-l-4 border-[#04AA6D] text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto leading-relaxed">
                    <code>{selectedTrack.sampleCode}</code>
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowSampleOutput((s) => !s)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm cursor-pointer transition-colors"
                    >
                      <Play className="w-4 h-4" />
                      <span>
                        {showSampleOutput ? "Hide Output" : "Try it Yourself »"}
                      </span>
                    </button>
                    <Link
                      href={selectedTrack.href}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-sm font-bold text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D]"
                    >
                      <span>Open Lesson 1</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {showSampleOutput && (
                    <div className="p-3 rounded-lg bg-[#0f172a] border border-white/10">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                        <Terminal className="w-3 h-3 text-[#04AA6D]" />
                        <span>Output</span>
                      </div>
                      <pre className="font-mono text-xs sm:text-sm text-emerald-300 whitespace-pre-wrap">
                        {selectedTrack.sampleOutput}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {activeRole === "teacher" && (
        <section className="py-10 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#141519]">
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block px-3 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-extrabold uppercase tracking-wider">
                  Teacher Pathway • Classroom Ready
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Classroom Lab Guides &amp; Shareable Lesson Links
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Copy zero-login lesson URLs for Google Classroom or print the syllabus overview.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => typeof window !== "undefined" && window.print()}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-900 dark:text-slate-100 text-sm font-bold border border-slate-200 dark:border-white/10 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#04AA6D]" />
                  <span>Print Overview</span>
                </button>
                <Link
                  href="/teacher/"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white text-sm font-bold transition-colors"
                >
                  <span>Full Teacher Hub</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CLASSROOM_LAB_GUIDES.map((guide) => (
                <div
                  key={guide.id}
                  className="p-5 rounded-xl bg-slate-50 dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-bold">
                        {guide.level}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {guide.duration}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
                    <Link
                      href={guide.href}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white text-xs font-bold"
                    >
                      <span>Open Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleCopy(guide.id, guide.href)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg bg-white dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.12] text-slate-900 dark:text-slate-100 text-xs font-bold border border-slate-200 dark:border-white/10 cursor-pointer"
                    >
                      {copiedKey === guide.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#04AA6D]" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#04AA6D]" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeRole === "researcher" && (
        <section className="py-10 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#141519]">
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block px-3 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-extrabold uppercase tracking-wider">
                  Researcher Pathway • Systems &amp; Architecture
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  CS Systems, .NET / C++ Architecture &amp; Open Datasets
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Dive into C++20 STL, .NET 9 Clean Architecture, language specs, and open benchmark datasets.
                </p>
              </div>
              <Link
                href="/research/"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white text-sm font-bold shrink-0 transition-colors"
              >
                <span>Open Research Hub</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {RESEARCH_ITEMS.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-xl bg-slate-50 dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-bold">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {item.subtitle}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D]"
                    >
                      <span>Open Specification</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D]"
                    >
                      <span>Explore Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. ALL COMPLETE TRACKS DIRECTORY */}
      <section className="py-12 px-4 sm:px-6 max-w-6xl mx-auto w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              All Complete Courses
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Every subject below has complete lessons ready to read right now — zero login walls.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/full-stack-web-development-roadmap/"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-white dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 hover:border-[#04AA6D]/70 text-xs sm:text-sm font-bold text-slate-900 dark:text-white transition-colors"
            >
              <span>Full-Stack Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#04AA6D]" />
            </Link>
            <Link
              href="/bca/practical/"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-white dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 hover:border-[#04AA6D]/70 text-xs sm:text-sm font-bold text-slate-900 dark:text-white transition-colors"
            >
              <span>50-Day Labs</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#04AA6D]" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMPLETE_TRACKS.map((track) => (
            <Link
              key={track.id}
              href={track.href}
              className="group min-h-[44px] p-5 rounded-xl bg-white dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 hover:border-[#04AA6D]/70 transition-all flex flex-col justify-between gap-4 shadow-sm"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#04AA6D] transition-colors">
                    {track.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-bold shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{track.lessonsCount}</span>
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {track.tagline}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#04AA6D]">
                <span>Learn {track.shortName}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
