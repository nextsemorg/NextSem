"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Terminal, ShieldCheck, Lock, LogIn, Laptop, CheckCircle2, 
  Copy, Check, ArrowRight, ExternalLink, Sparkles, BookOpen,
  Monitor, Cpu
} from "lucide-react";
import { auth, signInWithGoogle } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

const AUTHORIZED_EMAIL = "nextsem.academy@gmail.com";

interface LabStep {
  step: number;
  title: string;
  badge: string;
  commandWin: string;
  commandLinux: string;
  descriptionWin: string;
  descriptionLinux: string;
  screenshotWin?: string;
  screenshotLinux?: string;
  takeaway: string;
}

const LAB_STEPS: LabStep[] = [
  {
    step: 1,
    title: "Runtime Engine & Package Manager Inspection",
    badge: "Toolchain Inspection",
    commandWin: "node -v\nnpm -v",
    commandLinux: "node -v\nnpm -v",
    descriptionWin: "Verify active Node.js LTS runtime and npm global package manager inside PowerShell 7.",
    descriptionLinux: "Check standard Node.js runtime and npm binaries inside Linux Mint terminal.",
    screenshotLinux: "/screenshots/day1/step1_toolchain_linux.png",
    takeaway: "Node.js executes server-side JavaScript while npm handles package dependency resolution."
  },
  {
    step: 2,
    title: "Git Distributed Version Control & Identity Configuration",
    badge: "Identity Standard",
    commandWin: "git --version\ngit config --global user.name \"NextSem\"\ngit config --global user.email \"nextsem.academy@gmail.com\"",
    commandLinux: "git --version\ngit config --global user.name \"NextSem\"\ngit config --global user.email \"nextsem.academy@gmail.com\"",
    descriptionWin: "Inspect Git installation and configure author identity recorded in every subsequent commit header.",
    descriptionLinux: "Confirm Git package version (2.43.0+) and assign global author configuration in ~/.gitconfig.",
    screenshotLinux: "/screenshots/day1/step2_git_linux.png",
    takeaway: "Every Git commit stamps author credentials cryptographically to attribute project history."
  },
  {
    step: 3,
    title: "Workspace Bootstrapping & Multi-OS Repository Clone",
    badge: "Workspace Setup",
    commandWin: "mkdir nextsem-fullstack-lab\ncd nextsem-fullstack-lab\ngit init",
    commandLinux: "git clone https://github.com/nextsemorg/nextsem-cli.git\ncd nextsem-cli",
    descriptionWin: "Initialize a localized empty Git workspace repository with a hidden .git metadata catalog.",
    descriptionLinux: "Clone remote nextsem-cli repository from GitHub over HTTPS, downloading all remote objects.",
    screenshotLinux: "/screenshots/day1/step3_clone_linux.png",
    takeaway: "Git repositories can be initialized locally from scratch or cloned across multiple OS workstations."
  },
  {
    step: 4,
    title: "Semantic Documentation, Staging & First Commit",
    badge: "Atomic Commits",
    commandWin: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and intial commit\"",
    commandLinux: "ls -la\ngit log -n 2 --oneline",
    descriptionWin: "Generate primary README.md documentation, stage modifications into the index, and record a semantic commit.",
    descriptionLinux: "Inspect isolated file permissions and audit verified commit history (10f4c52 and 54985f7).",
    screenshotWin: "/screenshots/day1/step4_commit_win11.png",
    screenshotLinux: "/screenshots/day1/step4_log_linux.png",
    takeaway: "Semantic commit messages (feat, fix, chore) maintain high engineering readability across engineering teams."
  },
  {
    step: 5,
    title: "Cloud Synchronization & GitHub Remote Integration",
    badge: "Cloud Sync",
    commandWin: "git remote add origin https://github.com/nextsemorg/nextsem-cli.git\ngit push -u origin main",
    commandLinux: "git status\n# Working tree clean, up to date with origin/main",
    descriptionWin: "Link upstream origin remote on GitHub and push main branch with upstream tracking flags.",
    descriptionLinux: "Confirm full parity between guest Linux Mint filesystem and remote cloud repository.",
    screenshotWin: "/screenshots/day1/step5_push_win11.png",
    screenshotLinux: "/screenshots/day1/step5_verified_linux.png",
    takeaway: "Upstream tracking enables distributed teams to collaborate seamlessly across Windows and Linux environments."
  }
];

