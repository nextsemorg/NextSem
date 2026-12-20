"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getRedirectResult, onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  ExternalLink,
  Keyboard,
  Play,
  RotateCcw,
  UploadCloud,
  Zap,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import LibreAppleAuthGate from "@/components/LibreAppleAuthGate";
import {
  loadSavedGitHubConnection,
  saveVbaCodeToGitHubPages,
  signInWithGitHubForPages,
  type GitHubConnection,
} from "@/lib/libreWriterGitHub";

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

  const [lessonNo, setLessonNo] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);
  const [animStep, setAnimStep] = useState<number>(0); // 0 = raw, 1..4 = animated steps
  const [recStep, setRecStep] = useState<number>(1); // 1..4 = Lesson 2 screenshots
  const [runStep, setRunStep] = useState<number>(1); // 1..3 = Lesson 3 screenshots
  const [keyStep, setKeyStep] = useState<number>(1); // 1..3 = Lesson 4 screenshots
  const [runDemoDone, setRunDemoDone] = useState<boolean>(false);
  const [keyDemoDone, setKeyDemoDone] = useState<boolean>(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  // Lesson 5, 6 & 7 GitHub Pages Push (persisted per lesson)
  const [studentMsgName, setStudentMsgName] = useState<string>("Manoj");
  const [msgBoxOpen, setMsgBoxOpen] = useState<boolean>(false);
  const [githubConn, setGithubConn] = useState<GitHubConnection | null>(null);
  const [pushedMap, setPushedMap] = useState<Record<number, string>>({});
  const [pushing, setPushing] = useState<boolean>(false);
  const [pushError, setPushError] = useState<string | null>(null);

  // Lesson 6 states (Dim + InputBox)
  const [l6Stage, setL6Stage] = useState<"idle" | "input" | "msg">("idle");
  const [l6Typed, setL6Typed] = useState<string>("Riya");
  const [l6StoredName, setL6StoredName] = useState<string>("");

  // Lesson 7 states (If ... Then ... Else)
  const [l7Marks, setL7Marks] = useState<number>(72);
  const [l7MsgOpen, setL7MsgOpen] = useState<boolean>(false);

  useEffect(() => {
    setGithubConn(loadSavedGitHubConnection());
    void getRedirectResult(auth).catch(() => {});
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (u?.email) {
        let doneList: number[] = [];
        try {
          const raw = localStorage.getItem(`nextsem_vba_completed_${u.email}`);
          if (raw) {
            doneList = JSON.parse(raw);
            setCompletedLessons(doneList);
          }
          const pRaw = localStorage.getItem(`nextsem_vba_pushed_${u.email}`);
          if (pRaw) setPushedMap(JSON.parse(pRaw));
        } catch {
          // ignore
        }

        // Cloud sync fallback + auto-resume at latest/next lesson
        try {
          const snap = await getDoc(doc(db, "users_progress", u.uid));
          if (snap.exists()) {
            const data = snap.data() as {
              vbaCompletedLessons?: number[];
              vbaPushedUrls?: Record<number, string>;
            };
            if (Array.isArray(data.vbaCompletedLessons) && data.vbaCompletedLessons.length > 0) {
              doneList = Array.from(new Set([...doneList, ...data.vbaCompletedLessons])).sort((a, b) => a - b);
              setCompletedLessons(doneList);
              localStorage.setItem(`nextsem_vba_completed_${u.email}`, JSON.stringify(doneList));
            }
            if (data.vbaPushedUrls) {
              setPushedMap((prev) => {
                const merged = { ...data.vbaPushedUrls, ...prev };
                try {
                  localStorage.setItem(`nextsem_vba_pushed_${u.email}`, JSON.stringify(merged));
                } catch {}
                return merged;
              });
            }
          }
        } catch {
          // ignore offline Firestore error
        }

        if (doneList.length > 0) {
          const nextResume = Math.min(7, Math.max(...doneList) + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7;
          setLessonNo(nextResume);
        }
      }
    });
    return () => unsub();
  }, []);

  const markComplete = (doneId: number, nextId?: 1 | 2 | 3 | 4 | 5 | 6 | 7) => {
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

  const handleGitHubConnect = async () => {
    setPushError(null);
    try {
      const conn = await signInWithGitHubForPages();
      setGithubConn(conn);
    } catch (e: unknown) {
      setPushError(e instanceof Error ? e.message : "GitHub sign-in failed.");
    }
  };

  const handlePushLesson5 = async () => {
    if (!githubConn) return;
    setPushing(true);
    setPushError(null);
    const cleanName = studentMsgName.trim() || "Student";
    const outputPreview = `Hello, ${cleanName}! Macro Ready.`;
    const code = `REM  *****  BASIC  *****\nSub FormatHeading()\n    MsgBox "${outputPreview}"\nEnd Sub\n`;
    try {
      const res = await saveVbaCodeToGitHubPages({
        conn: githubConn,
        lessonId: 5,
        lessonTitle: "VBA Lesson 5: Peek Inside Recorded Macro & MsgBox",
        code,
        outputPreview,
        completedLessons,
        avatarUrl: githubConn.avatarUrl || user?.photoURL || undefined,
      });
      const nextPushed = { ...pushedMap, [5]: res.lessonPageUrl };
      setPushedMap(nextPushed);
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_vba_pushed_${user.email}`, JSON.stringify(nextPushed));
        } catch {
          // ignore
        }
      }
      if (user?.uid) {
        await setDoc(
          doc(db, "users_progress", user.uid),
          {
            displayName: user.displayName || githubConn.username,
            githubUsername: githubConn.username,
            githubAvatarUrl: githubConn.avatarUrl,
            githubPagesUrl: res.pagesUrl,
            vbaPushedUrls: nextPushed,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }
      markComplete(5);
    } catch (e: unknown) {
      setPushError(e instanceof Error ? e.message : "Failed to push to GitHub Pages.");
    } finally {
      setPushing(false);
    }
  };

  const handlePushLesson6 = async () => {
    if (!githubConn) return;
    setPushing(true);
    setPushError(null);
    const stored = (l6StoredName || l6Typed || "Student").trim();
    const outputPreview = `Welcome, ${stored}!`;
    const code = `REM  *****  BASIC  *****\nSub GreetStudent()\n    Dim userName As String\n    userName = InputBox("Enter your name:")\n    MsgBox "Welcome, " & userName & "!"\nEnd Sub\n`;
    try {
      const res = await saveVbaCodeToGitHubPages({
        conn: githubConn,
        lessonId: 6,
        lessonTitle: "VBA Lesson 6: Variables (Dim) & InputBox",
        code,
        outputPreview,
        completedLessons,
        avatarUrl: githubConn.avatarUrl || user?.photoURL || undefined,
      });
      const nextPushed = { ...pushedMap, [6]: res.lessonPageUrl };
      setPushedMap(nextPushed);
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_vba_pushed_${user.email}`, JSON.stringify(nextPushed));
        } catch {
          // ignore
        }
      }
      if (user?.uid) {
        await setDoc(
          doc(db, "users_progress", user.uid),
          {
            displayName: user.displayName || githubConn.username,
            githubUsername: githubConn.username,
            githubAvatarUrl: githubConn.avatarUrl,
            githubPagesUrl: res.pagesUrl,
            vbaPushedUrls: nextPushed,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }
      markComplete(6);
    } catch (e: unknown) {
      setPushError(e instanceof Error ? e.message : "Failed to push Lesson 6.");
    } finally {
      setPushing(false);
    }
  };

  const handlePushLesson7 = async () => {
    if (!githubConn) return;
    setPushing(true);
    setPushError(null);
    const passed = l7Marks >= 40;
    const outputPreview = passed
      ? `Marks ${l7Marks}: PASS! Great Job.`
      : `Marks ${l7Marks}: Try Again!`;
    const code = `REM  *****  BASIC  *****\nSub CheckResult()\n    Dim marks As Integer\n    marks = ${l7Marks}\n    If marks >= 40 Then\n        MsgBox "PASS! Great Job."\n    Else\n        MsgBox "Try Again!"\n    End If\nEnd Sub\n`;
    try {
      const res = await saveVbaCodeToGitHubPages({
        conn: githubConn,
        lessonId: 7,
        lessonTitle: "VBA Lesson 7: Smart Decisions (If ... Then ... Else)",
        code,
        outputPreview,
        completedLessons,
        avatarUrl: githubConn.avatarUrl || user?.photoURL || undefined,
      });
      const nextPushed = { ...pushedMap, [7]: res.lessonPageUrl };
      setPushedMap(nextPushed);
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_vba_pushed_${user.email}`, JSON.stringify(nextPushed));
        } catch {
          // ignore
        }
      }
      if (user?.uid) {
        await setDoc(
          doc(db, "users_progress", user.uid),
          {
            displayName: user.displayName || githubConn.username,
            githubUsername: githubConn.username,
            githubAvatarUrl: githubConn.avatarUrl,
            githubPagesUrl: res.pagesUrl,
            vbaPushedUrls: nextPushed,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }
      markComplete(7);
    } catch (e: unknown) {
      setPushError(e instanceof Error ? e.message : "Failed to push Lesson 7.");
    } finally {
      setPushing(false);
    }
  };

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
              {([1, 2, 3, 4, 5, 6, 7] as const).map((n) => {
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
        ) : lessonNo === 4 ? (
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
                  onClick={() => markComplete(4, 5)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <Check className="w-5 h-5" />
                  <span>Complete &amp; Next: Lesson 5</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 5 ? (
          /* ================= LESSON 5: PEEK INSIDE YOUR RECORDED MACRO + GITHUB PUSH ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Code2 className="w-4 h-4" />
                Lesson 5 • Inside the Macro
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                See What Your Macro Recorded
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                Press <strong className="text-emerald-400">Tools → Macros → Edit Macros</strong> to open the code window.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              {/* 3-Part Visual Code Anatomy */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl border border-sky-500/40 bg-sky-500/10 p-4">
                  <div className="font-mono text-sm font-black text-sky-300">Sub MyMacro()</div>
                  <div className="text-xs font-bold text-slate-300 mt-1">1. Start</div>
                </div>
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                  <div className="font-mono text-sm font-black text-emerald-300">MsgBox &quot;Hello!&quot;</div>
                  <div className="text-xs font-bold text-slate-300 mt-1">2. Your Action</div>
                </div>
                <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4">
                  <div className="font-mono text-sm font-black text-amber-300">End Sub</div>
                  <div className="text-xs font-bold text-slate-300 mt-1">3. Stop</div>
                </div>
              </div>

              {/* Windows 11 Pro Dark Mode LibreOffice Basic Window */}
              <div className="rounded-lg border border-[#3d3d3d] bg-[#1f1f1f] text-[#f3f3f3] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.75)] font-sans">
                {/* Win11 App Title Bar */}
                <div className="flex items-center justify-between pl-3.5 bg-[#181818] border-b border-[#2e2e2e] select-none">
                  <div className="flex items-center gap-2 py-2">
                    <span className="w-4 h-4 rounded-[3px] bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-[9px] font-black text-emerald-300">
                      L
                    </span>
                    <span className="text-xs font-medium text-[#e5e5e5] truncate">
                      My Macros.Standard — LibreOffice Basic
                    </span>
                  </div>
                  {/* Win11 Caption Controls: Minimize, Maximize, Close */}
                  <div className="flex items-center">
                    <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc] hover:bg-[#2d2d2d]">
                      &#x2212;
                    </span>
                    <span className="w-11 h-8 flex items-center justify-center text-[11px] text-[#cccccc] hover:bg-[#2d2d2d]">
                      &#x25A1;
                    </span>
                    <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc] hover:bg-[#c42b1c] hover:text-white">
                      &#x2715;
                    </span>
                  </div>
                </div>

                {/* Win11 Menu Bar */}
                <div className="flex items-center gap-4 px-3.5 py-1.5 bg-[#202020] border-b border-[#2e2e2e] text-[11px] text-[#cccccc]">
                  <span>File</span>
                  <span>Edit</span>
                  <span>View</span>
                  <span className="text-white font-semibold">Tools</span>
                  <span>Run</span>
                  <span>Help</span>
                </div>

                {/* IDE Toolbar with Name Input + Run BASIC (F5) */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#252525] border-b border-[#333333]">
                  <div className="flex items-center gap-2 text-xs text-[#cccccc]">
                    <span className="px-2 py-1 rounded bg-[#323232] border border-[#444] font-mono text-[11px] text-emerald-300">
                      Module1
                    </span>
                    <span className="hidden sm:inline text-[11px] text-[#9e9e9e]">
                      Edit text &amp; press F5
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={studentMsgName}
                      onChange={(e) => setStudentMsgName(e.target.value)}
                      placeholder="Your name..."
                      className="px-2.5 py-1 rounded-[4px] bg-[#1a1a1a] border border-[#454545] text-xs font-medium text-white w-32 focus:outline-none focus:border-[#60cdff]"
                    />
                    <button
                      type="button"
                      onClick={() => setMsgBoxOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[4px] bg-[#60cdff] hover:bg-[#7ad5ff] text-black text-xs font-bold shadow-sm cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Run BASIC (F5)</span>
                    </button>
                  </div>
                </div>

                {/* Split IDE Body: Left Object Catalog + Right Code Editor */}
                <div className="relative grid grid-cols-1 sm:grid-cols-12 min-h-[210px] bg-[#1b1b1b]">
                  {/* Left Object Catalog */}
                  <div className="hidden sm:block sm:col-span-4 border-r border-[#2e2e2e] bg-[#202020] p-3 text-xs font-mono text-[#cccccc] space-y-1">
                    <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#8a8a8a] mb-2">
                      Object Catalog
                    </div>
                    <div>&#x25BE; My Macros</div>
                    <div className="pl-3">&#x25BE; Standard</div>
                    <div className="pl-6 py-0.5 px-1.5 rounded bg-[#2d3b4e] text-[#60cdff] font-bold">
                      Module1
                    </div>
                    <div className="pl-9 text-[#9cdcfe]">FormatHeading</div>
                  </div>

                  {/* Right Code Editor with Line Numbers */}
                  <div className="sm:col-span-8 p-4 font-mono text-sm leading-relaxed flex gap-4">
                    <div className="text-right text-[#6e7681] select-none">
                      <div>1</div>
                      <div>2</div>
                      <div>3</div>
                    </div>
                    <div className="flex-1 text-[#d4d4d4]">
                      <div>
                        <span className="text-[#569cd6] font-bold">Sub</span>{" "}
                        <span className="text-[#dcdcaa]">FormatHeading</span>()
                      </div>
                      <div className="pl-6">
                        <span className="text-[#569cd6]">MsgBox</span>{" "}
                        <span className="text-[#ce9178]">
                          &quot;Hello, {studentMsgName || "Student"}! Macro Ready.&quot;
                        </span>
                      </div>
                      <div>
                        <span className="text-[#569cd6] font-bold">End Sub</span>
                      </div>
                    </div>
                  </div>

                  {/* Floating Windows 11 MsgBox Overlay */}
                  {msgBoxOpen && (
                    <div className="absolute inset-0 bg-black/45 flex items-center justify-center p-3">
                      <div className="rounded-lg border border-[#454545] bg-[#272727] text-white w-full max-w-xs shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
                        <div className="flex items-center justify-between px-3 py-1.5 bg-[#202020] border-b border-[#333333]">
                          <span className="text-[11px] font-semibold text-[#f3f3f3]">
                            LibreOffice 24.8
                          </span>
                          <button
                            type="button"
                            onClick={() => setMsgBoxOpen(false)}
                            className="w-6 h-5 rounded hover:bg-[#c42b1c] flex items-center justify-center text-[11px] text-[#cccccc] hover:text-white cursor-pointer"
                            aria-label="Close"
                          >
                            &#x2715;
                          </button>
                        </div>
                        <div className="px-4 py-5 flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-[#60cdff] text-[#1a1a1a] flex items-center justify-center text-xs font-black shrink-0">
                            i
                          </span>
                          <p className="text-xs sm:text-sm font-medium text-white">
                            Hello, {studentMsgName || "Student"}! Macro Ready.
                          </p>
                        </div>
                        <div className="px-3 py-2.5 bg-[#202020] border-t border-[#333333] flex justify-end">
                          <button
                            type="button"
                            onClick={() => setMsgBoxOpen(false)}
                            className="min-w-[84px] px-4 py-1 rounded-[4px] bg-[#60cdff] hover:bg-[#7ad5ff] text-black text-xs font-bold cursor-pointer"
                          >
                            OK
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 1-Click Code -> GitHub Pages Push (Zero Screenshot Needed!) */}
              <div
                className={`rounded-2xl border p-5 space-y-4 ${
                  pushedMap[5]
                    ? "border-sky-500/50 bg-sky-950/20"
                    : "border-emerald-500/35 bg-emerald-950/20"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-base sm:text-lg font-black text-emerald-300">
                        1-Click Push to GitHub Pages
                      </h2>
                      {pushedMap[5] && (
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">
                          ✓ Pushed
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Pushes <code className="text-emerald-300">Macro.bas</code> + live HTML preview directly to GitHub Pages.
                    </p>
                  </div>
                  {pushedMap[5] && (
                    <a
                      href={pushedMap[5]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black"
                    >
                      <span>View Live Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {!githubConn ? (
                    <button
                      type="button"
                      onClick={handleGitHubConnect}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 text-sm font-black cursor-pointer"
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>Connect GitHub to Push Code</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePushLesson5}
                      disabled={pushing}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-black disabled:opacity-50 cursor-pointer ${
                        pushedMap[5]
                          ? "bg-sky-500 hover:bg-sky-400 text-slate-950"
                          : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      }`}
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>
                        {pushing
                          ? "Publishing Macro.bas to GitHub Pages..."
                          : pushedMap[5]
                            ? `Re-Push / Update (@${githubConn.username})`
                            : `Push My Code to GitHub (@${githubConn.username})`}
                      </span>
                    </button>
                  )}
                </div>

                {pushError && (
                  <p className="text-xs font-bold text-rose-400">{pushError}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(4)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 4</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(5, 6)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 6</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : lessonNo === 6 ? (
          /* ================= LESSON 6: VARIABLES (DIM) + INPUTBOX ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Code2 className="w-4 h-4" />
                Lesson 6 • Variables &amp; Input
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Ask Once, Remember Forever
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                <strong className="text-emerald-400">Dim</strong> creates a labelled box.{" "}
                <strong className="text-sky-400">InputBox</strong> asks the user and fills it.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              {/* Visual Memory Box */}
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono font-bold uppercase text-emerald-400">
                    Memory Box (Dim userName As String)
                  </div>
                  <div className="text-sm text-slate-300 mt-0.5">
                    Value stored inside <code className="text-sky-300">userName</code>:
                  </div>
                </div>
                <div className="px-5 py-2.5 rounded-xl bg-[#060c18] border-2 border-emerald-400 font-mono text-lg font-black text-emerald-300 min-w-[160px] text-center">
                  {l6StoredName ? `"${l6StoredName}"` : "(empty)"}
                </div>
              </div>

              {/* Windows 11 Pro Dark Mode LibreOffice Basic Window */}
              <div className="rounded-lg border border-[#3d3d3d] bg-[#1f1f1f] text-[#f3f3f3] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.75)] font-sans">
                <div className="flex items-center justify-between pl-3.5 bg-[#181818] border-b border-[#2e2e2e] select-none">
                  <div className="flex items-center gap-2 py-2">
                    <span className="w-4 h-4 rounded-[3px] bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-[9px] font-black text-emerald-300">
                      L
                    </span>
                    <span className="text-xs font-medium text-[#e5e5e5] truncate">
                      My Macros.Standard — LibreOffice Basic
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc]">&#x2212;</span>
                    <span className="w-11 h-8 flex items-center justify-center text-[11px] text-[#cccccc]">&#x25A1;</span>
                    <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc]">&#x2715;</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#252525] border-b border-[#333333]">
                  <span className="px-2 py-1 rounded bg-[#323232] border border-[#444] font-mono text-[11px] text-emerald-300">
                    Module1 • GreetStudent
                  </span>
                  <button
                    type="button"
                    onClick={() => setL6Stage("input")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[4px] bg-[#60cdff] hover:bg-[#7ad5ff] text-black text-xs font-bold shadow-sm cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Run BASIC (F5)</span>
                  </button>
                </div>

                <div className="relative grid grid-cols-1 sm:grid-cols-12 min-h-[220px] bg-[#1b1b1b]">
                  <div className="hidden sm:block sm:col-span-4 border-r border-[#2e2e2e] bg-[#202020] p-3 text-xs font-mono text-[#cccccc] space-y-1">
                    <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#8a8a8a] mb-2">
                      Object Catalog
                    </div>
                    <div>&#x25BE; My Macros</div>
                    <div className="pl-3">&#x25BE; Standard</div>
                    <div className="pl-6 py-0.5 px-1.5 rounded bg-[#2d3b4e] text-[#60cdff] font-bold">
                      Module1
                    </div>
                    <div className="pl-9 text-[#9cdcfe]">GreetStudent</div>
                  </div>

                  <div className="sm:col-span-8 p-4 font-mono text-sm leading-relaxed flex gap-4">
                    <div className="text-right text-[#6e7681] select-none">
                      <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>
                    </div>
                    <div className="flex-1 text-[#d4d4d4]">
                      <div><span className="text-[#569cd6] font-bold">Sub</span> <span className="text-[#dcdcaa]">GreetStudent</span>()</div>
                      <div className="pl-6"><span className="text-[#569cd6]">Dim</span> userName <span className="text-[#569cd6]">As String</span></div>
                      <div className="pl-6">userName = <span className="text-[#dcdcaa]">InputBox</span>(<span className="text-[#ce9178]">&quot;Enter your name:&quot;</span>)</div>
                      <div className="pl-6"><span className="text-[#569cd6]">MsgBox</span> <span className="text-[#ce9178]">&quot;Welcome, &quot;</span> &amp; userName &amp; <span className="text-[#ce9178]">&quot;!&quot;</span></div>
                      <div><span className="text-[#569cd6] font-bold">End Sub</span></div>
                    </div>
                  </div>

                  {/* Step 1: Win11 Dark InputBox */}
                  {l6Stage === "input" && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-3">
                      <div className="rounded-lg border border-[#454545] bg-[#272727] text-white w-full max-w-xs shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
                        <div className="flex items-center justify-between px-3 py-1.5 bg-[#202020] border-b border-[#333333]">
                          <span className="text-[11px] font-semibold">LibreOffice 24.8 — Input</span>
                          <button type="button" onClick={() => setL6Stage("idle")} className="w-6 h-5 rounded hover:bg-[#c42b1c] text-[11px] cursor-pointer">&#x2715;</button>
                        </div>
                        <div className="p-4 space-y-3">
                          <label className="block text-xs font-medium text-[#e5e5e5]">Enter your name:</label>
                          <input
                            type="text"
                            value={l6Typed}
                            onChange={(e) => setL6Typed(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-[4px] bg-[#1a1a1a] border border-[#60cdff] text-xs text-white focus:outline-none"
                          />
                        </div>
                        <div className="px-3 py-2.5 bg-[#202020] border-t border-[#333333] flex justify-end gap-2">
                          <button type="button" onClick={() => setL6Stage("idle")} className="px-3 py-1 rounded-[4px] bg-[#333] text-xs font-semibold cursor-pointer">Cancel</button>
                          <button
                            type="button"
                            onClick={() => {
                              setL6StoredName(l6Typed.trim() || "Student");
                              setL6Stage("msg");
                            }}
                            className="px-4 py-1 rounded-[4px] bg-[#60cdff] hover:bg-[#7ad5ff] text-black text-xs font-bold cursor-pointer"
                          >
                            OK
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Win11 Dark MsgBox */}
                  {l6Stage === "msg" && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-3">
                      <div className="rounded-lg border border-[#454545] bg-[#272727] text-white w-full max-w-xs shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
                        <div className="flex items-center justify-between px-3 py-1.5 bg-[#202020] border-b border-[#333333]">
                          <span className="text-[11px] font-semibold">LibreOffice 24.8</span>
                          <button type="button" onClick={() => setL6Stage("idle")} className="w-6 h-5 rounded hover:bg-[#c42b1c] text-[11px] cursor-pointer">&#x2715;</button>
                        </div>
                        <div className="px-4 py-5 flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-[#60cdff] text-[#1a1a1a] flex items-center justify-center text-xs font-black shrink-0">i</span>
                          <p className="text-xs sm:text-sm font-medium text-white">Welcome, {l6StoredName}!</p>
                        </div>
                        <div className="px-3 py-2.5 bg-[#202020] border-t border-[#333333] flex justify-end">
                          <button type="button" onClick={() => setL6Stage("idle")} className="min-w-[84px] px-4 py-1 rounded-[4px] bg-[#60cdff] text-black text-xs font-bold cursor-pointer">OK</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 1-Click GitHub Push for Lesson 6 */}
              <div
                className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${
                  pushedMap[6]
                    ? "border-sky-500/50 bg-sky-950/20"
                    : "border-emerald-500/35 bg-emerald-950/20"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-black text-emerald-300">Save Lesson 6 to GitHub Pages</h2>
                    {pushedMap[6] && (
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">
                        ✓ Pushed
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Publishes <code className="text-emerald-300">libre-vba/lesson-6/Macro.bas</code> live.</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {pushedMap[6] && (
                    <a href={pushedMap[6]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black">
                      <span>View Live Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!githubConn ? (
                    <button type="button" onClick={handleGitHubConnect} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer">
                      <UploadCloud className="w-4 h-4" />
                      <span>Connect GitHub</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePushLesson6}
                      disabled={pushing}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black disabled:opacity-50 cursor-pointer ${
                        pushedMap[6]
                          ? "bg-sky-500 hover:bg-sky-400 text-slate-950"
                          : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      }`}
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>{pushing ? "Publishing..." : pushedMap[6] ? `Re-Push (@${githubConn.username})` : `Push Lesson 6 (@${githubConn.username})`}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setLessonNo(5)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 5</span>
                </button>

                <button
                  type="button"
                  onClick={() => markComplete(6, 7)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg transition cursor-pointer"
                >
                  <span>Complete &amp; Next: Lesson 7</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ================= LESSON 7: IF ... THEN ... ELSE (DECISION MAKING) ================= */
          <div className="space-y-8 text-center">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-black uppercase tracking-widest">
                <Code2 className="w-4 h-4" />
                Lesson 7 • Decision Making
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                Smart Macros Make Decisions
              </h1>
              <p className="text-lg sm:text-2xl text-[var(--theme-text-muted,#cbd5e1)] font-medium">
                <strong className="text-emerald-400">If</strong> condition is true → do A.{" "}
                <strong className="text-amber-400">Else</strong> → do B.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--theme-border,#1e293b)] bg-[var(--theme-card,#111827)] p-6 sm:p-8 space-y-6 shadow-2xl text-left">
              {/* Visual Decision Fork */}
              <div className="rounded-2xl border border-slate-700 bg-slate-950/70 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <label className="text-sm font-black text-slate-200">
                    Slide Marks: <span className="text-emerald-400 font-mono text-lg">{l7Marks}</span> / 100
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={l7Marks}
                    onChange={(e) => {
                      setL7Marks(Number(e.target.value));
                      setL7MsgOpen(false);
                    }}
                    className="w-full sm:w-64 accent-emerald-400 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
                  <div
                    className={`rounded-xl border-2 p-3 transition-all ${
                      l7Marks >= 40
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-300 scale-[1.01]"
                        : "border-slate-800 bg-slate-900/40 text-slate-500 opacity-55"
                    }`}
                  >
                    <div className="text-xs font-mono font-black">If marks &gt;= 40 Then</div>
                    <div className="text-base font-black mt-1">PASS! Great Job.</div>
                  </div>
                  <div
                    className={`rounded-xl border-2 p-3 transition-all ${
                      l7Marks < 40
                        ? "border-amber-400 bg-amber-500/20 text-amber-300 scale-[1.01]"
                        : "border-slate-800 bg-slate-900/40 text-slate-500 opacity-55"
                    }`}
                  >
                    <div className="text-xs font-mono font-black">Else (marks &lt; 40)</div>
                    <div className="text-base font-black mt-1">Try Again!</div>
                  </div>
                </div>
              </div>

              {/* Windows 11 Pro Dark Mode LibreOffice Basic Window */}
              <div className="rounded-lg border border-[#3d3d3d] bg-[#1f1f1f] text-[#f3f3f3] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.75)] font-sans">
                <div className="flex items-center justify-between pl-3.5 bg-[#181818] border-b border-[#2e2e2e] select-none">
                  <div className="flex items-center gap-2 py-2">
                    <span className="w-4 h-4 rounded-[3px] bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-[9px] font-black text-emerald-300">
                      L
                    </span>
                    <span className="text-xs font-medium text-[#e5e5e5] truncate">
                      My Macros.Standard — LibreOffice Basic
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc]">&#x2212;</span>
                    <span className="w-11 h-8 flex items-center justify-center text-[11px] text-[#cccccc]">&#x25A1;</span>
                    <span className="w-11 h-8 flex items-center justify-center text-xs text-[#cccccc]">&#x2715;</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#252525] border-b border-[#333333]">
                  <span className="px-2 py-1 rounded bg-[#323232] border border-[#444] font-mono text-[11px] text-emerald-300">
                    Module1 • CheckResult
                  </span>
                  <button
                    type="button"
                    onClick={() => setL7MsgOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[4px] bg-[#60cdff] hover:bg-[#7ad5ff] text-black text-xs font-bold shadow-sm cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Run BASIC (F5)</span>
                  </button>
                </div>

                <div className="relative grid grid-cols-1 sm:grid-cols-12 min-h-[240px] bg-[#1b1b1b]">
                  <div className="hidden sm:block sm:col-span-4 border-r border-[#2e2e2e] bg-[#202020] p-3 text-xs font-mono text-[#cccccc] space-y-1">
                    <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#8a8a8a] mb-2">
                      Object Catalog
                    </div>
                    <div>&#x25BE; My Macros</div>
                    <div className="pl-3">&#x25BE; Standard</div>
                    <div className="pl-6 py-0.5 px-1.5 rounded bg-[#2d3b4e] text-[#60cdff] font-bold">
                      Module1
                    </div>
                    <div className="pl-9 text-[#9cdcfe]">CheckResult</div>
                  </div>

                  <div className="sm:col-span-8 p-4 font-mono text-sm leading-relaxed flex gap-4">
                    <div className="text-right text-[#6e7681] select-none">
                      <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div><div>7</div><div>8</div>
                    </div>
                    <div className="flex-1 text-[#d4d4d4]">
                      <div><span className="text-[#569cd6] font-bold">Sub</span> <span className="text-[#dcdcaa]">CheckResult</span>()</div>
                      <div className="pl-6"><span className="text-[#569cd6]">Dim</span> marks <span className="text-[#569cd6]">As Integer</span></div>
                      <div className="pl-6">marks = <span className="text-[#b5cea8]">{l7Marks}</span></div>
                      <div className="pl-6"><span className="text-[#c586c0]">If</span> marks &gt;= <span className="text-[#b5cea8]">40</span> <span className="text-[#c586c0]">Then</span></div>
                      <div className="pl-12"><span className="text-[#569cd6]">MsgBox</span> <span className="text-[#ce9178]">&quot;PASS! Great Job.&quot;</span></div>
                      <div className="pl-6"><span className="text-[#c586c0]">Else</span></div>
                      <div className="pl-12"><span className="text-[#569cd6]">MsgBox</span> <span className="text-[#ce9178]">&quot;Try Again!&quot;</span></div>
                      <div className="pl-6"><span className="text-[#c586c0]">End If</span></div>
                      <div><span className="text-[#569cd6] font-bold">End Sub</span></div>
                    </div>
                  </div>

                  {l7MsgOpen && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-3">
                      <div className="rounded-lg border border-[#454545] bg-[#272727] text-white w-full max-w-xs shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
                        <div className="flex items-center justify-between px-3 py-1.5 bg-[#202020] border-b border-[#333333]">
                          <span className="text-[11px] font-semibold">LibreOffice 24.8</span>
                          <button type="button" onClick={() => setL7MsgOpen(false)} className="w-6 h-5 rounded hover:bg-[#c42b1c] text-[11px] cursor-pointer">&#x2715;</button>
                        </div>
                        <div className="px-4 py-5 flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-[#60cdff] text-[#1a1a1a] flex items-center justify-center text-xs font-black shrink-0">i</span>
                          <p className="text-xs sm:text-sm font-medium text-white">
                            {l7Marks >= 40 ? "PASS! Great Job." : "Try Again!"}
                          </p>
                        </div>
                        <div className="px-3 py-2.5 bg-[#202020] border-t border-[#333333] flex justify-end">
                          <button type="button" onClick={() => setL7MsgOpen(false)} className="min-w-[84px] px-4 py-1 rounded-[4px] bg-[#60cdff] text-black text-xs font-bold cursor-pointer">OK</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 1-Click GitHub Push for Lesson 7 */}
              <div
                className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-3 ${
                  pushedMap[7]
                    ? "border-sky-500/50 bg-sky-950/20"
                    : "border-emerald-500/35 bg-emerald-950/20"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-black text-emerald-300">Save Lesson 7 to GitHub Pages</h2>
                    {pushedMap[7] && (
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-black">
                        ✓ Pushed
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Publishes <code className="text-emerald-300">libre-vba/lesson-7/Macro.bas</code> live.</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {pushedMap[7] && (
                    <a href={pushedMap[7]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black">
                      <span>View Live Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!githubConn ? (
                    <button type="button" onClick={handleGitHubConnect} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer">
                      <UploadCloud className="w-4 h-4" />
                      <span>Connect GitHub</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePushLesson7}
                      disabled={pushing}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black disabled:opacity-50 cursor-pointer ${
                        pushedMap[7]
                          ? "bg-sky-500 hover:bg-sky-400 text-slate-950"
                          : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      }`}
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>{pushing ? "Publishing..." : pushedMap[7] ? `Re-Push (@${githubConn.username})` : `Push Lesson 7 (@${githubConn.username})`}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setLessonNo(6)}
                  className="inline-flex items-center gap-2 min-h-[54px] px-6 rounded-2xl border border-[var(--theme-border,#1e293b)] text-base font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson 6</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
