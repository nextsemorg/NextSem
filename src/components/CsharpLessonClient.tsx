"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Copy,
  Check,
  Play,
  Terminal,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Home,
  Layers
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { CsharpLesson, csharpLessons } from "@/data/csharpLessonsData";
import { safeInstantCopy } from "@/lib/clipboard";

interface CsharpLessonClientProps {
  lesson: CsharpLesson;
}

const GROUPS: CsharpLesson["group"][] = [
  "C# Tutorial",
  "C# Methods",
  "C# Classes",
  "C# Data Structures",
  "C# Advanced (.NET 8+)"
];

function getShuffledOptions(options: string[], seed: number): string[] {
  const arr = [...options];
  let s = seed * 9301 + 49297;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function CsharpLessonClient({ lesson }: CsharpLessonClientProps) {
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activeRunnerIdx, setActiveRunnerIdx] = useState<number | null>(null);
  const [runnerCode, setRunnerCode] = useState<Record<number, string>>({});
  const [runnerRan, setRunnerRan] = useState<Record<number, boolean>>({});

  // Exercise state
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setActiveRunnerIdx(null);
    setRunnerCode({});
    setRunnerRan({});
    setSelectedOption(null);
    setSubmitted(false);
    setShowHint(false);
    setTopicsOpen(false);
  }, [lesson.slug]);

  const currentIdx = csharpLessons.findIndex((l) => l.slug === lesson.slug);
  const prevLesson = currentIdx > 0 ? csharpLessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < csharpLessons.length - 1
      ? csharpLessons[currentIdx + 1]
      : null;

  const handleCopy = async (code: string, idx: number) => {
    await safeInstantCopy(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  const handleOpenRunner = (idx: number, initialCode: string) => {
    if (activeRunnerIdx === idx) {
      setActiveRunnerIdx(null);
      return;
    }
    setRunnerCode((prev) => ({ ...prev, [idx]: prev[idx] ?? initialCode }));
    setRunnerRan((prev) => ({ ...prev, [idx]: true }));
    setActiveRunnerIdx(idx);
  };

  const shuffledOptions = React.useMemo(
    () => getShuffledOptions(lesson.exercise.options, lesson.id),
    [lesson.exercise.options, lesson.id]
  );

  const isCorrect = selectedOption === lesson.exercise.correctAnswer;

  return (
    <div className="min-h-screen bg-[#17181c] text-white flex flex-col antialiased">
      {/* Global Header */}
      <Header />

      {/* Sub-Navigation Bar: Hamburger Topics + Breadcrumb + .NET Labs link */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#121317]/95 backdrop-blur px-3 sm:px-6 py-2.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setTopicsOpen(true)}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-xs sm:text-sm shrink-0 cursor-pointer transition-colors"
              aria-label="Open C# Topics Menu"
            >
              <Menu className="w-4 h-4" />
              <span>Topics</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 truncate"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D] font-semibold shrink-0"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <span className="text-slate-500">❯</span>
              <Link
                href="/cs/"
                className="text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D] font-semibold shrink-0"
              >
                C# Tutorial
              </Link>
              <span className="text-slate-500 hidden sm:inline">❯</span>
              <span className="text-white font-bold truncate hidden sm:inline">
                {lesson.title}
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/dotnet/"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-bold text-slate-200 shrink-0 transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-[#04AA6D]" />
              <span className="hidden sm:inline">50-Day .NET Labs</span>
              <span className="sm:hidden">.NET Labs</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Slide-Over Topics Drawer (Hidden by default on all viewports) */}
      {topicsOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setTopicsOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-[85vw] h-full bg-[#141519] border-r border-white/10 flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#04AA6D]" />
                <span className="font-extrabold text-white text-base">C# Tutorial</span>
              </div>
              <button
                type="button"
                onClick={() => setTopicsOpen(false)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close Topics Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-5">
              {GROUPS.map((group) => {
                const items = csharpLessons.filter((l) => l.group === group);
                return (
                  <div key={group}>
                    <h3 className="px-2.5 pb-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {group}
                    </h3>
                    <ul className="space-y-1">
                      {items.map((item) => {
                        const isActive = item.slug === lesson.slug;
                        return (
                          <li key={item.slug}>
                            <Link
                              href={`/cs/${item.slug}/`}
                              onClick={() => setTopicsOpen(false)}
                              className={`block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                                isActive
                                  ? "bg-[#04AA6D] text-white font-bold"
                                  : "text-slate-200 hover:bg-white/[0.06] hover:text-white"
                              }`}
                            >
                              {item.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* Main W3Schools-Style Lesson Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        {/* Title & Top Prev/Next */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#04AA6D] uppercase tracking-wider">
            <span>{lesson.group}</span>
            <span>•</span>
            <span>Lesson {lesson.id} of {csharpLessons.length}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lesson.title}
          </h1>

          <div className="flex items-center justify-between gap-3 pt-1">
            {prevLesson ? (
              <Link
                href={`/cs/${prevLesson.slug}/`}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </Link>
            ) : (
              <Link
                href="/dotnet/"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 font-bold text-sm transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>.NET Hub</span>
              </Link>
            )}

            {nextLesson ? (
              <Link
                href={`/cs/${nextLesson.slug}/`}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                href="/dotnet/"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors"
              >
                <span>50-Day .NET Labs</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Intro Banner */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#04AA6D]/10 border-l-4 border-[#04AA6D] text-slate-100 text-base leading-relaxed">
          {lesson.intro}
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {lesson.sections.map((section, idx) => (
            <section
              key={idx}
              className="pt-6 border-t border-white/10 space-y-4"
            >
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {section.heading}
              </h2>

              {section.points && (
                <ul className="space-y-2 text-base text-slate-100 list-disc pl-5">
                  {section.points.map((pt, pIdx) => (
                    <li key={pIdx} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-white/[0.06] text-white font-bold">
                      <tr>
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-4 py-3 border-b border-white/10">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-200">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white/[0.03]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 ${
                                cIdx === 0 ? "font-mono font-bold text-[#04AA6D]" : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* W3Schools-Style Example Card */}
              {section.example && (
                <div className="p-4 sm:p-5 rounded-xl bg-[#1f2128] border border-white/10 space-y-4 shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">
                      {section.example.title || "Example"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleCopy(section.example!.code, idx)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-bold text-slate-200 cursor-pointer transition-colors"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#04AA6D]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-4 rounded-lg bg-[#111318] border-l-4 border-[#04AA6D] text-sm font-mono text-slate-100 overflow-x-auto leading-relaxed">
                    <code>{section.example.code}</code>
                  </pre>

                  {section.example.explanation && (
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {section.example.explanation}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenRunner(idx, section.example!.code)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm cursor-pointer transition-colors"
                    >
                      <Play className="w-4 h-4" />
                      <span>
                        {activeRunnerIdx === idx ? "Hide Output" : "Try it Yourself »"}
                      </span>
                    </button>
                  </div>

                  {/* Inline Interactive Output / Sandbox Panel */}
                  {activeRunnerIdx === idx && (
                    <div className="mt-3 p-4 rounded-xl bg-[#0d0f13] border border-[#04AA6D]/40 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#04AA6D] uppercase tracking-wider">
                          <Terminal className="w-3.5 h-3.5" />
                          <span>C# Interactive Playground (.NET 8/9)</span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setRunnerRan((prev) => ({ ...prev, [idx]: true }))
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#04AA6D] hover:bg-[#039861] text-white text-xs font-bold cursor-pointer"
                        >
                          <Play className="w-3 h-3" />
                          <span>Run »</span>
                        </button>
                      </div>

                      <textarea
                        value={runnerCode[idx] ?? section.example.code}
                        onChange={(e) =>
                          setRunnerCode((prev) => ({ ...prev, [idx]: e.target.value }))
                        }
                        rows={Math.min(12, Math.max(4, (runnerCode[idx] ?? section.example.code).split("\n").length + 1))}
                        spellCheck={false}
                        className="w-full p-3 rounded-lg bg-[#17181c] border border-white/10 font-mono text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-[#04AA6D]"
                      />

                      {runnerRan[idx] && (
                        <div className="p-3 rounded-lg bg-black/60 border border-white/10">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                            Terminal Output (dotnet run)
                          </div>
                          <pre className="font-mono text-xs sm:text-sm text-emerald-300 whitespace-pre-wrap">
                            {section.example.output}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Interactive Exercise Check */}
        <section className="p-5 sm:p-6 rounded-2xl bg-[#1f2128] border border-white/10 space-y-4">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-[#04AA6D]" />
            <h2 className="text-xl font-bold text-white">C# Exercise Check</h2>
          </div>

          <p className="text-base font-semibold text-white">
            {lesson.exercise.question}
          </p>

          <div className="space-y-2">
            {shuffledOptions.map((opt) => {
              let style =
                "bg-[#17181c] border-white/10 text-slate-200 hover:border-white/30";
              if (selectedOption === opt) {
                style = "bg-[#04AA6D]/20 border-[#04AA6D] text-white font-bold";
              }
              if (submitted) {
                if (opt === lesson.exercise.correctAnswer) {
                  style =
                    "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold";
                } else if (selectedOption === opt) {
                  style = "bg-rose-500/20 border-rose-500 text-rose-300 font-bold";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => !submitted && setSelectedOption(opt)}
                  className={`w-full text-left min-h-[44px] px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {!submitted ? (
              <button
                type="button"
                disabled={!selectedOption}
                onClick={() => setSubmitted(true)}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] disabled:opacity-40 text-white font-bold text-sm cursor-pointer transition-colors"
              >
                Submit Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSelectedOption(null);
                  setSubmitted(false);
                }}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white font-bold text-sm cursor-pointer"
              >
                Try Again
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-white/10 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>

          {showHint && (
            <p className="text-xs sm:text-sm text-slate-300 bg-black/30 p-3 rounded-lg border border-white/10">
              Hint: {lesson.exercise.hint}
            </p>
          )}

          {submitted && (
            <div
              className={`flex items-center gap-2 text-sm font-bold p-3 rounded-lg ${
                isCorrect
                  ? "bg-emerald-500/15 text-emerald-300"
                  : "bg-rose-500/15 text-rose-300"
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Correct! Well done.</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    Not quite — the correct answer is{" "}
                    <strong className="text-white">{lesson.exercise.correctAnswer}</strong>.
                  </span>
                </>
              )}
            </div>
          )}
        </section>

        {/* Bottom Prev/Next Navigation */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
          {prevLesson ? (
            <Link
              href={`/cs/${prevLesson.slug}/`}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </Link>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <Link
              href={`/cs/${nextLesson.slug}/`}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              href="/dotnet/"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors"
            >
              <span>Explore 50-Day .NET Labs</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </main>

      {/* Standard NextSem Footer */}
      <Footer />
    </div>
  );
}