export default function Day1LessonClient() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [osTab, setOsTab] = useState<"win" | "linux">("win");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111216] flex items-center justify-center text-white">
        <div className="flex items-center gap-3 text-cyan-400 font-medium">
          <Sparkles className="w-5 h-5 animate-spin" />
          <span>Validating Academy Credentials...</span>
        </div>
      </div>
    );
  }

  // Strict Private Gatekeeper: Only nextsem.academy@gmail.com
  const isAuthorized = user && user.email === AUTHORIZED_EMAIL;

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#111216] text-white flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-[#181920] border border-red-500/30 rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-amber-500 to-red-500" />
          <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-5">
            <Lock className="w-8 h-8" />
          </div>

          <h1 className="text-xl font-bold text-white mb-2">Restricted Academy Access</h1>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">
            Yeh practical lesson privately published hai aur sirf verified NextSem Academy lead account (<code className="text-amber-400 font-mono text-xs">{AUTHORIZED_EMAIL}</code>) se signed in hone par hi view ho sakta hai.
          </p>

          {user ? (
            <div className="mb-6 p-4 rounded-xl bg-[#20222b] border border-gray-700/60 text-left">
              <p className="text-xs text-gray-400 mb-1">Currently Signed In As:</p>
              <p className="text-sm font-semibold text-gray-200">{user.email}</p>
              <p className="text-xs text-red-400 mt-2 flex items-center gap-1.5">
                <span>Access Denied: This email does not have lead privileges.</span>
              </p>
            </div>
          ) : null}

          <button
            onClick={() => signInWithGoogle()}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with nextsem.academy@gmail.com</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111216] text-gray-200 py-10 px-4 md:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Breadcrumb & Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <span>PHASE 1: DEV ENVIRONMENT & CLI</span>
              <span>/</span>
              <span className="text-amber-400">DAY 1</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Day 1: Developer Environment & Git Setup (Dual-OS)
            </h1>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>Authorized: {user.email}</span>
          </div>
        </div>

        {/* Dual-OS Switcher Banner */}
        <div className="bg-[#181920] border border-gray-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Environment Verification</span>
            <h2 className="text-lg font-bold text-white mt-1">Cross-Platform Verification Standard</h2>
            <p className="text-xs text-gray-400 mt-1 max-w-xl">
              Har command ko Windows 11 host aur Linux Mint 22 (VirtualBox) me live execute karke verify kiya gaya hai.
            </p>
          </div>

          {/* OS Switcher Tabs */}
          <div className="flex items-center bg-[#111216] p-1.5 rounded-xl border border-gray-700/60">
            <button
              onClick={() => setOsTab("win")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                osTab === "win"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Windows 11 Pro</span>
            </button>
            <button
              onClick={() => setOsTab("linux")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                osTab === "linux"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Linux Mint 22</span>
            </button>
          </div>
        </div>

        {/* 5 Laboratory Steps */}
        <div className="space-y-6">
          {LAB_STEPS.map((lab) => {
            const currentCmd = osTab === "win" ? lab.commandWin : lab.commandLinux;
            const currentDesc = osTab === "win" ? lab.descriptionWin : lab.descriptionLinux;
            const currentScreenshot = osTab === "win" ? (lab.screenshotWin || lab.screenshotLinux) : (lab.screenshotLinux || lab.screenshotWin);

            return (
              <div 
                key={lab.step}
                className="bg-[#181920] border border-gray-800 rounded-2xl p-6 transition-all hover:border-gray-700 shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold text-sm flex items-center justify-center">
                      0{lab.step}
                    </span>
                    <h3 className="text-base font-bold text-white">{lab.title}</h3>
                  </div>
                  <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded bg-[#22242f] text-gray-400 border border-gray-700/50">
                    {lab.badge}
                  </span>
                </div>

                <p className="text-xs text-gray-300 mb-4 leading-relaxed">
                  {currentDesc}
                </p>

                {/* Code Terminal Block */}
                <div className="relative mb-5 bg-[#0f1014] border border-gray-800/80 rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 bg-[#14151b] border-b border-gray-800 text-[11px] font-mono text-gray-400">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{osTab === "win" ? "PowerShell 7 (pwsh)" : "Linux Mint Bash Terminal"}</span>
                    </div>
                    <button
                      onClick={() => handleCopy(currentCmd, lab.step)}
                      className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                      {copiedIndex === lab.step ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-cyan-300/90 whitespace-pre overflow-x-auto">
                    {currentCmd}
                  </pre>
                </div>

                {/* Live Verified Screenshot Proof */}
                {currentScreenshot && (
                  <div className="mt-4 pt-4 border-t border-gray-800/60">
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-2.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verified Execution Proof ({osTab === "win" ? "Windows 11" : "Linux Mint 22"}):</span>
                    </div>
                    <div className="relative rounded-xl overflow-hidden border border-gray-700/60 bg-[#0d0e12] p-2 inline-block">
                      <img 
                        src={currentScreenshot} 
                        alt={`Step ${lab.step} proof`} 
                        className="max-h-72 rounded-lg object-contain"
                      />
                    </div>
                  </div>
                )}

                {/* Engineering Key Takeaway */}
                <div className="mt-4 text-[11px] text-gray-400 bg-[#14151b] p-3 rounded-lg border border-gray-800 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Engineering Insight:</strong> {lab.takeaway}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer & Upstream Link */}
        <div className="pt-6 border-t border-gray-800 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            Repository: <a href="https://github.com/nextsemorg/nextsem-cli" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">github.com/nextsemorg/nextsem-cli</a>
          </div>
          <div>
            NextSem Academy Full Stack Engineering &copy; 2026
          </div>
        </div>

      </div>
    </div>
  );
}

