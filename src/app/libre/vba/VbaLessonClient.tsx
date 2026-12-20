"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getRedirectResult, onAuthStateChanged, type User } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Keyboard,
  Play,
  RotateCcw,
  Zap,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import LibreAppleAuthGate from "@/components/LibreAppleAuthGate";

const MACRO_CODE = `Sub FormatHeading()
    oCursor.CharWeight = BOLD
    oCursor.CharHeight = 18
    oCursor.ParaAdjust = CENTER
End Sub`;

const VISUAL_PIPELINE = [
  { id: 1, label: "1. Bold", icon: "B" },
  { id: 2, label: "2. Center", icon: "≡" },
  { id: 3, label: "3. Size 18pt", icon: "Aa" },
  { id: 4, label: "4. Green", icon: "●" },
];

const RECORD_STEPS = [
  {
    id: 1,
    label: "1. Tools → Macros → Record",
    icon: "1",
    img: "/images/libre/macro_step1_tools_menu.jpg",
    caption: "Click Tools → Macros → Record Macro",
  },
  {
    id: 2,
    label: "2. Stop Recording Bar",
    icon: "●",
    img: "/images/libre/macro_step2_stop_recording.jpg",
    caption: "Floating 'Record Macro' bar appears — ready to record your clicks",
  },
  {
    id: 3,
    label: "3. Click Bold + Center",
    icon: "B",
    img: "/images/libre/macro_step3_bold_center.jpg",
    caption: "Click Bold (B) + Align Center — LibreOffice watches and records!",
  },
  {
    id: 4,
    label: "4. Stop & Save in Module1",
    icon: "■",
    img: "/images/libre/macro_step4_save_module1.jpg",
    caption: "Click Stop Recording → Save in My Macros → Standard → Module1",
  },
];

const RUN_STEPS = [
  {
    id: 1,
    label: "1. Tools → Macros → Run",
    icon: "1",
    img: "/images/libre/macro_run_step1_menu.jpg",
    caption: "Select your text, then click Tools → Macros → Run Macro...",
  },
  {
    id: 2,
    label: "2. Pick FormatHeading",
    icon: "2",
    img: "/images/libre/macro_run_step2_selector.jpg",
    caption: "Expand My Macros → Standard → Module1 → Select FormatHeading → Click Run",
  },
  {
    id: 3,
    label: "3. Instant Result!",
    icon: "✓",
    img: "/images/libre/macro_step3_bold_center.jpg",
    caption: "Done! Your heading is formatted automatically in 1 click.",
  },
];

const SHORTCUT_STEPS = [
  {
    id: 1,
    label: "1. Tools → Customize",
    icon: "1",
    img: "/images/libre/macro_key_step1_customize.jpg",
    caption: "Open Tools → Customize...",
  },
  {
    id: 2,
    label: "2. Set Ctrl+Shift+H",
    icon: "⌘",
    img: "/images/libre/macro_key_step2_keyboard.jpg",
    caption: "Keyboard Tab → Pick Ctrl+Shift+H → Category: FormatHeading → Click Modify",
  },
  {
    id: 3,
    label: "3. Press Keys = Done!",
    icon: "✓",
    img: "/images/libre/macro_step3_bold_center.jpg",
    caption: "Now press Ctrl + Shift + H anytime — your macro runs instantly!",
  },
];

