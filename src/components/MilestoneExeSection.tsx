"use client";

import React, { useEffect, useState } from "react";
import { Check, ChevronDown, Download, ExternalLink, PackageCheck, PlayCircle, Rocket, X, ZoomIn } from "lucide-react";
import {
  publishExeViaGitHubActions,
  signInWithGitHubForPages,
  type GitHubConnection,
} from "@/lib/libreWriterGitHub";
import ReleaseGuideVideoPlayer from "./ReleaseGuideVideoPlayer";

interface Props {
  lessonId: 10 | 20;
  appName: string;
  exeFileName: string;
  previewTitle: string;
  previewImg: string;
  githubConn: GitHubConnection | null;
  releaseUrl: string;
  onVerifiedRelease: (url: string) => void;
  onGitHubReconnected?: (conn: GitHubConnection) => void;
}

function getWindowsCsSource(lessonId: 10 | 20): string {
  return lessonId === 10
    ? `using System;
using System.Drawing;
using System.Windows.Forms;

public class CertificateForm : Form {
    TextBox txtName = new TextBox { Left = 130, Top = 24, Width = 220 };
    TextBox txtMarks = new TextBox { Left = 130, Top = 60, Width = 220 };
    Label lblOut = new Label { Left = 20, Top = 145, Width = 330, Height = 55, Font = new Font("Segoe UI", 10, FontStyle.Bold) };

    public CertificateForm() {
        Text = "NextSem Student Certificate Generator";
        Width = 390; Height = 250; StartPosition = FormStartPosition.CenterScreen;
        Controls.Add(new Label { Text = "Student Name:", Left = 20, Top = 27, Width = 105 });
        Controls.Add(txtName);
        Controls.Add(new Label { Text = "Marks (0-100):", Left = 20, Top = 63, Width = 105 });
        Controls.Add(txtMarks);
        var btn = new Button { Text = "Generate Certificate", Left = 130, Top = 100, Width = 220, Height = 32 };
        btn.Click += (s, e) => {
            int m = 0; int.TryParse(txtMarks.Text, out m);
            string grade = m >= 75 ? "DISTINCTION" : (m >= 40 ? "PASS" : "NEEDS PRACTICE");
            lblOut.Text = "CERTIFIED: " + txtName.Text + " (" + grade + " - " + m + "%)";
        };
        Controls.Add(btn);
        Controls.Add(lblOut);
    }
    [STAThread] static void Main() { Application.EnableVisualStyles(); Application.Run(new CertificateForm()); }
}`
    : `using System;
using System.Drawing;
using System.Windows.Forms;

public class InvoiceForm : Form {
    TextBox txtItem = new TextBox { Left = 130, Top = 24, Width = 220, Text = "Course Fee" };
    TextBox txtAmt = new TextBox { Left = 130, Top = 60, Width = 220, Text = "1000" };
    Label lblOut = new Label { Left = 20, Top = 145, Width = 340, Height = 60, Font = new Font("Segoe UI", 10, FontStyle.Bold) };

    public InvoiceForm() {
        Text = "NextSem GST Invoice & Receipt App";
        Width = 400; Height = 260; StartPosition = FormStartPosition.CenterScreen;
        Controls.Add(new Label { Text = "Item / Fee:", Left = 20, Top = 27, Width = 105 });
        Controls.Add(txtItem);
        Controls.Add(new Label { Text = "Base Amount (Rs):", Left = 20, Top = 63, Width = 105 });
        Controls.Add(txtAmt);
        var btn = new Button { Text = "Generate GST Receipt (18%)", Left = 130, Top = 100, Width = 220, Height = 32 };
        btn.Click += (s, e) => {
            double amt = 0; double.TryParse(txtAmt.Text, out amt);
            double total = amt * 1.18;
            lblOut.Text = txtItem.Text + " | Date: " + DateTime.Now.ToShortDateString() + "\\nTotal incl. 18% GST: Rs. " + total.ToString("0.00");
        };
        Controls.Add(btn);
        Controls.Add(lblOut);
    }
    [STAThread] static void Main() { Application.EnableVisualStyles(); Application.Run(new InvoiceForm()); }
}`;
}

