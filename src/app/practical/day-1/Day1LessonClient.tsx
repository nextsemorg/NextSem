"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import StudentOSSelectorCard, { SupportedOS, OS_DATA } from "@/components/portal/StudentOSSelectorCard";
import { useStudentProgress } from "@/context/StudentProgressContext";
import { 
  Terminal, ShieldCheck, CheckCircle2, 
  Copy, Check, ArrowRight, ArrowLeft, Sparkles,
  Monitor, Cpu, ListFilter, BookOpen, Layers,
  ChevronRight, ExternalLink, Apple, PlayCircle, AlertCircle,
  Download, Laptop, Lock, Unlock, UploadCloud, Image as ImageIcon,
  AlertTriangle, Eye, EyeOff, Scan, LogIn
} from "lucide-react";
import WindowsIcon from "@/components/WindowsIcon";

interface SubCheck {
  id: string;
  label: string;
  keywords: string[];
  hint: string;
}

interface LabStep {
  step: number;
  title: string;
  badge: string;
  installPrereq?: {
    toolName: string;
    downloadUrl: string;
    installGuideWin: string;
    installGuideMac: string;
    installGuideLinux: string;
  };
  commandWin: string;
  commandMac: string;
  commandLinux: string;
  descriptionWin: string;
  descriptionMac: string;
  descriptionLinux: string;
  expectedOutput: string;
  requiredChecks: SubCheck[];
  takeaway: string;
}

