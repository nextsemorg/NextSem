"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import LibreAppleAuthGate from "@/components/LibreAppleAuthGate";
import Win11HtmlIde from "@/components/Win11HtmlIde";
import {
  signInWithGitHubForPages,
  loadSavedGitHubConnection,
  saveHtmlCodeToGitHubPages,
  type GitHubConnection,
} from "@/lib/libreWriterGitHub";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  CloudUpload,
  ExternalLink,
  Layers,
  Play,
  Sparkles,
  BookOpen,
} from "lucide-react";

type HtmlLessonMeta = {
  id: number;
  module: number;
  moduleTitle: string;
  badge: string;
  title: string;
  subtitle: string;
  fileName: string;
  defaultCode: string;
};

const LESSONS: HtmlLessonMeta[] = [
  {
    id: 1,
    module: 1,
    moduleTitle: "MODULE 1 • WEB BASICS",
    badge: "LESSON 1 • CONCEPT",
    title: "What Does HTML Do?",
    subtitle: "HTML turns plain text into headings, links, images, and buttons.",
    fileName: "intro.html",
    defaultCode: "",
  },
  {
    id: 2,
    module: 1,
    moduleTitle: "MODULE 1 • WEB BASICS",
    badge: "LESSON 2 • FIRST TAGS",
    title: "Your First Heading & Paragraph",
    subtitle: "<h1> creates a big title, and <p> writes a clean paragraph.",
    fileName: "lesson-2.html",
    defaultCode: `<h1>Hello, NextSem!</h1>\n<p>This is my very first HTML5 webpage.</p>`,
  },
  {
    id: 3,
    module: 2,
    moduleTitle: "MODULE 2 • CONTENT & MEDIA",
    badge: "LESSON 3 • HEADINGS & BREAKS",
    title: "Headings <h1>–<h6> & <hr>",
    subtitle: "Use <h2> for sections and <hr> to draw a clean divider line.",
    fileName: "lesson-3.html",
    defaultCode: `<h1>My Study Notes</h1>\n<hr>\n<h2>Chapter 1: Web</h2>\n<p>HTML builds the skeleton.<br>CSS adds style later.</p>`,
  },
  {
    id: 4,
    module: 2,
    moduleTitle: "MODULE 2 • CONTENT & MEDIA",
    badge: "LESSON 4 • HYPERLINKS",
    title: "Clickable Links (<a href>)",
    subtitle: "<a href='...'> connects your page to any website in 1 click.",
    fileName: "lesson-4.html",
    defaultCode: `<h1>Useful Links</h1>\n<p>Learn coding free on <a href="https://nextsem.online" target="_blank">NextSem Academy</a>.</p>`,
  },
  {
    id: 5,
    module: 2,
    moduleTitle: "MODULE 2 • CONTENT & MEDIA",
    badge: "LESSON 5 • IMAGES",
    title: "Show Images (<img>)",
    subtitle: "src sets the image URL, and alt describes it for accessibility.",
    fileName: "lesson-5.html",
    defaultCode: `<h1>My Favorite Avatar</h1>\n<img src="https://avatars.githubusercontent.com/u/9919?s=160" alt="GitHub Octocat" width="120">\n<p>Loaded straight into the browser!</p>`,
  },
  {
    id: 6,
    module: 2,
    moduleTitle: "MODULE 2 • CONTENT & MEDIA",
    badge: "LESSON 6 • LISTS",
    title: "Bullet & Numbered Lists",
    subtitle: "<ul> makes bullet points, <ol> makes 1, 2, 3 steps.",
    fileName: "lesson-6.html",
    defaultCode: `<h2>Daily Coding Plan</h2>\n<ol>\n  <li>Open VS Code</li>\n  <li>Write HTML5</li>\n  <li>Push to GitHub Pages</li>\n</ol>`,
  },
  {
    id: 7,
    module: 3,
    moduleTitle: "MODULE 3 • STRUCTURE, FORMS & CAPSTONE",
    badge: "LESSON 7 • TABLES",
    title: "Data Tables (<table>)",
    subtitle: "<tr> creates a row, <th> a header cell, and <td> a data cell.",
    fileName: "lesson-7.html",
    defaultCode: `<h2>Student Marks</h2>\n<table>\n  <tr><th>Subject</th><th>Score</th></tr>\n  <tr><td>HTML5</td><td>95</td></tr>\n  <tr><td>VBA</td><td>92</td></tr>\n</table>`,
  },
  {
    id: 8,
    module: 3,
    moduleTitle: "MODULE 3 • STRUCTURE, FORMS & CAPSTONE",
    badge: "LESSON 8 • FORMS",
    title: "Interactive Forms (<form>)",
    subtitle: "Collect user names or emails with <input> and <button>.",
    fileName: "lesson-8.html",
    defaultCode: `<h2>Join NextSem</h2>\n<form>\n  <label>Name:</label><br>\n  <input type="text" placeholder="Enter your name"><br><br>\n  <button type="submit">Register Now</button>\n</form>`,
  },
  {
    id: 9,
    module: 3,
    moduleTitle: "MODULE 3 • STRUCTURE, FORMS & CAPSTONE",
    badge: "LESSON 9 • SEMANTIC LAYOUT",
    title: "Semantic Layout (<header>, <main>)",
    subtitle: "Semantic tags tell browsers & Google what each section means.",
    fileName: "lesson-9.html",
    defaultCode: `<header>\n  <h1>NextSem Tech Blog</h1>\n</header>\n<main>\n  <section>\n    <h2>Why Semantic HTML Matters</h2>\n    <p>Clean structure boosts SEO and accessibility.</p>\n  </section>\n</main>\n<footer>\n  <p>© 2026 Built with HTML5</p>\n</footer>`,
  },
  {
    id: 10,
    module: 3,
    moduleTitle: "MODULE 3 • STRUCTURE, FORMS & CAPSTONE",
    badge: "LESSON 10 • FINAL CAPSTONE",
    title: "Capstone: Personal Portfolio Card",
    subtitle: "Combine headings, lists, links, and forms into your live portfolio!",
    fileName: "index.html",
    defaultCode: `<header>\n  <h1>Er. Student Portfolio</h1>\n  <p>Full-Stack Learner at NextSem Academy</p>\n</header>\n<hr>\n<main>\n  <h2>Skills Mastered</h2>\n  <ul>\n    <li>HTML5 Semantic Structure</li>\n    <li>Tables, Forms &amp; Media</li>\n    <li>GitHub Pages Deployment</li>\n  </ul>\n  <p><a href="https://nextsem.online/html/" target="_blank">My HTML5 Track ↗</a></p>\n</main>`,
  },
];

