"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coffee,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  HelpCircle,
  Keyboard,
  Moon,
  Sun,
} from "lucide-react";
import { getRedirectResult, onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { LIBRE_DOCS_LESSONS } from "@/data/libreDocsLessons";
import A5PrintToolbar from "@/components/A5PrintToolbar";
import LibreWriterVisualSim from "@/components/LibreWriterVisualSim";
import LibreGoogleDocsVerifier from "@/components/LibreGoogleDocsVerifier";
import LibreAppleAuthGate from "@/components/LibreAppleAuthGate";
import { loadSavedGitHubPages, type GitHubPagesRecord } from "@/lib/libreWriterGitHub";

type WriterTheme = "light" | "dark" | "coffee";

const THEME_STORAGE_KEY = "nextsem_libre_writer_theme";

const THEME_VARS: Record<WriterTheme, React.CSSProperties> = {
  light: {
    ["--lw-bg" as string]: "#f8fafc",
    ["--lw-header" as string]: "rgba(255, 255, 255, 0.94)",
    ["--lw-card" as string]: "#ffffff",
    ["--lw-card-alt" as string]: "#f1f5f9",
    ["--lw-border" as string]: "#cbd5e1",
    ["--lw-text" as string]: "#0f172a",
    ["--lw-muted" as string]: "#475569",
    ["--lw-accent" as string]: "#059669",
    ["--lw-accent-soft" as string]: "rgba(16, 185, 129, 0.10)",
    ["--lw-accent-border" as string]: "rgba(16, 185, 129, 0.45)",
  },
  dark: {
    ["--lw-bg" as string]: "#060c18",
    ["--lw-header" as string]: "rgba(6, 12, 24, 0.92)",
    ["--lw-card" as string]: "#0c1328",
    ["--lw-card-alt" as string]: "#090f20",
    ["--lw-border" as string]: "#1e293b",
    ["--lw-text" as string]: "#f1f5f9",
    ["--lw-muted" as string]: "#94a3b8",
    ["--lw-accent" as string]: "#34d399",
    ["--lw-accent-soft" as string]: "rgba(16, 185, 129, 0.14)",
    ["--lw-accent-border" as string]: "rgba(16, 185, 129, 0.38)",
  },
  coffee: {
    ["--lw-bg" as string]: "#17110d",
    ["--lw-header" as string]: "rgba(23, 17, 13, 0.94)",
    ["--lw-card" as string]: "#221913",
    ["--lw-card-alt" as string]: "#1b140f",
    ["--lw-border" as string]: "#3b2c22",
    ["--lw-text" as string]: "#f3e7d9",
    ["--lw-muted" as string]: "#c4af99",
    ["--lw-accent" as string]: "#e09f5a",
    ["--lw-accent-soft" as string]: "rgba(224, 159, 90, 0.14)",
    ["--lw-accent-border" as string]: "rgba(224, 159, 90, 0.42)",
  },
};

function renderStepWithLinks(step: string) {
  const parts = step.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold underline underline-offset-4 hover:opacity-85 break-all"
          style={{ color: "var(--lw-accent)" }}
        >
          <span>{part}</span>
          <ExternalLink className="w-4 h-4 shrink-0 inline" />
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function LibreDocsClient() {
  const router = useRouter();
  const [activeId, setActiveId] = useState<number>(1);
  const [notebookMode, setNotebookMode] = useState<boolean>(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [theme, setTheme] = useState<WriterTheme>("coffee");
  const [pagesRecord, setPagesRecord] = useState<GitHubPagesRecord | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);

  const [redirectingVba, setRedirectingVba] = useState<boolean>(false);

  useEffect(() => {
    void getRedirectResult(auth).catch(() => {});
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
      if (u && typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        if (params.get("track") !== "writer") {
          setRedirectingVba(true);
          router.replace("/libre/vba/");
        }
      }
    });
    return () => unsubAuth();
  }, [router]);

  useEffect(() => {
    setPagesRecord(loadSavedGitHubPages());
    const syncFromGlobal = () => {
      try {
        const isCoffee = document.documentElement.classList.contains("coffee-theme");
        const isDark = document.documentElement.classList.contains("dark");
        const saved = (localStorage.getItem("nextsem_reading_theme") ||
          localStorage.getItem(THEME_STORAGE_KEY)) as WriterTheme | null;
        if (isCoffee || saved === "coffee") setTheme("coffee");
        else if (isDark || saved === "dark") setTheme("dark");
        else if (saved === "light") setTheme("light");
      } catch {
        // ignore
      }
    };
    syncFromGlobal();
    const obs = new MutationObserver(syncFromGlobal);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const currentLesson =
    LIBRE_DOCS_LESSONS.find((l) => l.id === activeId) || LIBRE_DOCS_LESSONS[0];
  const visibleLessons = notebookMode ? LIBRE_DOCS_LESSONS : [currentLesson];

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

  if (redirectingVba) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#030712] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div
      style={{
        ...THEME_VARS[theme],
        backgroundColor: "var(--lw-bg)",
        color: "var(--lw-text)",
      }}
      className="min-h-screen transition-colors duration-200"
    >
      {/* Page Subheader (no duplicate Home / Theme / Profile) */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span
            className="text-xs font-mono font-bold uppercase block"
            style={{ color: "var(--lw-accent)" }}
          >
            LibreOffice Suite • Writer
          </span>
          <h1 className="text-xl sm:text-3xl font-black">
            LibreOffice Writer Tutorials
          </h1>
        </div>
        <span
          className="text-sm font-mono font-black px-3 py-1 rounded-xl border"
          style={{
            backgroundColor: "var(--lw-card)",
            borderColor: "var(--lw-border)",
            color: "var(--lw-accent)",
          }}
        >
          Lesson {activeId} / {LIBRE_DOCS_LESSONS.length}
        </span>
      </div>

      <main
        className={`w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 ${
          notebookMode ? "a5-notebook-shell my-4 !max-w-4xl" : ""
        }`}
      >
        {/* Lesson Quick Switcher */}
        <nav
          className="no-print flex flex-wrap items-center gap-2"
          aria-label="LibreOffice Writer tutorials"
        >
          {LIBRE_DOCS_LESSONS.map((l) => {
            const active = l.id === activeId;
            const shortTitle = l.title.split(",")[0].split("—")[0].trim();
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setActiveId(l.id)}
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-bold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? "var(--lw-accent)" : "var(--lw-card)",
                  borderColor: active ? "var(--lw-accent)" : "var(--lw-border)",
                  color: active ? "#0b0f17" : "var(--lw-text)",
                }}
              >
                <span className="font-mono font-black">L{l.id}</span>
                <span className="hidden sm:inline">{shortTitle}</span>
              </button>
            );
          })}
        </nav>

        <A5PrintToolbar
          title={
            notebookMode
              ? `LibreOffice Writer — All ${LIBRE_DOCS_LESSONS.length} Tutorials`
              : `LibreOffice Writer L${currentLesson.id}: ${currentLesson.title}`
          }
          notebookMode={notebookMode}
          onToggleNotebookMode={() => setNotebookMode((v) => !v)}
        />

        {visibleLessons.map((lesson) => (
          <article
            key={lesson.id}
            className={
              notebookMode
                ? "space-y-5"
                : "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            }
          >
            {/* Left Column: Lesson Content */}
            <div className={notebookMode ? "space-y-5" : "lg:col-span-7 space-y-5"}>
              {/* Header Card */}
              <section
                className="rounded-2xl border p-5 sm:p-7 space-y-3"
                style={{
                  backgroundColor: "var(--lw-card)",
                  borderColor: "var(--lw-border)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-xs sm:text-sm font-mono font-bold uppercase"
                    style={{ color: "var(--lw-accent)" }}
                  >
                    Lesson {lesson.id} &bull; {lesson.tag}
                  </span>
                  <FileText
                    className="w-5 h-5 shrink-0"
                    style={{ color: "var(--lw-accent)" }}
                  />
                </div>
                <h2 className="text-2xl sm:text-4xl font-black leading-tight">
                  {lesson.title}
                </h2>
                <p
                  className="text-base sm:text-lg leading-relaxed"
                  style={{ color: "var(--lw-muted)" }}
                >
                  {lesson.summary}
                </p>

                {/* Per-lesson Public GitHub Pages Link (shows user's uploaded screenshots) */}
                {pagesRecord?.pagesUrl && (
                  <div
                    className="no-print flex flex-wrap items-center gap-3 pt-2 border-t"
                    style={{ borderColor: "var(--lw-border)" }}
                  >
                    <a
                      href={pagesRecord.pagesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-bold hover:opacity-90 transition"
                      style={{
                        backgroundColor: "var(--lw-accent-soft)",
                        borderColor: "var(--lw-accent-border)",
                        color: "var(--lw-accent)",
                      }}
                    >
                      <Globe className="w-4 h-4 shrink-0" />
                      <span>View My Published GitHub Page (Screenshots)</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    {pagesRecord.repoUrl && (
                      <a
                        href={pagesRecord.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-mono font-semibold hover:underline"
                        style={{ color: "var(--lw-muted)" }}
                      >
                        <FolderGit2 className="w-4 h-4 shrink-0" />
                        <span>libre-writer/</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    )}
                  </div>
                )}
              </section>

              {/* Simple Large-Font Task Banner */}
              <section
                className="rounded-2xl border-2 p-5 sm:p-7"
                style={{
                  backgroundColor: "var(--lw-accent-soft)",
                  borderColor: "var(--lw-accent-border)",
                }}
              >
                <span
                  className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider block mb-1.5"
                  style={{ color: "var(--lw-accent)" }}
                >
                  Your Task • Lesson {lesson.id}
                </span>
                <p className="text-xl sm:text-3xl font-black leading-snug">
                  {lesson.pageTask}
                </p>
              </section>

              {/* Step-by-step */}
              <section
                className="rounded-2xl border p-5 sm:p-6 space-y-4"
                style={{
                  backgroundColor: "var(--lw-card)",
                  borderColor: "var(--lw-border)",
                }}
              >
                <h3 className="text-lg sm:text-xl font-black">1. Step-by-Step Guide</h3>
                <ul className="space-y-3">
                  {lesson.steps.map((step, i) => (
                    <li
                      key={i}
                      className="p-4 rounded-xl border flex items-start gap-3 text-base sm:text-lg leading-relaxed"
                      style={{
                        backgroundColor: "var(--lw-card-alt)",
                        borderColor: "var(--lw-border)",
                      }}
                    >
                      <CheckCircle2
                        className="w-5 h-5 shrink-0 mt-1"
                        style={{ color: "var(--lw-accent)" }}
                      />
                      <span>{renderStepWithLinks(step)}</span>
                    </li>
                  ))}
                </ul>

                {lesson.codeExample && (
                  <div
                    className="rounded-xl border overflow-hidden mt-4"
                    style={{ borderColor: "var(--lw-accent-border)" }}
                  >
                    <div
                      className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm font-mono font-bold"
                      style={{
                        backgroundColor: "var(--lw-accent-soft)",
                        color: "var(--lw-accent)",
                      }}
                    >
                      <span>{lesson.codeExample.title}</span>
                      <button
                        type="button"
                        onClick={() => navigator.clipboard?.writeText(lesson.codeExample!.code)}
                        className="px-2.5 py-1 rounded border font-sans text-xs font-bold hover:opacity-80"
                        style={{ borderColor: "var(--lw-accent-border)" }}
                      >
                        Copy Code
                      </button>
                    </div>
                    <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto bg-[#0c0c0c] text-[#e2e8f0] leading-relaxed">
                      <code>{lesson.codeExample.code}</code>
                    </pre>
                  </div>
                )}
              </section>

              {/* Shortcuts Table */}
              <section
                className="rounded-2xl border p-5 sm:p-6 space-y-4"
                style={{
                  backgroundColor: "var(--lw-card)",
                  borderColor: "var(--lw-border)",
                }}
              >
                <h3 className="text-lg sm:text-xl font-black flex items-center gap-2">
                  <Keyboard className="w-5 h-5" style={{ color: "var(--lw-accent)" }} />
                  <span>2. Key Shortcuts</span>
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm sm:text-base">
                    <thead>
                      <tr
                        className="border-b font-mono"
                        style={{
                          borderColor: "var(--lw-border)",
                          color: "var(--lw-accent)",
                        }}
                      >
                        <th className="py-2.5 px-3">Action</th>
                        <th className="py-2.5 px-3">Shortcut / Menu</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lesson.shortcuts.map((s) => (
                        <tr
                          key={s.action}
                          className="border-b last:border-b-0"
                          style={{ borderColor: "var(--lw-border)" }}
                        >
                          <td className="py-3 px-3 font-semibold">{s.action}</td>
                          <td
                            className="py-3 px-3 font-mono font-bold"
                            style={{ color: "var(--lw-accent)" }}
                          >
                            {s.keys}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Quick Check */}
              <section
                className="rounded-2xl border p-5 sm:p-6 space-y-4"
                style={{
                  backgroundColor: "var(--lw-card)",
                  borderColor: "var(--lw-border)",
                }}
              >
                <h3 className="text-lg sm:text-xl font-black flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" style={{ color: "var(--lw-accent)" }} />
                  <span>3. Quick Check</span>
                </h3>
                <div className="space-y-3">
                  {lesson.quickCheck.map((qc, idx) => {
                    const key = `${lesson.id}-${idx}`;
                    return (
                      <div
                        key={key}
                        className="p-4 rounded-xl border space-y-2"
                        style={{
                          backgroundColor: "var(--lw-card-alt)",
                          borderColor: "var(--lw-border)",
                        }}
                      >
                        <div className="text-base sm:text-lg font-bold">
                          Q{idx + 1}. {qc.q}
                        </div>
                        {notebookMode || revealed[key] ? (
                          <div
                            className="text-base font-semibold"
                            style={{ color: "var(--lw-accent)" }}
                          >
                            Ans: {qc.a}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setRevealed((p) => ({ ...p, [key]: true }))}
                            className="no-print text-sm font-bold hover:underline cursor-pointer"
                            style={{ color: "var(--lw-accent)" }}
                          >
                            Show Answer
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Right Column: Interactive Verification, GitHub Pages & Visual Guide */}
            <div
              className={
                notebookMode ? "space-y-5" : "lg:col-span-5 space-y-5 lg:sticky lg:top-20"
              }
            >
              <LibreGoogleDocsVerifier
                lesson={lesson}
                hasNextLesson={lesson.id < LIBRE_DOCS_LESSONS.length}
                onPublished={(record) => setPagesRecord(record)}
                onNextLesson={() => {
                  setActiveId((prev) => Math.min(LIBRE_DOCS_LESSONS.length, prev + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />

              <LibreWriterVisualSim key={lesson.id} lessonId={lesson.id} />
            </div>
          </article>
        ))}

        {/* Prev / Next */}
        {!notebookMode && (
          <div className="no-print flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={activeId <= 1}
              onClick={() => setActiveId((id) => Math.max(1, id - 1))}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl border text-sm sm:text-base font-bold disabled:opacity-40 cursor-pointer"
              style={{
                backgroundColor: "var(--lw-card)",
                borderColor: "var(--lw-border)",
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              disabled={activeId >= LIBRE_DOCS_LESSONS.length}
              onClick={() =>
                setActiveId((id) => Math.min(LIBRE_DOCS_LESSONS.length, id + 1))
              }
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl text-sm sm:text-base font-black disabled:opacity-40 cursor-pointer"
              style={{
                backgroundColor: "var(--lw-accent)",
                color: "#0b0f17",
              }}
            >
              <span>Next Lesson</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