const LAB_STEPS: LabStep[] = [
  {
    step: 1,
    title: "Step 1: Node.js LTS & npm Installation & Verification",
    badge: "Runtime Engine",
    installPrereq: {
      toolName: "Node.js (LTS Version)",
      downloadUrl: "https://nodejs.org/en/download",
      installGuideWin: "If Node.js is not yet installed: visit nodejs.org/en/download, download the 'Windows Installer (.msi) LTS', and complete installation with default settings (restart your terminal afterwards).",
      installGuideMac: "If Node.js is missing on macOS: download the macOS pkg installer from nodejs.org, or run 'brew install node' in Terminal.",
      installGuideLinux: "Install on Linux by running: 'sudo apt update && sudo apt install -y nodejs npm' inside bash terminal."
    },
    commandWin: "node -v\nnpm -v",
    commandMac: "node -v\nnpm -v",
    commandLinux: "node -v\nnpm -v",
    expectedOutput: "node version (e.g., v20.x or v22.x) and npm version (e.g., 10.x)",
    requiredChecks: [
      {
        id: "node_version",
        label: "Node.js runtime version check",
        keywords: ["node", "v18", "v20", "v21", "v22", "v23", "v24"],
        hint: "Run 'node -v' to print your active Node version (e.g. v20.x or v22.x)."
      },
      {
        id: "npm_version",
        label: "npm package manager check",
        keywords: ["npm", "10.", "9.", "8."],
        hint: "Run 'npm -v' in the same terminal to print your npm version."
      }
    ],
    descriptionWin: "Verify active Node.js LTS runtime and npm global package manager inside Windows PowerShell or Command Prompt.",
    descriptionMac: "Verify installed Node.js LTS runtime and npm binaries inside macOS Terminal (zsh).",
    descriptionLinux: "Verify standard Node.js runtime and npm binaries inside Linux bash terminal.",
    takeaway: "Node.js executes server-side JavaScript locally on your machine while npm manages package dependencies."
  },
  {
    step: 2,
    title: "Step 2: Git Distributed Version Control & Author Identity Setup",
    badge: "Identity Standard",
    installPrereq: {
      toolName: "Git for Windows / macOS / Linux",
      downloadUrl: "https://git-scm.com/downloads",
      installGuideWin: "If Git is not installed: download '64-bit Git for Windows Setup' from git-scm.com/downloads/win and complete installation with default recommendations.",
      installGuideMac: "On macOS, type 'git' in Terminal to trigger the Apple Command Line Tools installation prompt, or execute 'brew install git'.",
      installGuideLinux: "Install Git on Linux by running 'sudo apt install -y git'."
    },
    commandWin: "git --version\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"your.email@example.com\"",
    commandMac: "git --version\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"your.email@example.com\"",
    commandLinux: "git --version\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"your.email@example.com\"",
    expectedOutput: "git version 2.x.x along with executed git config user identity",
    requiredChecks: [
      {
        id: "git_version",
        label: "Git version verification",
        keywords: ["git version", "2."],
        hint: "Run 'git --version' to confirm Git is installed and available in PATH."
      },
      {
        id: "git_config",
        label: "Git author identity configuration",
        keywords: ["config", "user.name", "user.email", "@", "global"],
        hint: "Execute BOTH 'git config --global user.name \"Your Name\"' and 'git config --global user.email \"your.email@example.com\"' so commits can be credited to you."
      }
    ],
    descriptionWin: "Inspect Git installation and configure author identity recorded in all subsequent commit headers.",
    descriptionMac: "Confirm Git package version and set global author identity in ~/.gitconfig for GitHub attribution.",
    descriptionLinux: "Confirm Git binaries and configure author credentials in the global git configuration.",
    takeaway: "Every Git commit records your identity cryptographically to trace code contributions across engineering teams."
  },
  {
    step: 3,
    title: "Step 3: Workspace Bootstrapping & Local Repository Initialization",
    badge: "Workspace Setup",
    commandWin: "mkdir nextsem-fullstack-lab\ncd nextsem-fullstack-lab\ngit init\ncode .",
    commandMac: "mkdir -p ~/Development/nextsem-fullstack-lab\ncd ~/Development/nextsem-fullstack-lab\ngit init\ncode .",
    commandLinux: "mkdir -p ~/nextsem-fullstack-lab\ncd ~/nextsem-fullstack-lab\ngit init\ncode .",
    expectedOutput: "Initialized empty Git repository in .../.git/",
    requiredChecks: [
      {
        id: "git_init",
        label: "Git repository initialization",
        keywords: ["initialized", ".git", "repository", "empty git repository"],
        hint: "Run 'git init' inside your new directory to bootstrap Git tracking."
      }
    ],
    descriptionWin: "Create dedicated workspace directory (`mkdir`), navigate inside (`cd`), initialize Git tracking (`git init`), and open workspace in VS Code (`code .`).",
    descriptionMac: "Bootstrap project directory, initialize Git tracking repository, and launch directly in VS Code.",
    descriptionLinux: "Initialize isolated repository workspace and open Visual Studio Code from bash CLI.",
    takeaway: "Running 'git init' generates a hidden .git metadata catalog that records line-by-line file history."
  },
  {
    step: 4,
    title: "Step 4: Creating First Web File, Staging & First Commit",
    badge: "Atomic Commits",
    commandWin: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit status\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and initial commit\"",
    commandMac: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit status\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and initial commit\"",
    commandLinux: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit status\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and initial commit\"",
    expectedOutput: "[main (root-commit)] feat: Day 1 workspace setup and initial commit",
    requiredChecks: [
      {
        id: "git_add_commit",
        label: "File staging and commit execution",
        keywords: ["commit", "main", "readme", "changed", "insertion", "root-commit", "status"],
        hint: "Stage your README.md file with 'git add README.md' and commit it with 'git commit -m \"...\"'."
      }
    ],
    descriptionWin: "Generate primary README.md documentation, audit repository status (`git status`), stage changes (`git add`), and record first atomic commit.",
    descriptionMac: "Generate documentation, stage files into git index, and commit snapshot with clean semantic message.",
    descriptionLinux: "Create initial documentation file, stage into staging index, and record verified commit.",
    takeaway: "Semantic commit messages (feat, fix, chore) maintain high engineering readability across software teams."
  },
  {
    step: 5,
    title: "Step 5: GitHub Remote Linking & Cloud Push",
    badge: "Cloud Sync",
    installPrereq: {
      toolName: "Free GitHub Account",
      downloadUrl: "https://github.com/signup",
      installGuideWin: "If you don't have a GitHub profile yet: visit github.com/signup to create a free developer account, then click 'New Repository'.",
      installGuideMac: "Register a free GitHub developer account at github.com/signup and create a new empty repository.",
      installGuideLinux: "Create your free developer profile on GitHub and create a new public repository."
    },
    commandWin: "git remote add origin https://github.com/<your-username>/nextsem-fullstack-lab.git\ngit branch -M main\ngit push -u origin main",
    commandMac: "git remote add origin https://github.com/<your-username>/nextsem-fullstack-lab.git\ngit branch -M main\ngit push -u origin main",
    commandLinux: "git remote add origin https://github.com/<your-username>/nextsem-fullstack-lab.git\ngit branch -M main\ngit push -u origin main",
    expectedOutput: "Branch 'main' set up to track remote branch 'main' from 'origin'.",
    requiredChecks: [
      {
        id: "git_push",
        label: "GitHub remote connection and push",
        keywords: ["main", "origin", "branch", "github.com", "push", "remote", "writing objects", "total"],
        hint: "Link your remote via 'git remote add origin ...' and push using 'git push -u origin main'."
      }
    ],
    descriptionWin: "Connect upstream origin remote on GitHub and push main branch with upstream tracking flags.",
    descriptionMac: "Link upstream GitHub repository URL and synchronize local commits with cloud remote.",
    descriptionLinux: "Connect remote origin and push local git tree to GitHub cloud repository.",
    takeaway: "Upstream tracking enables cloud backup and smooth continuous deployment with GitHub Pages."
  }
];