const MODULES = [
  { id: 1, label: "MODULE 1 • WEB BASICS" },
  { id: 2, label: "MODULE 2 • CONTENT & MEDIA" },
  { id: 3, label: "MODULE 3 • STRUCTURE, FORMS & CAPSTONE" },
];

export default function HtmlInteractiveClient() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [activeLesson, setActiveLesson] = useState<number>(1);
  const [completed, setCompleted] = useState<number[]>([]);
  const [pushedMap, setPushedMap] = useState<Record<number, string>>({});
  const [pickerOpen, setPickerOpen] = useState(false);

  // Lesson 1 interactive visual demo state
  const [l1Running, setL1Running] = useState(false);
  const [l1Step, setL1Step] = useState<number>(0);

  // Code state per lesson
  const [codeByLesson, setCodeByLesson] = useState<Record<number, string>>({});

  // GitHub connection & push state
  const [ghConn, setGhConn] = useState<GitHubConnection | null>(null);
  const [ghConnecting, setGhConnecting] = useState(false);
  const [pushing, setPushing] = useState(false);
  const [pushStageText, setPushStageText] = useState<string | null>(null);
  const [pushError, setPushError] = useState<string | null>(null);
  const [portfolioUrl, setPortfolioUrl] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setGhConn(loadSavedGitHubConnection());

      // Load local progress first
      let localDone: number[] = [];
      try {
        const rawDone = localStorage.getItem("nextsem_html_completed");
        if (rawDone) localDone = JSON.parse(rawDone);
        const rawPushed = localStorage.getItem("nextsem_html_pushed");
        if (rawPushed) setPushedMap(JSON.parse(rawPushed));
        const rawPort = localStorage.getItem("nextsem_html_portfolio_url");
        if (rawPort) setPortfolioUrl(rawPort);
      } catch {
        // ignore
      }

      if (u?.uid) {
        try {
          const snap = await getDoc(doc(db, "users_progress", u.uid));
          if (snap.exists()) {
            const data = snap.data();
            const fsDone: number[] = Array.isArray(data.htmlInteractiveCompleted)
              ? data.htmlInteractiveCompleted
              : [];
            const bcaDays: number[] = Array.isArray(data.bca_practical?.completedDays)
              ? (data.bca_practical.completedDays as number[]).filter((d) => d >= 1 && d <= 10)
              : [];
            const bcaUrls: Record<number, string> = {};
            if (data.bca_practical?.githubRepoUrls && typeof data.bca_practical.githubRepoUrls === "object") {
              for (const [k, v] of Object.entries(data.bca_practical.githubRepoUrls as Record<string, string>)) {
                const num = Number(k);
                if (num >= 1 && num <= 10 && typeof v === "string" && v) {
                  bcaUrls[num] = v;
                }
              }
            }
            localDone = Array.from(
              new Set([
                ...localDone,
                ...fsDone,
                ...bcaDays,
                ...Object.keys(bcaUrls).map(Number),
              ])
            ).sort((a, b) => a - b);
            if (
              (data.htmlInteractivePushed && typeof data.htmlInteractivePushed === "object") ||
              Object.keys(bcaUrls).length > 0
            ) {
              setPushedMap((prev) => ({
                ...bcaUrls,
                ...(data.htmlInteractivePushed && typeof data.htmlInteractivePushed === "object"
                  ? (data.htmlInteractivePushed as Record<number, string>)
                  : {}),
                ...prev,
              }));
            }
          }
        } catch {
          // ignore offline Firestore
        }
      }

      setCompleted(localDone);
      if (localDone.length > 0) {
        const highest = Math.max(...localDone);
        setActiveLesson(Math.min(LESSONS.length, highest + 1));
      }
    });
    return () => unsub();
  }, []);

  const currentMeta = useMemo(
    () => LESSONS.find((l) => l.id === activeLesson) || LESSONS[0],
    [activeLesson]
  );

  const persistCompleted = async (nextDone: number[]) => {
    setCompleted(nextDone);
    try {
      localStorage.setItem("nextsem_html_completed", JSON.stringify(nextDone));
    } catch {
      // ignore
    }
    if (user?.uid) {
      try {
        await setDoc(
          doc(db, "users_progress", user.uid),
          {
            htmlInteractiveCompleted: nextDone,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      } catch {
        // ignore
      }
    }
  };

  const markLessonCompleteAndAdvance = async (lessonId: number) => {
    const nextDone = Array.from(new Set([...completed, lessonId])).sort((a, b) => a - b);
    await persistCompleted(nextDone);
    if (lessonId < 10) {
      setActiveLesson(lessonId + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleConnectGitHub = async () => {
    setGhConnecting(true);
    setPushError(null);
    try {
      const conn = await signInWithGitHubForPages();
      setGhConn(conn);
    } catch (err: unknown) {
      setPushError(err instanceof Error ? err.message : "GitHub connection failed.");
    } finally {
      setGhConnecting(false);
    }
  };

  const handlePushLesson = async () => {
    if (!ghConn) {
      await handleConnectGitHub();
      return;
    }
    setPushing(true);
    setPushError(null);
    setPushStageText("Starting push...");
    const codeToPush = codeByLesson[currentMeta.id] ?? currentMeta.defaultCode;

    try {
      const res = await saveHtmlCodeToGitHubPages({
        conn: ghConn,
        lessonId: currentMeta.id,
        lessonTitle: currentMeta.title,
        code: codeToPush,
        completedLessons: completed,
        avatarUrl: user?.photoURL || ghConn.avatarUrl || undefined,
        onProgress: (txt) => setPushStageText(txt),
      });

      const nextPushed = { ...pushedMap, [currentMeta.id]: res.lessonPageUrl };
      setPushedMap(nextPushed);
      setPortfolioUrl(res.pagesUrl);
      try {
        localStorage.setItem("nextsem_html_pushed", JSON.stringify(nextPushed));
        localStorage.setItem("nextsem_html_portfolio_url", res.pagesUrl);
      } catch {
        // ignore
      }

      const nextDone = Array.from(new Set([...completed, currentMeta.id])).sort((a, b) => a - b);
      await persistCompleted(nextDone);

      if (user?.uid) {
        await setDoc(
          doc(db, "users_progress", user.uid),
          {
            htmlInteractivePushed: nextPushed,
            htmlInteractivePortfolioUrl: res.pagesUrl,
          },
          { merge: true }
        ).catch(() => {});
      }
    } catch (err: unknown) {
      setPushError(err instanceof Error ? err.message : "Push to GitHub Pages failed.");
    } finally {
      setPushing(false);
      setPushStageText(null);
    }
  };

  const runLesson1Demo = () => {
    if (l1Running) return;
    setL1Running(true);
    setL1Step(1);
    setTimeout(() => setL1Step(2), 550);
    setTimeout(() => setL1Step(3), 1100);
    setTimeout(() => {
      setL1Step(4);
      setL1Running(false);
    }, 1650);
  };

  if (user === undefined) {
    return (
      <div className="min-h-[calc(100vh-4rem)] text-white flex items-center justify-center">
        <div className="text-sm font-mono text-emerald-400 animate-pulse">
          Loading NextSem HTML5...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <LibreAppleAuthGate
        redirectTo="/html"
        title="Learn Complete HTML5 from NextSem"
        subtitle="Build real web pages, preview live in Windows 11 &"
      />
    );
  }

  const liveUrl = pushedMap[currentMeta.id];

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full text-white px-4 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Centered Module & Lesson Picker */}
        <div className="relative mb-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-xs sm:text-sm font-bold text-emerald-300 transition cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>
              Module {currentMeta.module} • L{currentMeta.id}: {currentMeta.title}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${pickerOpen ? "rotate-180" : ""}`}
            />
          </button>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-black text-emerald-400">
            Academy ({completed.length}/10 ✓)
          </span>

          {portfolioUrl && (
            <a
              href={portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-sky-400/35 bg-sky-500/10 hover:bg-sky-500/20 text-xs font-bold text-sky-300 transition"
            >
              Portfolio Index <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {pickerOpen && (
            <div className="absolute top-12 left-1/2 -translate-x-1/2 z-40 w-[92vw] max-w-lg rounded-2xl border border-white/15 bg-[#120f0b]/95 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.85)] p-4 text-left max-h-[70vh] overflow-y-auto">
              {MODULES.map((mod) => (
                <div key={mod.id} className="mb-4 last:mb-0">
                  <div className="text-[11px] font-black tracking-wider text-emerald-400 uppercase px-2 mb-1.5">
                    {mod.label}
                  </div>
                  <div className="space-y-1.5">
                    {LESSONS.filter((l) => l.module === mod.id).map((l) => {
                      const isActive = l.id === activeLesson;
                      const isDone = completed.includes(l.id);
                      const isPushed = Boolean(pushedMap[l.id]);
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => {
                            setActiveLesson(l.id);
                            setPickerOpen(false);
                            setPushError(null);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                            isActive
                              ? "bg-emerald-500 text-slate-950 border-emerald-400 font-black"
                              : "bg-white/[0.03] hover:bg-white/[0.07] border-white/10 text-slate-200 font-semibold"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-black ${
                                isActive
                                  ? "bg-slate-950/20 text-slate-950"
                                  : "bg-emerald-500/15 text-emerald-300"
                              }`}
                            >
                              L{l.id}
                            </span>
                            <span className="text-xs sm:text-sm truncate">{l.title}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isPushed && (
                              <span className="px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-[10px] font-bold text-sky-300">
                                Pushed
                              </span>
                            )}
                            {isDone && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-bold text-emerald-300">
                                ✓ Done
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Need detailed tag reference?</span>
                <Link
                  href="/html/download-install-vscode-windows-11-setup-guide"
                  className="inline-flex items-center gap-1 font-bold text-emerald-400 hover:underline"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  98 HTML Reference Lessons →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Lesson Badge + Big Bold Minimal Title */}
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 text-xs font-black tracking-wider text-emerald-300 uppercase">
          &lt;/&gt; {currentMeta.badge}
        </span>

        <h1 className="mt-4 text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.08]">
          {currentMeta.title}
        </h1>

        <p className="mt-3 text-lg sm:text-2xl text-slate-300 font-medium max-w-2xl">
          {currentMeta.subtitle}
        </p>

        {/* LESSON 1: Interactive Visual Demo (Zero Code Pressure) */}
        {currentMeta.id === 1 ? (
          <div className="mt-8 w-full max-w-3xl rounded-3xl border border-white/15 bg-white/[0.03] p-6 sm:p-8 text-left shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-400" />
                  See HTML Turn Plain Text Into a Webpage
                </h2>
                <p className="text-sm text-slate-400">
                  Click the button below to watch 4 instant browser steps.
                </p>
              </div>
              <button
                type="button"
                onClick={runLesson1Demo}
                disabled={l1Running}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg transition cursor-pointer disabled:opacity-60"
              >
                <Play className="w-4 h-4 fill-current" />
                {l1Running ? "Building Page..." : "Run 1-Click HTML Demo"}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { s: 1, label: "1. Read File", desc: "index.html" },
                { s: 2, label: "2. Find Tags", desc: "<h1> & <p>" },
                { s: 3, label: "3. Style Text", desc: "Big Bold Title" },
                { s: 4, label: "4. Render", desc: "Live Webpage!" },
              ].map((card) => (
                <div
                  key={card.s}
                  className={`rounded-2xl border p-3.5 transition-all ${
                    l1Step >= card.s
                      ? "border-emerald-400/60 bg-emerald-500/15 text-white scale-[1.02]"
                      : "border-white/10 bg-white/[0.02] text-slate-400"
                  }`}
                >
                  <div className="text-xs font-black text-emerald-400">{card.label}</div>
                  <div className="text-xs sm:text-sm font-bold mt-1">{card.desc}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Browser Output:
              </div>
              {l1Step < 4 ? (
                <div className="text-slate-400 font-mono text-sm">
                  Welcome to NextSem. Learn HTML5 step by step.
                </div>
              ) : (
                <div className="bg-[var(--theme-card,#111827)] text-[var(--theme-text,#f8fafc)] border border-[var(--theme-border,#1e293b)] rounded-xl p-5 shadow-inner animate-fadeIn">
                  <h3 className="text-2xl font-black text-white">Welcome to NextSem!</h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Learn HTML5 step by step in Windows 11.
                  </p>
                  <span className="inline-block mt-3 px-4 py-1.5 rounded-full bg-[var(--theme-accent,#10b981)] text-slate-950 text-xs font-black">
                    Start Lesson 2 ↗
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* LESSONS 2–10: Editable Windows 11 HTML5 IDE + 1-Click GitHub Pages Push */
          <div className="mt-8 w-full space-y-5">
            <Win11HtmlIde
              lessonId={currentMeta.id}
              fileName={currentMeta.fileName}
              defaultCode={currentMeta.defaultCode}
              onCodeChange={(newCode) =>
                setCodeByLesson((prev) => ({ ...prev, [currentMeta.id]: newCode }))
              }
            />

            {/* 1-Click GitHub Pages Push Card */}
            <div className="w-full max-w-4xl mx-auto rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] px-5 py-4 flex flex-wrap items-center justify-between gap-4 text-left">
              <div>
                <div className="text-sm sm:text-base font-black text-white">
                  Save Lesson {currentMeta.id} to GitHub Pages
                </div>
                <div className="text-xs text-slate-400">
                  {pushStageText
                    ? pushStageText
                    : liveUrl
                    ? "Published live! Edit & Re-Push anytime."
                    : "Publishes your HTML code live on github.io."}
                </div>
                {pushError && (
                  <div className="mt-1 text-xs font-semibold text-rose-400">{pushError}</div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-black text-emerald-300 transition"
                  >
                    View Live Page <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={handlePushLesson}
                  disabled={pushing || ghConnecting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg transition cursor-pointer disabled:opacity-60"
                >
                  <CloudUpload className="w-4 h-4" />
                  {pushing
                    ? pushStageText || "Publishing..."
                    : ghConnecting
                    ? "Connecting GitHub..."
                    : ghConn
                    ? `${liveUrl ? "Re-Push" : "Push"} Lesson ${currentMeta.id} (@${ghConn.username})`
                    : "Connect GitHub & Push"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {currentMeta.id > 1 && (
            <button
              type="button"
              onClick={() => {
                setActiveLesson(currentMeta.id - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-sm font-bold text-slate-200 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Back: Lesson {currentMeta.id - 1}
            </button>
          )}

          {currentMeta.id < 10 ? (
            <button
              type="button"
              onClick={() => markLessonCompleteAndAdvance(currentMeta.id)}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm sm:text-base shadow-[0_0_30px_rgba(16,185,129,0.35)] transition cursor-pointer"
            >
              Complete &amp; Next: Lesson {currentMeta.id + 1}
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => markLessonCompleteAndAdvance(10)}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm sm:text-base shadow-[0_0_30px_rgba(16,185,129,0.35)] transition cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              {completed.includes(10) ? "HTML5 Track Completed!" : "Finish HTML5 Track"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