export default function VbaLessonClient() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [lessonNo, setLessonNo] = useState<1 | 2 | 3 | 4>(1);
  const [animStep, setAnimStep] = useState<number>(0); // 0 = raw, 1..4 = animated steps
  const [recStep, setRecStep] = useState<number>(1); // 1..4 = Lesson 2 screenshots
  const [runStep, setRunStep] = useState<number>(1); // 1..3 = Lesson 3 screenshots
  const [keyStep, setKeyStep] = useState<number>(1); // 1..3 = Lesson 4 screenshots
  const [runDemoDone, setRunDemoDone] = useState<boolean>(false);
  const [keyDemoDone, setKeyDemoDone] = useState<boolean>(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  useEffect(() => {
    void getRedirectResult(auth).catch(() => {});
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
      if (u?.email) {
        try {
          const raw = localStorage.getItem(`nextsem_vba_completed_${u.email}`);
          if (raw) setCompletedLessons(JSON.parse(raw));
        } catch {
          // ignore
        }
      }
    });
    return () => unsub();
  }, []);

  const markComplete = (doneId: number, nextId?: 1 | 2 | 3 | 4) => {
    setCompletedLessons((prev) => {
      const next = prev.includes(doneId) ? prev : [...prev, doneId].sort((a, b) => a - b);
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_vba_completed_${user.email}`, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      if (user?.uid) {
        void setDoc(
          doc(db, "users_progress", user.uid),
          {
            displayName: user.displayName || user.email?.split("@")[0] || "Student",
            vbaLessonsCount: next.length,
            vbaCompletedLessons: next,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
      return next;
    });
    if (nextId) setLessonNo(nextId);
  };

  if (!authReady) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#030712] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <LibreAppleAuthGate />;
  }

  const runVisualMacro = () => {
    if (animStep > 0) {
      setAnimStep(0);
      return;
    }
    setAnimStep(1);
    setTimeout(() => setAnimStep(2), 320);
    setTimeout(() => setAnimStep(3), 640);
    setTimeout(() => setAnimStep(4), 960);
  };

  const runRecordDemo = () => {
    setRecStep(1);
    setTimeout(() => setRecStep(2), 1400);
    setTimeout(() => setRecStep(3), 2800);
    setTimeout(() => setRecStep(4), 4200);
  };

  return (
    <div className="min-h-screen bg-[var(--theme-bg,#0b0f17)] text-[var(--theme-text,#f8fafc)] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--theme-border,#1e293b)] pb-4">
          <div className="flex items-center gap-3">
            <Link
              href="/libre/writer?track=writer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] text-xs font-bold hover:opacity-90"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Writer L1–L10</span>
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              {([1, 2, 3, 4] as const).map((n) => {
                const done = completedLessons.includes(n);
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setLessonNo(n)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                      lessonNo === n
                        ? "bg-emerald-500 text-slate-950 border-emerald-400"
                        : done
                          ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
                          : "bg-[var(--theme-card,#111827)] text-[var(--theme-text-muted,#94a3b8)] border-[var(--theme-border,#1e293b)]"
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5" />}
                    <span>Lesson {n}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-black">
            {user.displayName?.split(" ")[0] || "Learner"}
          </span>
        </div>

        {lessonNo === 1 ? (
          /* ================= LESSON 1: ONE IDEA — VISUAL FIRST ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Zap className="w-4 h-4" />
                Lesson 1 • Macro Concept
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                1 Click = 4 Steps Done
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                A Macro remembers your clicks and replays them in 1 second.
              </p>
            </div>

            {/* Visual Animated Pipeline */}
            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Step Nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {VISUAL_PIPELINE.map((st) => {
                  const active = animStep >= st.id;
                  return (
                    <div
                      key={st.id}
                      className={`rounded-2xl border-2 p-4 transition-all duration-300 flex flex-col items-center gap-2 ${
                        active
                          ? "border-emerald-400 bg-emerald-500/20 scale-[1.03] shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                          : "border-[var(--theme-border,#1e293b)] bg-[var(--theme-bg,#0b0f17)]/60 opacity-65"
                      }`}
                    >
                      <span
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black ${
                          active
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {st.icon}
                      </span>
                      <span className="text-sm sm:text-base font-black">
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Live Document Canvas */}
              <div className="rounded-2xl bg-white text-slate-900 p-8 sm:p-10 min-h-[150px] flex items-center justify-center shadow-inner">
                <p
                  className={`transition-all duration-300 ${
                    animStep === 0 ? "text-left text-base font-normal text-slate-500" : ""
                  } ${animStep >= 1 ? "font-black" : ""} ${
                    animStep >= 2 ? "text-center" : ""
                  } ${animStep >= 3 ? "text-2xl sm:text-4xl" : "text-lg"} ${
                    animStep >= 4 ? "text-emerald-700" : "text-slate-900"
                  }`}
                >
                  {animStep === 0
                    ? "nextsem academy (raw unformatted text)"
                    : "NextSem Academy"}
                </p>
              </div>

              {/* Big Action Controls */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={runVisualMacro}
                  className="inline-flex items-center gap-3 min-h-[56px] px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg shadow-lg transition cursor-pointer"
                >
                  {animStep > 0 ? (
                    <>
                      <RotateCcw className="w-5 h-5" />
                      <span>Reset</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 fill-current" />
                      <span>Run 1-Click Macro</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(1, 2)}
                  className="inline-flex items-center gap-2 min-h-[56px] px-7 rounded-2xl border-2 border-emerald-500/60 hover:bg-emerald-500/10 text-emerald-400 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 2</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 2 ? (
          /* ================= LESSON 2: ZERO CODE — VISUAL MACRO RECORDER ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <svg viewBox="0 0 100 100" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#10b981" strokeWidth="6" />
                  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
                </svg>
                Lesson 2 • Zero Code Needed
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Record Without Writing Code
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                LibreOffice watches your clicks and saves them automatically.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Visual 4-Step Clickable Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {RECORD_STEPS.map((st) => {
                  const active = recStep === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setRecStep(st.id)}
                      className={`rounded-2xl border-2 p-4 transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer ${
                        active
                          ? "border-emerald-400 bg-emerald-500/20 scale-[1.03] shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                          : "border-[var(--theme-border,#1e293b)] bg-[var(--theme-bg,#0b0f17)]/60 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black ${
                          st.id === 2 && active
                            ? "bg-rose-500 text-white animate-pulse"
                            : active
                              ? "bg-emerald-500 text-slate-950"
                              : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {st.icon}
                      </span>
                      <span className="text-xs sm:text-sm font-black">
                        {st.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Exact LibreOffice Stepwise Screenshot Viewer */}
              {(() => {
                const currentStep =
                  RECORD_STEPS.find((s) => s.id === recStep) || RECORD_STEPS[0];
                return (
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                      <span className="text-sm sm:text-base font-black text-emerald-400">
                        Step {currentStep.id} of 4: {currentStep.caption}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRecStep((s) => Math.max(1, s - 1))}
                          disabled={recStep <= 1}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setRecStep((s) => Math.min(4, s + 1))}
                          disabled={recStep >= 4}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-slate-700 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={currentStep.img}
                        alt={currentStep.caption}
                        className="w-full h-auto max-h-[480px] object-contain mx-auto"
                      />
                    </div>
                  </div>
                );
              })()}

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(1)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 1</span>
                </button>

                <button
                  type="button"
                  onClick={runRecordDemo}
                  className="inline-flex items-center gap-3 min-h-[54px] px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg shadow-lg transition cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Auto-Play All 4 Steps</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(2, 3)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl border-2 border-emerald-500/60 hover:bg-emerald-500/10 text-emerald-400 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 3</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 3 ? (
          /* ================= LESSON 3: RUN YOUR SAVED MACRO (ZERO CODE) ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <svg viewBox="0 0 100 100" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#10b981" strokeWidth="6" />
                  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
                </svg>
                Lesson 3 • Replay Anytime
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Run It Anytime in 1 Click
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                Select your text → Pick FormatHeading → Click Run.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* 3 Clickable Step Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {RUN_STEPS.map((st) => {
                  const active = runStep === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setRunStep(st.id)}
                      className={`rounded-2xl border-2 p-4 transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer ${
                        active
                          ? "border-emerald-400 bg-emerald-500/20 scale-[1.02] shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                          : "border-[var(--theme-border,#1e293b)] bg-[var(--theme-bg,#0b0f17)]/60 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black ${
                          active
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {st.icon}
                      </span>
                      <span className="text-sm font-black">{st.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Exact Stepwise Screenshot */}
              {(() => {
                const cur = RUN_STEPS.find((s) => s.id === runStep) || RUN_STEPS[0];
                return (
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                      <span className="text-sm sm:text-base font-black text-emerald-400">
                        Step {cur.id} of 3: {cur.caption}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRunStep((s) => Math.max(1, s - 1))}
                          disabled={runStep <= 1}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setRunStep((s) => Math.min(3, s + 1))}
                          disabled={runStep >= 3}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-slate-700 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cur.img}
                        alt={cur.caption}
                        className="w-full h-auto max-h-[440px] object-contain mx-auto"
                      />
                    </div>
                  </div>
                );
              })()}

              {/* Interactive Replay Simulator */}
              <div className="rounded-2xl bg-white text-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
                <p
                  className={`transition-all duration-300 ${
                    runDemoDone
                      ? "font-black text-2xl text-emerald-700 mx-auto"
                      : "text-base text-slate-500"
                  }`}
                >
                  {runDemoDone ? "My Report Heading" : "my report heading (selected raw text)"}
                </p>
                <button
                  type="button"
                  onClick={() => setRunDemoDone((v) => !v)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black cursor-pointer"
                >
                  {runDemoDone ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>{runDemoDone ? "Reset" : "Run FormatHeading"}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(2)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 2</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(3, 4)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 4</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ================= LESSON 4: 1 KEYBOARD SHORTCUT = INSTANT MACRO ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Keyboard className="w-4 h-4" />
                Lesson 4 • Keyboard Shortcut
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                1 Shortcut = Instant Macro
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                Bind <strong className="text-emerald-400">Ctrl + Shift + H</strong> once — skip menus forever.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* 3 Clickable Step Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SHORTCUT_STEPS.map((st) => {
                  const active = keyStep === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setKeyStep(st.id)}
                      className={`rounded-2xl border-2 p-4 transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer ${
                        active
                          ? "border-emerald-400 bg-emerald-500/20 scale-[1.02] shadow-[0_0_25px_rgba(16,185,129,0.25)]"
                          : "border-[var(--theme-border,#1e293b)] bg-[var(--theme-bg,#0b0f17)]/60 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black ${
                          active
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {st.icon}
                      </span>
                      <span className="text-sm font-black">{st.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Exact Stepwise Screenshot */}
              {(() => {
                const cur = SHORTCUT_STEPS.find((s) => s.id === keyStep) || SHORTCUT_STEPS[0];
                return (
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                      <span className="text-sm sm:text-base font-black text-emerald-400">
                        Step {cur.id} of 3: {cur.caption}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setKeyStep((s) => Math.max(1, s - 1))}
                          disabled={keyStep <= 1}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setKeyStep((s) => Math.min(3, s + 1))}
                          disabled={keyStep >= 3}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-200 disabled:opacity-40 cursor-pointer"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-slate-700 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cur.img}
                        alt={cur.caption}
                        className="w-full h-auto max-h-[440px] object-contain mx-auto"
                      />
                    </div>
                  </div>
                );
              })()}

              {/* Interactive Keycap Demo */}
              <div className="rounded-2xl bg-white text-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
                <p
                  className={`transition-all duration-300 ${
                    keyDemoDone
                      ? "font-black text-2xl text-emerald-700 mx-auto"
                      : "text-base text-slate-500"
                  }`}
                >
                  {keyDemoDone ? "Shortcut Triggered: NextSem Heading!" : "Press the shortcut keys to test →"}
                </p>
                <button
                  type="button"
                  onClick={() => setKeyDemoDone((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-mono font-black shadow cursor-pointer"
                >
                  <kbd className="px-2 py-0.5 rounded bg-slate-700">Ctrl</kbd>
                  <span>+</span>
                  <kbd className="px-2 py-0.5 rounded bg-slate-700">Shift</kbd>
                  <span>+</span>
                  <kbd className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950">H</kbd>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(3)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 3</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(4)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <Check className="w-5 h-5" />
                  <span>
                    {completedLessons.includes(4) ? "Lesson 4 Completed ✓" : "Complete Lesson 4"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