function buildWindowsExeBat(lessonId: 10 | 20, exeFileName: string): string {
  const csCode = getWindowsCsSource(lessonId);

  const b64 = typeof window !== "undefined" ? btoa(csCode) : "";
  return `@echo off
echo Building ${exeFileName} using Windows .NET Compiler...
powershell -NoProfile -Command "[IO.File]::WriteAllBytes('%TEMP%\\app.cs', [Convert]::FromBase64String('${b64}'))"
C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\csc.exe /nologo /target:winexe /out:"%~dp0${exeFileName}" /r:System.Windows.Forms.dll /r:System.Drawing.dll "%TEMP%\\app.cs"
if exist "%~dp0${exeFileName}" (
  echo.
  echo SUCCESS! Created %~dp0${exeFileName}
  echo Upload ${exeFileName} to your GitHub Repository -^> Releases!
) else (
  echo Build failed. Check .NET Framework 4.0 availability.
)
pause
`;
}

export default function MilestoneExeSection({
  lessonId,
  appName,
  exeFileName,
  previewTitle,
  previewImg,
  githubConn,
  releaseUrl,
  onVerifiedRelease,
  onGitHubReconnected,
}: Props) {
  const githubUsername = githubConn?.username || "";
  const [zoomOpen, setZoomOpen] = useState(false);
  const [inputUrl, setInputUrl] = useState(
    releaseUrl ||
      (githubUsername
        ? `https://github.com/${githubUsername}/${githubUsername}.github.io/releases/tag/v${lessonId}.0`
        : "")
  );

  useEffect(() => {
    if (releaseUrl) {
      setInputUrl(releaseUrl);
    } else if (githubUsername && !inputUrl) {
      setInputUrl(`https://github.com/${githubUsername}/${githubUsername}.github.io/releases/tag/v${lessonId}.0`);
    }
  }, [releaseUrl, githubUsername, lessonId]);
  const [checking, setChecking] = useState(false);
  const [autoBuilding, setAutoBuilding] = useState(false);
  const [autoStage, setAutoStage] = useState("");
  const [showGuideVideo, setShowGuideVideo] = useState(false);
  const [showBackupOption, setShowBackupOption] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const handleAutoBuildRelease = async () => {
    if (!githubConn) {
      setErr("Connect GitHub above first to use 1-Click Auto-Build & Release.");
      return;
    }
    setErr(null);
    setAutoBuilding(true);
    try {
      const relUrl = await publishExeViaGitHubActions({
        conn: githubConn,
        lessonId,
        exeFileName,
        csSource: getWindowsCsSource(lessonId),
        onProgress: (s) => setAutoStage(s),
      });
      setInputUrl(relUrl);
      onVerifiedRelease(relUrl);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Auto-build failed.");
      setShowBackupOption(true);
    } finally {
      setAutoBuilding(false);
      setAutoStage("");
    }
  };

  const handleReconnectAndBuild = async () => {
    setErr(null);
    setAutoBuilding(true);
    try {
      setAutoStage("Reconnecting GitHub with workflow permission...");
      const freshConn = await signInWithGitHubForPages();
      onGitHubReconnected?.(freshConn);
      const relUrl = await publishExeViaGitHubActions({
        conn: freshConn,
        lessonId,
        exeFileName,
        csSource: getWindowsCsSource(lessonId),
        onProgress: (s) => setAutoStage(s),
      });
      setInputUrl(relUrl);
      onVerifiedRelease(relUrl);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Could not reconnect GitHub.");
    } finally {
      setAutoBuilding(false);
      setAutoStage("");
    }
  };

  const handleDownloadBuilder = () => {
    const content = buildWindowsExeBat(lessonId, exeFileName);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Build-${exeFileName.replace(/\.exe$/i, "")}.bat`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleVerifyRelease = async () => {
    setErr(null);
    const trimmed = inputUrl.trim();
    const match = trimmed.match(/github\.com\/([^/]+)\/([^/]+)\/releases/i);
    if (!match) {
      setErr("Paste a valid GitHub Releases URL: https://github.com/username/repo/releases");
      return;
    }
    setChecking(true);
    try {
      const [, owner, repo] = match;
      const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/releases`);
      if (!res.ok) throw new Error(`GitHub API returned ${res.status}. Make sure repo is public.`);
      const releases = (await res.json()) as Array<{
        html_url: string;
        assets?: Array<{ name: string }>;
      }>;
      const withExe = releases.find((r) =>
        (r.assets || []).some((a) => a.name.toLowerCase().endsWith(".exe"))
      );
      if (!withExe) {
        setErr(`No .exe file found in ${owner}/${repo} Releases yet. Attach ${exeFileName} to a Release and try again.`);
        return;
      }
      onVerifiedRelease(withExe.html_url || trimmed);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Could not verify GitHub Release.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="rounded-2xl border border-sky-500/40 bg-sky-950/20 p-4 sm:p-5 space-y-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-sky-300">
              🪟 Compulsory Windows .exe App Release
            </div>
            <h3 className="text-base font-black text-white mt-0.5">{appName}</h3>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-bold">
            2 Simple Options
          </span>
        </div>

        <p className="text-xs text-slate-300">
          Build <strong>{exeFileName}</strong> on GitHub Releases and verify your Release URL below to unlock the next lesson.
        </p>

        {/* Option 1: Primary 1-Click Cloud Build */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleAutoBuildRelease}
            disabled={autoBuilding}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer disabled:opacity-50 shadow-lg shadow-emerald-500/15 transition"
          >
            <Rocket className="w-4 h-4" />
            <span>{autoBuilding ? autoStage || "Building .exe..." : `Option 1: 1-Click Auto-Build ${exeFileName}`}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBackupOption((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-700 bg-slate-900/70 hover:border-sky-400/50 text-xs font-bold text-slate-300 hover:text-sky-300 cursor-pointer transition"
          >
            <span>{showBackupOption ? "Hide Option 2" : "If 1-Click fails → Option 2 (Manual)"}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showBackupOption ? "rotate-180" : ""}`} />
          </button>
        </div>

        {/* Option 2: Collapsible Manual Backup (only shown when toggled or if Option 1 fails) */}
        {showBackupOption && (
          <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-3.5 space-y-3">
            <div className="text-[11px] font-bold text-slate-300">
              Option 2 (Manual Backup): Download the .bat builder on Windows, run it to generate <strong>{exeFileName}</strong>, and upload it to GitHub Releases.
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadBuilder}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-black cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .bat Builder</span>
              </button>
              <a
                href={
                  githubUsername
                    ? `https://github.com/${githubUsername}/${githubUsername}.github.io/releases/new`
                    : "https://github.com/"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-xs font-black"
              >
                <span>Draft Release on GitHub (@{githubUsername || "GitHub"})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setShowGuideVideo((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-700 bg-slate-950/80 hover:border-sky-400/50 text-xs font-bold text-sky-300 cursor-pointer transition"
              >
                <PlayCircle className="w-3.5 h-3.5" />
                <span>{showGuideVideo ? "Hide 20s Guide" : "20s Video Guide"}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showGuideVideo ? "rotate-180" : ""}`} />
              </button>
            </div>
            {showGuideVideo && <ReleaseGuideVideoPlayer exeFileName={exeFileName} />}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-sky-500/20">
        <input
          type="url"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          placeholder="https://github.com/your-username/your-repo/releases/tag/v1.0"
          className="flex-1 min-w-[220px] px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500"
        />
        <button
          type="button"
          onClick={handleVerifyRelease}
          disabled={checking}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black disabled:opacity-50 cursor-pointer"
        >
          {releaseUrl ? <Check className="w-3.5 h-3.5" /> : <PackageCheck className="w-3.5 h-3.5" />}
          <span>{checking ? "Checking .exe..." : releaseUrl ? "✓ .exe Release Verified" : "Verify .exe Release"}</span>
        </button>
        {releaseUrl && (
          <>
            <a
              href={releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-emerald-500/40 text-emerald-300 text-xs font-bold"
            >
              <span>Open Release</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            {githubUsername && (
              <a
                href={`https://github.com/${githubUsername}/${githubUsername}.github.io/releases/download/v${lessonId}.0/${exeFileName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-sky-500/20 border border-sky-400/50 text-sky-300 text-xs font-black"
              >
                <Download className="w-3 h-3" />
                <span>Direct .exe</span>
              </a>
            )}
          </>
        )}
      </div>
      {err && (
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-bold text-amber-300">{err}</p>
          {/workflow|expired|401|403/i.test(err) && (
            <button
              type="button"
              onClick={handleReconnectAndBuild}
              disabled={autoBuilding}
              className="px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer disabled:opacity-50"
            >
              🔄 Reconnect GitHub &amp; Auto-Build Now
            </button>
          )}
        </div>
      )}

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              className="absolute -top-11 right-0 px-3 py-1.5 rounded-full bg-white text-slate-950 text-xs font-black inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
            <img
              src={previewImg}
              alt={previewTitle}
              className="w-full max-h-[85vh] object-contain rounded-2xl border border-slate-700 bg-slate-950"
            />
          </div>
        </div>
      )}
    </div>
  );
}
