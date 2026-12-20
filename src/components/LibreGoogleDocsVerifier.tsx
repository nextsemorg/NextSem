"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  LogIn,
  ShieldCheck,
  AlertCircle,
  FileCheck2,
  ImagePlus,
  Sparkles,
  ArrowRight,
  GitBranch,
  Globe,
  FolderGit2,
  UserCheck,
  X,
} from "lucide-react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth, signInWithGoogle } from "@/lib/firebase";
import type { LibreDocLesson } from "@/data/libreDocsLessons";
import {
  analyzeLibreScreenshot,
  connectGitHubWithToken,
  loadSavedGitHubConnection,
  loadSavedGitHubPages,
  saveGitHubConnection,
  saveScreenshotToGitHubPages,
  signInWithGitHubForPages,
  type GitHubConnection,
  type GitHubPagesRecord,
  type OcrAnalysisResult,
} from "@/lib/libreWriterGitHub";

interface VerifiedEntry {
  screenshotName?: string;
  detectedKeywords?: string[];
  pagesUrl?: string;
  verifiedAt: string;
}

export default function LibreGoogleDocsVerifier({
  lesson,
  onVerified,
  onNextLesson,
  hasNextLesson,
  onPublished,
}: {
  lesson: LibreDocLesson;
  onVerified?: (lessonId: number) => void;
  onNextLesson?: () => void;
  hasNextLesson?: boolean;
  onPublished?: (record: GitHubPagesRecord) => void;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [analysis, setAnalysis] = useState<OcrAnalysisResult | null>(null);

  const [githubConn, setGithubConn] = useState<GitHubConnection | null>(null);
  const [githubLoading, setGithubLoading] = useState(false);
  const [showTokenFallback, setShowTokenFallback] = useState(false);
  const [tokenInput, setTokenInput] = useState("");
  const [publishingPages, setPublishingPages] = useState(false);
  const [pagesRecord, setPagesRecord] = useState<GitHubPagesRecord | null>(null);

  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [verifiedMap, setVerifiedMap] = useState<Record<number, VerifiedEntry>>({});

  useEffect(() => {
    setPagesRecord(loadSavedGitHubPages());
    setGithubConn(loadSavedGitHubConnection());
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      const storageKey = u?.email
        ? `nextsem_libre_writer_verified_${u.email}`
        : "nextsem_libre_writer_verified_guest";
      try {
        const raw = localStorage.getItem(storageKey);
        setVerifiedMap(raw ? JSON.parse(raw) : {});
      } catch {
        setVerifiedMap({});
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    setStatusMsg(null);
    setScreenshotFile(null);
    setScreenshotPreview(null);
    setAnalysis(null);
    setOcrProgress(0);
  }, [lesson.id]);

  useEffect(() => {
    return () => {
      if (screenshotPreview) URL.revokeObjectURL(screenshotPreview);
    };
  }, [screenshotPreview]);

  const markLessonVerified = (
    fileName: string,
    keywords: string[],
    pagesUrl?: string
  ) => {
    const storageKey = user?.email
      ? `nextsem_libre_writer_verified_${user.email}`
      : "nextsem_libre_writer_verified_guest";
    const nextMap: Record<number, VerifiedEntry> = {
      ...verifiedMap,
      [lesson.id]: {
        screenshotName: fileName,
        detectedKeywords: keywords,
        pagesUrl: pagesUrl || verifiedMap[lesson.id]?.pagesUrl,
        verifiedAt: new Date().toISOString(),
      },
    };
    setVerifiedMap(nextMap);
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextMap));
    } catch {
      // ignore storage quota errors
    }
    onVerified?.(lesson.id);
  };

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    setStatusMsg(null);
    try {
      await signInWithGoogle();
    } catch {
      setStatusMsg({
        type: "err",
        text: "Google sign-in was cancelled or blocked. Please allow the popup and try again.",
      });
    } finally {
      setAuthLoading(false);
    }
  };

  const runAnalysis = async (file: File) => {
    setAnalyzing(true);
    setOcrProgress(5);
    setAnalysis(null);
    setStatusMsg(null);
    try {
      const res = await analyzeLibreScreenshot(file, lesson.id, (pct) => setOcrProgress(pct));
      setAnalysis(res);
      if (res.ok) {
        markLessonVerified(file.name, res.detectedKeywords, pagesRecord?.pagesUrl);
        setStatusMsg({ type: "ok", text: res.message });

        // If already connected to GitHub, auto-save to libre-writer/ and publish GitHub Pages
        if (githubConn) {
          await publishToGitHub(file, githubConn);
        }
      } else {
        setStatusMsg({ type: "err", text: res.message });
      }
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to analyse screenshot.",
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (screenshotPreview) URL.revokeObjectURL(screenshotPreview);
    setScreenshotFile(file);
    setScreenshotPreview(file ? URL.createObjectURL(file) : null);
    if (file) {
      void runAnalysis(file);
    }
  };

  const clearScreenshot = () => {
    if (screenshotPreview) URL.revokeObjectURL(screenshotPreview);
    setScreenshotFile(null);
    setScreenshotPreview(null);
    setAnalysis(null);
    setOcrProgress(0);
    setStatusMsg(null);
  };

  const handleGitHubSignIn = async () => {
    setGithubLoading(true);
    setStatusMsg(null);
    try {
      const conn = await signInWithGitHubForPages();
      setGithubConn(conn);
      setShowTokenFallback(false);
      setStatusMsg({
        type: "ok",
        text: `Signed in to GitHub as @${conn.username}!`,
      });
      if (screenshotFile && analysis?.ok) {
        await publishToGitHub(screenshotFile, conn);
      }
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || "";
      const msg = err instanceof Error ? err.message : "";
      if (code === "auth/operation-not-allowed" || code === "auth/configuration-not-found") {
        setShowTokenFallback(true);
        setStatusMsg({
          type: "err",
          text: "GitHub OAuth popup is not enabled on Firebase yet — paste a GitHub Personal Access Token (public_repo) below to connect.",
        });
      } else if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        setStatusMsg({
          type: "err",
          text: "GitHub sign-in popup was closed before completing. Please try again.",
        });
      } else {
        setShowTokenFallback(true);
        setStatusMsg({
          type: "err",
          text: `GitHub sign-in error (${code || "unknown"}): ${msg || "Please try again or connect with a public_repo token below."}`,
        });
      }
    } finally {
      setGithubLoading(false);
    }
  };

  const handleTokenConnect = async () => {
    if (!tokenInput.trim()) return;
    setGithubLoading(true);
    setStatusMsg(null);
    try {
      const conn = await connectGitHubWithToken(tokenInput);
      setGithubConn(conn);
      setShowTokenFallback(false);
      setTokenInput("");
      setStatusMsg({
        type: "ok",
        text: `Connected to GitHub as @${conn.username}!`,
      });
      if (screenshotFile && analysis?.ok) {
        await publishToGitHub(screenshotFile, conn);
      }
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Invalid GitHub token.",
      });
    } finally {
      setGithubLoading(false);
    }
  };

  const publishToGitHub = async (file: File, conn: GitHubConnection) => {
    setPublishingPages(true);
    try {
      const record = await saveScreenshotToGitHubPages({
        conn,
        file,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
      });
      setPagesRecord(record);
      onPublished?.(record);
      markLessonVerified(file.name, analysis?.detectedKeywords || [], record.pagesUrl);
      setStatusMsg({
        type: "ok",
        text: `Saved to ${record.repoName}/libre-writer/ and published to ${record.pagesUrl}!`,
      });
    } catch (err) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to publish to GitHub Pages.",
      });
    } finally {
      setPublishingPages(false);
    }
  };

  const currentVerified = verifiedMap[lesson.id];

  return (
    <section
      aria-label="Screenshot Verification and GitHub Pages"
      className="no-print rounded-2xl border p-5 sm:p-6 space-y-5"
      style={{
        backgroundColor: "var(--lw-card, #0c1328)",
        borderColor: "var(--lw-accent-border, rgba(16,185,129,0.35))",
        color: "var(--lw-text, #f1f5f9)",
      }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "var(--lw-accent-soft, rgba(16,185,129,0.12))",
              borderColor: "var(--lw-accent-border, rgba(16,185,129,0.35))",
              color: "var(--lw-accent, #34d399)",
            }}
          >
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2
              className="text-lg sm:text-xl font-black leading-tight"
              style={{ color: "var(--lw-text, #f1f5f9)" }}
            >
              {lesson.id === 1
                ? "Lesson 1: Install LibreOffice & Upload Screenshot"
                : `Verify Lesson ${lesson.id} & Save to GitHub Pages`}
            </h2>
            <p
              className="text-sm leading-relaxed mt-0.5"
              style={{ color: "var(--lw-muted, #94a3b8)" }}
            >
              {lesson.id === 1
                ? "Download & install LibreOffice on Windows, upload a screenshot of the setup or LibreOffice Writer search, and unlock Lesson 2."
                : "Upload your LibreOffice Writer screenshot for instant verification and save it to your GitHub Pages portfolio."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {currentVerified && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 px-3 py-1 text-xs font-bold text-emerald-400">
              <FileCheck2 className="w-3.5 h-3.5" />
              Verified ✓
            </span>
          )}
          {!user && (
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={authLoading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0c1328] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] hover:border-emerald-500/50 transition cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-emerald-500" />
              {authLoading ? "Signing in..." : "Gmail Sign-In"}
            </button>
          )}
        </div>
      </div>

      {/* Step 1: Upload & Analyse Screenshot */}
      <div
        className="rounded-xl border p-4 sm:p-5 space-y-3"
        style={{
          backgroundColor: "var(--lw-card-alt, #090f20)",
          borderColor: "var(--lw-border, #1e293b)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span
              className="w-7 h-7 rounded-full text-sm font-black flex items-center justify-center shrink-0 mt-0.5"
              style={{
                backgroundColor: "var(--lw-accent-soft, rgba(16,185,129,0.18))",
                color: "var(--lw-accent, #34d399)",
              }}
            >
              1
            </span>
            <div>
              <div
                className="text-base font-extrabold"
                style={{ color: "var(--lw-text, #f1f5f9)" }}
              >
                {lesson.id === 1
                  ? "Upload Screenshot of LibreOffice Install / Search"
                  : `Upload Screenshot of Lesson ${lesson.id} Work`}
              </div>
              <div
                className="text-sm leading-relaxed mt-0.5"
                style={{ color: "var(--lw-muted, #94a3b8)" }}
              >
                {lesson.id === 1
                  ? 'Capture the LibreOffice installer/Finish screen or Windows Search for "LibreOffice Writer" (Win + Shift + S) and upload it here.'
                  : "Take a screenshot of your LibreOffice Writer window and upload it for automatic verification."}
              </div>
            </div>
          </div>

          <label className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-sm sm:text-base font-bold text-white cursor-pointer transition shrink-0">
            <ImagePlus className="w-4 h-4" />
            <span>{screenshotFile ? "Upload Another Screenshot" : "Upload Screenshot"}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {analyzing && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 animate-pulse" />
                Analysing screenshot with OCR...
              </span>
              <span>{ocrProgress}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-200"
                style={{ width: `${ocrProgress}%` }}
              />
            </div>
          </div>
        )}

        {screenshotPreview && screenshotFile && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/70 p-2.5">
            <div className="flex items-center gap-3 min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={screenshotPreview}
                alt="Uploaded LibreOffice Writer screenshot"
                className="w-16 h-12 object-cover rounded-lg border border-[var(--border-subtle)] shrink-0"
              />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                  {screenshotFile.name}
                </div>
                {analysis ? (
                  <div
                    className={`text-[11px] font-semibold ${
                      analysis.ok ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {analysis.ok
                      ? `Verified ✓ Detected: ${analysis.detectedKeywords.join(", ") || "LibreOffice Writer"}`
                      : "Verification failed — please upload a clearer screenshot"}
                  </div>
                ) : (
                  <div className="text-[11px] text-[var(--text-secondary)]">Ready</div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={clearScreenshot}
              aria-label="Remove screenshot"
              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {(analysis?.ok || currentVerified) && hasNextLesson && onNextLesson && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-3">
            <span className="text-xs sm:text-sm font-bold text-emerald-300">
              Everything looks good! You&apos;re ready for the next level.
            </span>
            <button
              type="button"
              onClick={onNextLesson}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-4 py-2 text-xs sm:text-sm font-black text-slate-950 transition cursor-pointer"
            >
              <span>Go to Lesson {lesson.id + 1}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Step 2: Save to GitHub (`libre-writer` folder) & Publish GitHub Pages */}
      <div
        className="rounded-xl border p-4 sm:p-5 space-y-3"
        style={{
          backgroundColor: "var(--lw-card-alt, #090f20)",
          borderColor: "var(--lw-border, #1e293b)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span
              className="w-7 h-7 rounded-full text-sm font-black flex items-center justify-center shrink-0 mt-0.5"
              style={{
                backgroundColor: "var(--lw-accent-soft, rgba(16,185,129,0.18))",
                color: "var(--lw-accent, #34d399)",
              }}
            >
              2
            </span>
            <div>
              <div
                className="text-base font-extrabold"
                style={{ color: "var(--lw-text, #f1f5f9)" }}
              >
                Save to GitHub (<code className="font-mono" style={{ color: "var(--lw-accent, #34d399)" }}>libre-writer/</code>) &amp; Publish GitHub Pages
              </div>
              <div
                className="text-sm leading-relaxed mt-0.5"
                style={{ color: "var(--lw-muted, #94a3b8)" }}
              >
                Log in to GitHub to save your screenshot in <code className="font-mono">libre-writer</code> and publish your public portfolio page.
              </div>
            </div>
          </div>

          {githubConn ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-400">
                <GitBranch className="w-3.5 h-3.5" />
                @{githubConn.username}
              </span>
              <button
                type="button"
                onClick={() => {
                  saveGitHubConnection(null);
                  setGithubConn(null);
                }}
                className="text-xs font-semibold text-rose-400 hover:underline cursor-pointer"
              >
                Switch
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleGitHubSignIn}
              disabled={githubLoading}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 px-4 py-2 text-xs sm:text-sm font-bold text-white dark:text-slate-950 transition cursor-pointer shrink-0"
            >
              <GitBranch className="w-4 h-4" />
              {githubLoading ? "Connecting..." : "Sign in with GitHub"}
            </button>
          )}
        </div>

        {showTokenFallback && !githubConn && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 space-y-2">
            <div className="text-xs text-amber-200">
              Create a classic token with <code className="font-mono font-bold">public_repo</code> scope{" "}
              <a
                href="https://github.com/settings/tokens/new?scopes=public_repo&description=NextSem+Libre+Writer"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-bold"
              >
                here on GitHub
              </a>{" "}
              and paste it below:
            </div>
            <div className="flex gap-2">
              <input
                type="password"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="ghp_..."
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                onClick={handleTokenConnect}
                disabled={githubLoading}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Connect
              </button>
            </div>
          </div>
        )}

        {githubConn && screenshotFile && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-xs text-[var(--text-secondary)]">
              Target folder: <code className="font-mono text-emerald-400">{githubConn.username}.github.io/libre-writer/</code>
            </span>
            <button
              type="button"
              onClick={() => void publishToGitHub(screenshotFile, githubConn)}
              disabled={publishingPages || !analysis?.ok}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-4 py-2 text-xs sm:text-sm font-bold text-white transition cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              {publishingPages ? "Publishing to GitHub Pages..." : "Save & Publish GitHub Page"}
            </button>
          </div>
        )}

        {pagesRecord && (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs">
            <a
              href={pagesRecord.pagesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-emerald-400 hover:underline"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Public GitHub Page: {pagesRecord.pagesUrl}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={pagesRecord.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-sky-400 hover:underline"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>libre-writer folder</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link
              href="/profile"
              className="inline-flex items-center gap-1.5 font-bold text-amber-300 hover:underline ml-auto"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>View on My Profile</span>
            </Link>
          </div>
        )}
      </div>

      {statusMsg && (
        <div
          className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium ${
            statusMsg.type === "ok"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
              : "border-rose-500/40 bg-rose-500/10 text-rose-400"
          }`}
        >
          {statusMsg.type === "ok" ? (
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}
    </section>
  );
}