export default function Day1LessonClient() {
  const {
    user,
    openAuthModal,
    completedDays,
    githubRepoUrls,
    isDayCompleted,
    isCloudSynced,
    completeDayWithGitHub,
  } = useStudentProgress();
  const isDay1Done = isDayCompleted(1);
  const day1GithubUrl = githubRepoUrls?.["1"] || "";
  const [repoUrlInput, setRepoUrlInput] = useState<string>("");
  const [repoSyncStatus, setRepoSyncStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [isSyncingRepo, setIsSyncingRepo] = useState<boolean>(false);
  const [studentOS, setStudentOS] = useState<SupportedOS | null>(null);
  const [detectedOS, setDetectedOS] = useState<SupportedOS | null>(null);
  const [osMismatchWarning, setOsMismatchWarning] = useState<string | null>(null);

  // Pagination: 0 = OS Onboarding, 1..5 = Step 1 to 5
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [uploadedProofs, setUploadedProofs] = useState<Record<number, string>>({});
  const [ocrText, setOcrText] = useState<Record<number, string>>({});
  const [isOcrProcessing, setIsOcrProcessing] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<Record<number, string>>({});
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Auto-detect browser/machine OS for strict mismatch verification & load persistent progress
  useEffect(() => {
    if (typeof navigator !== "undefined") {
      const ua = (navigator.userAgent || "").toLowerCase();
      const platform = (navigator.platform || "").toLowerCase();
      let detected: SupportedOS = "windows";
      if (ua.includes("mac") || platform.includes("mac")) detected = "mac";
      else if (ua.includes("linux") || platform.includes("linux")) detected = "linux";
      setDetectedOS(detected);

      try {
        const savedOS = localStorage.getItem("nextsem_student_os") as SupportedOS;
        if (savedOS && OS_DATA[savedOS]) {
          setStudentOS(savedOS);
        }

        const savedSteps = localStorage.getItem("nextsem_day1_completed_steps");
        let loadedCompleted: number[] = [];
        if (savedSteps) {
          const parsed = JSON.parse(savedSteps);
          if (Array.isArray(parsed)) {
            setCompletedSteps(parsed);
            loadedCompleted = parsed;
          }
        }

        // Load saved screenshot proof URLs/indicators if available
        const savedProofs = localStorage.getItem("nextsem_day1_uploaded_proofs");
        if (savedProofs) {
          try {
            const parsedProofs = JSON.parse(savedProofs);
            if (parsedProofs && typeof parsedProofs === "object") {
              setUploadedProofs(parsedProofs);
            }
          } catch {}
        }

        // Determine resume step: If OS is selected, advance to the furthest step or first unfinished step
        if (savedOS && OS_DATA[savedOS]) {
          if (loadedCompleted.length >= 5) {
            setCurrentStepIndex(6); // All 5 steps completed
          } else if (loadedCompleted.length > 0) {
            const nextUnfinished = [1, 2, 3, 4, 5].find(s => !loadedCompleted.includes(s)) || 1;
            setCurrentStepIndex(nextUnfinished);
          } else {
            setCurrentStepIndex(1);
          }
        }
      } catch {}
    }
  }, []);

  // Sync Day 1 status with cloud/context progress when user is logged in or completedDays loads
  useEffect(() => {
    if (isDay1Done) {
      setCompletedSteps((prev) => (prev.length >= 5 ? prev : [1, 2, 3, 4, 5]));
      setCurrentStepIndex((prev) => (prev === 0 || prev < 6 ? 6 : prev));
    }
  }, [isDay1Done]);

  useEffect(() => {
    if (day1GithubUrl && !repoUrlInput) {
      setRepoUrlInput(day1GithubUrl);
    }
  }, [day1GithubUrl, repoUrlInput]);

  const handleSyncDay1ToCloud = async () => {
    if (!user) {
      openAuthModal();
      return;
    }
    setIsSyncingRepo(true);
    setRepoSyncStatus(null);
    const res = await completeDayWithGitHub(1, repoUrlInput);
    setRepoSyncStatus({ ok: res.success, text: res.message });
    setIsSyncingRepo(false);
  };

  const handleSelectOS = (os: SupportedOS) => {
    setStudentOS(os);
    try {
      localStorage.setItem("nextsem_student_os", os);
    } catch {}

    // Verify if chosen OS contradicts client environment
    if (detectedOS && detectedOS !== os) {
      setOsMismatchWarning(
        `Note: Your browser environment indicates you are browsing on ${OS_DATA[detectedOS].name}, but you selected ${OS_DATA[os].name}. Ensure you are executing commands on your target ${OS_DATA[os].name} machine.`
      );
    } else {
      setOsMismatchWarning(null);
    }
  };

  const proceedToStep1 = () => {
    if (studentOS) {
      setCurrentStepIndex(1);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // OCR Screenshot Processing using Tesseract.js (Client-side execution)
  const handleFileUpload = async (stepNum: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      setUploadedProofs(prev => ({ ...prev, [stepNum]: dataUrl }));
      setValidationErrors(prev => ({ ...prev, [stepNum]: "" }));

      // Perform real OCR text extraction on the uploaded screenshot
      setIsOcrProcessing(true);
      try {
        const { createWorker } = await import("tesseract.js");
        const worker = await createWorker("eng");
        const ret = await worker.recognize(dataUrl);
        const text = ret.data.text || "";
        await worker.terminate();

        setOcrText(prev => ({ ...prev, [stepNum]: text }));
      } catch (err) {
        console.warn("OCR recognition error:", err);
      } finally {
        setIsOcrProcessing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const verifyAndProceed = (lab: LabStep) => {
    const stepNum = lab.step;
    const screenshot = uploadedProofs[stepNum];
    const extracted = (ocrText[stepNum] || "").toLowerCase();

    // 1. Mandatory Screenshot Check
    if (!screenshot) {
      setValidationErrors(prev => ({
        ...prev,
        [stepNum]: "⚠️ Mandatory Screenshot Required! Please execute the required command on your terminal and upload an image showing the result."
      }));
      return;
    }

    // 2. Strict Multi-Check OCR Validation: Check whether ALL mandatory sub-checks pass
    if (lab.requiredChecks && lab.requiredChecks.length > 0) {
      const missingChecks = lab.requiredChecks.filter(check => {
        // Must contain at least one keyword for this specific sub-check
        return !check.keywords.some(kw => extracted.includes(kw.toLowerCase()));
      });

      if (missingChecks.length > 0) {
        const errorDetails = missingChecks
          .map(c => `• Missing: ${c.label} (${c.hint})`)
          .join("\n");

        setValidationErrors(prev => ({
          ...prev,
          [stepNum]: `⚠️ Screenshot Verification Incomplete!\nYour terminal screenshot does not show all required operations for this step:\n\n${errorDetails}\n\nPlease execute the missing command(s) in your terminal and upload an updated screenshot showing all outputs.`
        }));
        return;
      }
    }

    // 3. Mark Step Done & Move to Next Page
    setCompletedSteps(prev => {
      const next = prev.includes(stepNum) ? prev : [...prev, stepNum];
      try {
        localStorage.setItem("nextsem_day1_completed_steps", JSON.stringify(next));
      } catch {}
      return next;
    });

    // Also persist uploaded proof indicator so user doesn't have to re-upload on re-visits
    if (screenshot) {
      try {
        // Save proof preview / placeholder to local storage
        // Note: For large base64 images, save a short verified proof token or scaled data
        const currentSavedProofs = JSON.parse(localStorage.getItem("nextsem_day1_uploaded_proofs") || "{}");
        currentSavedProofs[stepNum] = screenshot.length > 50000 ? "verified_screenshot_token" : screenshot;
        localStorage.setItem("nextsem_day1_uploaded_proofs", JSON.stringify(currentSavedProofs));
      } catch {}
    }

    if (stepNum < 5) {
      setCurrentStepIndex(stepNum + 1);
    } else {
      setCurrentStepIndex(6); // Final Completion Page
    }
  };

  const currentLab = LAB_STEPS.find(l => l.step === currentStepIndex);

  return (
    <div className="min-h-screen bg-[#111216] text-gray-200 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-6 sm:py-8 px-3 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
        
        {/* ── BREADCRUMB & TOP CONTROLS BAR ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono border-b border-gray-800 pb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Link href="/full-stack-web-development-roadmap" className="text-gray-400 hover:text-[#04AA6D] transition-colors font-bold flex items-center gap-1">
              <span>« ROADMAP</span>
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-cyan-400 font-bold">PHASE 1: FOUNDATIONS</span>
            <span className="text-gray-600">/</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
              DAY 01 OF 100
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-slate-400">Status:</span>
            <span
              className={`px-2 py-0.5 rounded border font-extrabold ${
                isDay1Done || completedSteps.length >= 5
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                  : "bg-slate-900 border-slate-800 text-amber-400"
              }`}
            >
              {isDay1Done || completedSteps.length >= 5
                ? "Day 1 Completed (5/5)"
                : `${completedSteps.length}/5 Steps Done`}
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300 font-bold">
              Roadmap: {completedDays.length}d
            </span>
            {user && (
              <span
                className={`px-2 py-0.5 rounded border font-bold ${
                  isCloudSynced
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}
              >
                {isCloudSynced ? "Cloud Synced" : "Syncing..."}
              </span>
            )}
            {day1GithubUrl && (
              <a
                href={day1GithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-300 hover:text-sky-200 font-bold inline-flex items-center gap-1"
              >
                <span>GitHub Repo</span>
                <ExternalLink size={11} />
              </a>
            )}
          </div>
        </div>

        {/* ── GUEST / SIGN-IN CALLOUT (Non-blocking: reminds user to sign in to sync progress across devices) ── */}
        {!user && (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 via-purple-950/20 to-slate-900 border border-blue-500/30 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-400 shrink-0">
                <Sparkles size={16} />
              </div>
              <div className="text-xs">
                <span className="font-bold text-white">Save Progress to Cloud: </span>
                <span className="text-slate-300">You are browsing in guest mode. Your verified steps are saved locally. Sign in with Google to sync across all your devices & show on your public portfolio.</span>
              </div>
            </div>
            <button
              type="button"
              onClick={openAuthModal}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition-colors flex items-center gap-1.5 shadow-md shrink-0 cursor-pointer"
            >
              <LogIn size={13} />
              <span>Sign In with Google</span>
            </button>
          </div>
        )}

        {/* ── PAGE 0: MANDATORY OPERATING SYSTEM SELECTION PAGE ── */}
        {currentStepIndex === 0 && (
          <div className="space-y-6">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-[#04AA6D] border border-emerald-500/40 text-xs font-mono font-bold uppercase">
                Step 0: Workstation Setup
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Which Operating System are you using?
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">
                Choose your computer OS to ensure all shell commands, keyboard shortcuts, and package managers match your environment exactly.
              </p>
            </div>

            <StudentOSSelectorCard
              day={1}
              selectedOS={studentOS}
              onSelectOS={handleSelectOS}
            />

            {osMismatchWarning && (
              <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/50 text-xs text-amber-300 flex items-start gap-2.5">
                <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />
                <span>{osMismatchWarning}</span>
              </div>
            )}

            <div className="pt-4 flex justify-center">
              <button
                type="button"
                onClick={proceedToStep1}
                disabled={!studentOS}
                className={`px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-3 shadow-xl ${
                  studentOS
                    ? "bg-[#04AA6D] hover:bg-[#039861] text-black shadow-emerald-950 cursor-pointer animate-pulse"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed opacity-50"
                }`}
              >
                <span>Continue to Step 1: Toolchain Inspection</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ── PAGES 1 TO 5: STRICT SINGLE-STEP FOCUSED PAGE ── */}
        {currentStepIndex >= 1 && currentStepIndex <= 5 && currentLab && studentOS && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Step Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-black font-black text-lg flex items-center justify-center font-mono shadow-lg shadow-emerald-950/50">
                  0{currentLab.step}
                </div>
                <div>
                  <h2 className="text-lg sm:text-2xl font-black text-white">{currentLab.title}</h2>
                  <div className="text-xs text-slate-400">
                    Workstation: <span className="text-emerald-400 font-mono font-bold">{OS_DATA[studentOS].name}</span> &bull; Shell: <span className="text-cyan-400 font-mono">{OS_DATA[studentOS].terminalName}</span>
                  </div>
                </div>
              </div>

              <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#22242f] text-gray-300 border border-gray-700/60 font-bold">
                {currentLab.badge}
              </span>
            </div>

            {/* Prerequisite Download Box (if applicable) */}
            {currentLab.installPrereq && (
              <div className="p-4 sm:p-5 rounded-2xl bg-blue-950/40 border border-blue-500/40 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-blue-300 font-bold text-sm">
                    <Download size={16} className="text-blue-400" />
                    <span>Prerequisite Software: Install {currentLab.installPrereq.toolName} First</span>
                  </div>
                  <a
                    href={currentLab.installPrereq.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition-colors shadow-md"
                  >
                    <span>Official Download Link</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  💡 <strong>Setup Guide ({OS_DATA[studentOS].name}): </strong>
                  {studentOS === "windows"
                    ? currentLab.installPrereq.installGuideWin
                    : studentOS === "mac"
                    ? currentLab.installPrereq.installGuideMac
                    : currentLab.installPrereq.installGuideLinux}
                </p>
              </div>
            )}

            {/* Task Description */}
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
              {studentOS === "windows"
                ? currentLab.descriptionWin
                : studentOS === "mac"
                ? currentLab.descriptionMac
                : currentLab.descriptionLinux}
            </p>

            {/* Command Terminal Block */}
            <div className="bg-[#0b0c10] border border-gray-800 rounded-2xl overflow-hidden shadow-inner">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#14151c] border-b border-gray-800 text-xs font-mono text-gray-400">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>Execute inside {OS_DATA[studentOS].terminalName}:</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(studentOS === "windows" ? currentLab.commandWin : studentOS === "mac" ? currentLab.commandMac : currentLab.commandLinux, currentLab.step)}
                  className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-cyan-400 transition-colors cursor-pointer px-2 py-1 rounded bg-black/40 border border-slate-800"
                >
                  {copiedIndex === currentLab.step ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Command</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 sm:p-5 text-xs sm:text-sm font-mono text-cyan-300/95 whitespace-pre overflow-x-auto leading-relaxed">
                {studentOS === "windows" ? currentLab.commandWin : studentOS === "mac" ? currentLab.commandMac : currentLab.commandLinux}
              </pre>
            </div>

            {/* Expected Output */}
            <div className="p-3.5 rounded-xl bg-black/50 border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
              <span className="text-amber-400 font-bold uppercase block text-[10px] tracking-wider">
                Expected Terminal Output:
              </span>
              <code className="text-emerald-400 font-bold">{currentLab.expectedOutput}</code>
            </div>

            {/* ── MANDATORY SCREENSHOT PROOF UPLOAD & VERIFICATION BOX ── */}
            <div className={`p-5 rounded-3xl bg-black/60 border-2 transition-all space-y-4 ${
              completedSteps.includes(currentLab.step)
                ? "border-emerald-500/80 bg-emerald-950/20 shadow-[0_0_25px_rgba(4,170,109,0.15)]"
                : "border-emerald-500/40"
            }`}>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-[#04AA6D]" />
                  <h3 className="text-sm font-extrabold text-white">
                    {completedSteps.includes(currentLab.step) ? "Step Verification Status:" : "Mandatory Terminal Screenshot Verification:"}
                  </h3>
                </div>
                {completedSteps.includes(currentLab.step) ? (
                  <span className="text-xs text-emerald-400 font-mono font-bold flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <CheckCircle2 size={13} />
                    <span>VERIFIED & UNLOCKED</span>
                  </span>
                ) : (
                  <span className="text-xs text-slate-400 font-mono">
                    {isOcrProcessing ? "Scanning screenshot..." : "Upload terminal execution image"}
                  </span>
                )}
              </div>

              {completedSteps.includes(currentLab.step) ? (
                /* Already verified badge & smooth skip box */
                <div className="space-y-4 py-2">
                  <div className="p-4 rounded-2xl bg-emerald-900/30 border border-emerald-500/40 text-emerald-300 flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400">
                        <Check size={22} className="stroke-[3]" />
                      </div>
                      <div>
                        <div className="font-black text-sm text-white">Step {currentLab.step} Successfully Verified!</div>
                        <div className="text-xs text-slate-300">Your terminal screenshot was authenticated. You do not need to upload it again.</div>
                      </div>
                    </div>
                    {currentLab.step < 5 ? (
                      <button
                        type="button"
                        onClick={() => setCurrentStepIndex(currentLab.step + 1)}
                        className="px-5 py-2.5 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-black font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-950 cursor-pointer"
                      >
                        <span>Continue to Step {currentLab.step + 1} »</span>
                        <ArrowRight size={15} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCurrentStepIndex(6)}
                        className="px-5 py-2.5 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-black font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-emerald-950 cursor-pointer"
                      >
                        <span>View Day 1 Completion Page »</span>
                        <ArrowRight size={15} />
                      </button>
                    )}
                  </div>

                  {/* Optional re-upload toggle for students who want to replace proof */}
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                    <span>Need to re-test with a different screenshot?</span>
                    <label className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer flex items-center gap-1.5 underline">
                      <UploadCloud size={13} />
                      <span>Re-upload alternative screenshot</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(currentLab.step, e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                /* Unverified State: Upload and Verify */
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-300 max-w-md">
                      Execute the command in your terminal, take a screenshot of the window showing the result, and upload it here.
                    </p>
                    <label className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-black transition-colors cursor-pointer border border-slate-700 flex items-center gap-2 shadow-md">
                      <UploadCloud size={16} className="text-cyan-400" />
                      <span>{uploadedProofs[currentLab.step] ? "Change Screenshot" : "Upload Terminal Screenshot"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(currentLab.step, e)}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {isOcrProcessing && (
                    <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-xs text-cyan-300 flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                      <span>Analyzing screenshot with OCR to verify command execution...</span>
                    </div>
                  )}

                  {/* Display Uploaded User Screenshot */}
                  {uploadedProofs[currentLab.step] && uploadedProofs[currentLab.step] !== "verified_screenshot_token" && (
                    <div className="p-3 rounded-2xl border border-emerald-500/50 bg-emerald-950/20 space-y-2">
                      <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                        <CheckCircle2 size={14} />
                        <span>Your Attached Terminal Screenshot:</span>
                      </div>
                      <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-black max-h-72 flex items-center justify-center">
                        <img
                          src={uploadedProofs[currentLab.step]}
                          alt="User terminal proof"
                          className="max-h-72 object-contain"
                        />
                      </div>
                    </div>
                  )}

                  {/* Error Box */}
                  {validationErrors[currentLab.step] && (
                    <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/50 text-xs text-rose-300 flex items-start gap-2.5">
                      <AlertTriangle size={18} className="text-rose-400 shrink-0 mt-0.5" />
                      <span className="whitespace-pre-line">{validationErrors[currentLab.step]}</span>
                    </div>
                  )}

                  {/* ── LARGE ANIMATED SUBMISSION BUTTON ── */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => verifyAndProceed(currentLab)}
                      disabled={isOcrProcessing}
                      className="w-full py-4 px-6 rounded-2xl font-black text-sm sm:text-base uppercase tracking-wider bg-gradient-to-r from-emerald-500 via-[#04AA6D] to-teal-400 text-black hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(4,170,109,0.5)] transition-all flex items-center justify-center gap-3 cursor-pointer shadow-xl animate-pulse"
                    >
                      <Check size={20} className="stroke-[3]" />
                      <span>Verify Screenshot & Unlock Step {currentLab.step < 5 ? currentLab.step + 1 : "Day 2"}</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-800 text-xs">
              <button
                type="button"
                onClick={() => setCurrentStepIndex(currentStepIndex - 1)}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Previous Step</span>
              </button>

              <span className="text-slate-500 font-mono">
                Step {currentStepIndex} of 5
              </span>

              {completedSteps.includes(currentStepIndex) && currentStepIndex < 5 && (
                <button
                  type="button"
                  onClick={() => setCurrentStepIndex(currentStepIndex + 1)}
                  className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/20 flex items-center gap-1.5 cursor-pointer font-bold"
                >
                  <span>Next Step</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* ── PAGE 6: FINAL LAB COMPLETION PAGE ── */}
        {currentStepIndex === 6 && (
          <div className="text-center py-12 px-6 rounded-3xl bg-[#14151b] border-2 border-emerald-500/50 space-y-5 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-3xl bg-emerald-500/20 border-2 border-emerald-500 text-[#04AA6D] flex items-center justify-center mx-auto shadow-lg shadow-emerald-950">
              <CheckCircle2 size={44} className="stroke-[2.5]" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Day 1 Practical Environment Verified!
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Congratulations! You have verified Node.js LTS, Git global credentials, initialized your workspace repository, and synced with GitHub. Your machine is 100% prepared for Day 2.
              </p>
            </div>

            {/* Cloud & GitHub Repository Sync Status */}
            <div className="max-w-lg mx-auto rounded-2xl border border-slate-800 bg-[#0d1017] p-4 text-left space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-200">GitHub & Cloud Progress Status</span>
                <span
                  className={`px-2 py-0.5 rounded-full font-bold ${
                    isDay1Done
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                      : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                  }`}
                >
                  {isDay1Done ? "Synced to Profile" : "Local Only"}
                </span>
              </div>

              {day1GithubUrl && (
                <a
                  href={day1GithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:underline break-all"
                >
                  <span>{day1GithubUrl}</span>
                  <ExternalLink size={12} />
                </a>
              )}

              {!isDay1Done && (
                <div className="space-y-2">
                  <label className="block text-[11px] text-slate-400 font-mono">
                    Paste your Day 1 GitHub repository URL to record Day 1 on your profile:
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="url"
                      value={repoUrlInput}
                      onChange={(e) => setRepoUrlInput(e.target.value)}
                      placeholder="https://github.com/your-username/nextsem-fullstack-lab"
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={handleSyncDay1ToCloud}
                      disabled={isSyncingRepo}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-black text-xs cursor-pointer shrink-0"
                    >
                      {isSyncingRepo ? "Syncing..." : user ? "Sync to Profile" : "Sign In & Sync"}
                    </button>
                  </div>
                  {repoSyncStatus && (
                    <p className={`text-xs ${repoSyncStatus.ok ? "text-emerald-400" : "text-rose-400"}`}>
                      {repoSyncStatus.text}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setCurrentStepIndex(1)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
              >
                Review Steps 1–5
              </button>
              <Link
                href="/full-stack-web-development-roadmap"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-bold transition-colors"
              >
                « Back to Roadmap
              </Link>
              <Link
                href="/webdeveloper/day-2-html-headings-paragraphs-text-formatting"
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#04AA6D] hover:bg-[#039861] text-black text-xs font-black uppercase tracking-wider transition-all shadow-xl shadow-emerald-950 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Launch Day 2: HTML Headings »</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}

        </div>
      </main>
    </div>
  );
}
