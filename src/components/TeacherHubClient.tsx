"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  GraduationCap,
  Home,
  Printer,
  Share2,
  Terminal
} from "lucide-react";
import { CLASSROOM_LAB_GUIDES, COMPLETE_TRACKS } from "@/data/rolePathwaysData";

export default function TeacherHubClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = async (id: string, path: string) => {
    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${path}`
        : `https://nextsem.online${path}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="flex-1 flex flex-col w-full bg-slate-50 dark:bg-[#17181c] text-slate-900 dark:text-white font-sans">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="print:hidden border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#141519] px-4 sm:px-6 py-2.5"
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-semibold">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-[#04AA6D] hover:text-[#039861] underline decoration-[#04AA6D]"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-800 dark:text-slate-100 font-bold">
            Teacher &amp; Classroom Hub
          </span>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="py-10 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#1d1f26] dark:to-[#17181c]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#04AA6D]/10 border border-[#04AA6D]/30 text-xs font-bold text-[#04AA6D]">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Educator Pathway • Zero-Login Classroom Ready</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Teacher Classroom Lab Guides &amp; Syllabus
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Share direct zero-login lesson links with your BCA, MCA, or B.Tech CSE class, run live labs in the browser, or print the complete syllabus overview. Curated by{" "}
              <strong className="text-slate-900 dark:text-white">Er. Manoj Kumar</strong>.
            </p>
          </div>

          <div className="print:hidden flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Syllabus</span>
            </button>
            <Link
              href="/playground/"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-white dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.12] text-slate-900 dark:text-slate-100 font-bold text-sm border border-slate-200 dark:border-white/10 transition-colors"
            >
              <Terminal className="w-4 h-4 text-[#04AA6D]" />
              <span>Open Playground</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Classroom Lab Guides */}
      <section className="py-10 px-4 sm:px-6 max-w-6xl mx-auto w-full space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Classroom Lab Guides
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Ready-to-assign practical sequences for college computer labs and live projector demos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CLASSROOM_LAB_GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="p-5 rounded-xl bg-white dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-4 shadow-sm"
            >
              <div className="space-y-3">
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
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {guide.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#04AA6D] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="print:hidden flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
                <Link
                  href={guide.href}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white text-xs font-bold transition-colors"
                >
                  <span>Open Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => handleCopyLink(guide.id, guide.href)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-900 dark:text-slate-100 text-xs font-bold border border-slate-200 dark:border-white/10 cursor-pointer transition-colors"
                >
                  {copiedId === guide.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#04AA6D]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-[#04AA6D]" />
                      <span>Share Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Printable & Shareable Syllabus Overview */}
      <section className="pb-12 px-4 sm:px-6 max-w-6xl mx-auto w-full space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Printable Syllabus &amp; Shareable Lesson Links
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Every link opens directly without sign-in walls for effortless classroom distribution.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMPLETE_TRACKS.map((track) => {
            const isCopied = copiedId === `track-${track.id}`;
            return (
              <div
                key={track.id}
                className="p-5 rounded-xl bg-white dark:bg-[#1f2128] border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {track.name}
                    </h3>
                    <span className="px-2.5 py-1 rounded-md bg-[#04AA6D]/15 text-[#04AA6D] text-xs font-bold shrink-0">
                      {track.lessonsCount}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Syllabus:</strong>{" "}
                    {track.syllabusFocus}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Lab Task:</strong>{" "}
                    {track.classroomLab}
                  </p>
                </div>

                <div className="print:hidden flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
                  <Link
                    href={track.hubHref}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-[#04AA6D] hover:bg-[#039861] text-white text-xs font-bold transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open Syllabus</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleCopyLink(`track-${track.id}`, track.href)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-900 dark:text-slate-100 text-xs font-bold border border-slate-200 dark:border-white/10 cursor-pointer transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#04AA6D]" />
                        <span>Copied Lesson 1 URL</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#04AA6D]" />
                        <span>Copy Lesson 1 Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
