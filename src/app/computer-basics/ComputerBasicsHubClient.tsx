"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Cpu, Monitor } from "lucide-react";
import { COMPUTER_BASICS_LESSONS } from "@/data/computerBasicsLessons";
import A5PrintToolbar from "@/components/A5PrintToolbar";

export default function ComputerBasicsHubClient() {
  const [notebookMode, setNotebookMode] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#060c18] text-slate-900 dark:text-slate-100">
      <header className="no-print sticky top-0 z-40 bg-white/90 dark:bg-[#060c18]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 text-xs font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-500" />
              <span>Home</span>
            </Link>
            <div className="min-w-0">
              <span className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase block">
                A4 Spiral Notebook Course
              </span>
              <h1 className="text-sm sm:text-lg font-black truncate">
                Computer Basics &amp; 🪟 Windows 11 OS
              </h1>
            </div>
          </div>
          <Link
            href="/winfast11"
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shrink-0"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Win 11 Fast Track</span>
          </Link>
        </div>
      </header>

      <main className={`max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-6 ${notebookMode ? "a5-notebook-shell my-4" : ""}`}>
        <A5PrintToolbar
          title="Computer Basics & Windows 11 — Full A4 Spiral Notebook"
          notebookMode={notebookMode}
          onToggleNotebookMode={() => setNotebookMode((v) => !v)}
        />

        <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
            <Cpu className="w-3.5 h-3.5" />
            Progressive Path: Hardware → Operating System → Windows 11
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-slate-950 dark:text-white">
            Learn Computer Operating from Zero to Pro
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Follow these 7 structured A4 lesson-type notes in order — starting from physical hardware (CPU, RAM, SSD) up to 🪟 Windows 11 File Explorer, keyboard shortcuts, and system security. Print any lesson or this entire course directly in A4 Spiral Notebook format.
          </p>
        </section>

        {/* Lesson Cards */}
        <section className="space-y-4">
          {COMPUTER_BASICS_LESSONS.map((lesson) => (
            <article
              key={lesson.id}
              className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  LESSON {lesson.id} &bull; {lesson.level}
                </span>
                <Link
                  href={`/computer-basics/${lesson.slug}`}
                  className="no-print inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open A4 Lesson</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <h3 className="text-base sm:text-xl font-black text-slate-950 dark:text-white">
                {lesson.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {lesson.summary}
              </p>

              {/* Compact Key Points included in Full A5 Book Print */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {lesson.keyPoints.map((kp) => (
                  <div
                    key={kp.heading}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800"
                  >
                    <div className="text-xs font-extrabold text-slate-900 dark:text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{kp.heading}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{kp.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
