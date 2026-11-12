"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import StudentOSSelectorCard, { SupportedOS, OS_DATA } from "@/components/portal/StudentOSSelectorCard";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { 
  Terminal, ShieldCheck, CheckCircle2, 
  Copy, Check, ArrowRight, ArrowLeft, Sparkles,
  Monitor, Cpu, ListFilter, BookOpen, Layers,
  ChevronRight, ExternalLink, Apple, PlayCircle, AlertCircle,
  Download, Laptop, Lock, Unlock, UploadCloud, Image as ImageIcon,
  AlertTriangle
} from "lucide-react";
import WindowsIcon from "@/components/WindowsIcon";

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
  screenshotWin?: string;
  screenshotLinux?: string;
  expectedOutput: string;
  validationKeywords: string[];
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
    expectedOutput: "v20.x.x / v22.x.x and 10.x.x",
    validationKeywords: ["v18", "v20", "v21", "v22", "v23", "v24", "node", "npm"],
    descriptionWin: "Verify active Node.js LTS runtime and npm global package manager inside Windows PowerShell or Command Prompt.",
    descriptionMac: "Verify installed Node.js LTS runtime and npm binaries inside macOS Terminal (zsh).",
    descriptionLinux: "Verify standard Node.js runtime and npm binaries inside Linux bash terminal.",
    screenshotLinux: "/screenshots/day1/step1_toolchain_linux.png",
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
    expectedOutput: "git version 2.x.x",
    validationKeywords: ["git version", "git", "2."],
    descriptionWin: "Inspect Git installation and configure author identity recorded in all subsequent commit headers.",
    descriptionMac: "Confirm Git package version and set global author identity in ~/.gitconfig for GitHub attribution.",
    descriptionLinux: "Confirm Git binaries and configure author credentials in the global git configuration.",
    screenshotLinux: "/screenshots/day1/step2_git_linux.png",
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
    validationKeywords: ["initialized", ".git", "repository", "empty"],
    descriptionWin: "Create dedicated workspace directory (`mkdir`), navigate inside (`cd`), initialize Git tracking (`git init`), and open workspace in VS Code (`code .`).",
    descriptionMac: "Bootstrap project directory, initialize Git tracking repository, and launch directly in VS Code.",
    descriptionLinux: "Initialize isolated repository workspace and open Visual Studio Code from bash CLI.",
    screenshotLinux: "/screenshots/day1/step3_clone_linux.png",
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
    validationKeywords: ["commit", "main", "README.md", "changed", "insertion"],
    descriptionWin: "Generate primary README.md documentation, audit repository status (`git status`), stage changes (`git add`), and record first atomic commit.",
    descriptionMac: "Generate documentation, stage files into git index, and commit snapshot with clean semantic message.",
    descriptionLinux: "Create initial documentation file, stage into staging index, and record verified commit.",
    screenshotWin: "/screenshots/day1/step4_commit_win11.png",
    screenshotLinux: "/screenshots/day1/step4_log_linux.png",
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
    validationKeywords: ["main", "origin", "branch", "github.com", "push", "remote"],
    descriptionWin: "Connect upstream origin remote on GitHub and push main branch with upstream tracking flags.",
    descriptionMac: "Link upstream GitHub repository URL and synchronize local commits with cloud remote.",
    descriptionLinux: "Connect remote origin and push local git tree to GitHub cloud repository.",
    screenshotWin: "/screenshots/day1/step5_push_win11.png",
    screenshotLinux: "/screenshots/day1/step5_verified_linux.png",
    takeaway: "Upstream tracking enables cloud backup and smooth continuous deployment with GitHub Pages."
  }
];

const CHRONOLOGICAL_LESSONS = [
  { day: 1, title: "Dev Environment & Git Setup (Dual-OS)", phase: "Foundations", href: "/webdeveloper/day-1", active: true },
  { day: 2, title: "HTML Headings, Paragraphs & Text Formatting", phase: "HTML5", href: "/webdeveloper/day-2-html-headings-paragraphs-text-formatting" },
  { day: 3, title: "HTML Links, Anchors & Image Assets", phase: "HTML5", href: "/webdeveloper/day-3-html-links-and-images" },
  { day: 4, title: "HTML Ordered/Unordered Lists & Tables", phase: "HTML5", href: "/webdeveloper/day-4-html-lists-and-tables" },
  { day: 5, title: "HTML Forms, Inputs & Client Validation", phase: "HTML5", href: "/webdeveloper/day-5-html-forms-and-input-elements" },
  { day: 6, title: "Semantic Tags & Complete Page Layout", phase: "HTML5", href: "/webdeveloper/day-6-html-semantic-elements-and-page-structure" },
  { day: 7, title: "Capstone: Personal Developer Portfolio v1", phase: "Project", href: "/webdeveloper/day-7-html-mini-project-student-profile-website" },
  { day: 8, title: "CSS3 Fundamentals & Style Connecting", phase: "CSS3", href: "/webdeveloper/day-8-css-introduction-and-connecting-css" },
  { day: 9, title: "CSS Selectors, Specificity & Box Model", phase: "CSS3", href: "/webdeveloper/day-9-css-selectors-and-basic-styling" },
  { day: 10, title: "Colors, Modern Typography & Layout Units", phase: "CSS3", href: "/webdeveloper/day-10-css-colors-fonts-and-text-styling" },
  { day: 14, title: "Modern Flexbox Alignment & Responsive Rows", phase: "CSS Layout", href: "/webdeveloper/day-14-flexbox-container-direction-justify-content" },
];

export default function Day1LessonClient() {
  const [studentOS, setStudentOS] = useState<SupportedOS | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [uploadedProofs, setUploadedProofs] = useState<Record<number, string>>({});
  const [terminalOutputs, setTerminalOutputs] = useState<Record<number, string>>({});
  const [validationErrors, setValidationErrors] = useState<Record<number, string>>({});
  const [verifyingStep, setVerifyingStep] = useState<number | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showLessonList, setShowLessonList] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  const isAdmin = currentUser?.email === "nextsem.academy@gmail.com";

  useEffect(() => {
    try {
      const savedOS = localStorage.getItem("nextsem_student_os") as SupportedOS;
      if (savedOS && OS_DATA[savedOS]) {
        setStudentOS(savedOS);
      }
      const savedSteps = localStorage.getItem("nextsem_day1_completed_steps");
      if (savedSteps) {
        const parsed = JSON.parse(savedSteps);
        if (Array.isArray(parsed)) {
          setCompletedSteps(parsed);
        }
      }
    } catch {}
  }, []);

  const handleSelectOS = (os: SupportedOS) => {
    setStudentOS(os);
    try {
      localStorage.setItem("nextsem_student_os", os);
    } catch {}
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleFileUpload = (stepNum: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        setUploadedProofs(prev => ({ ...prev, [stepNum]: result }));
        setValidationErrors(prev => ({ ...prev, [stepNum]: "" }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOutputChange = (stepNum: number, value: string) => {
    setTerminalOutputs(prev => ({ ...prev, [stepNum]: value }));
    setValidationErrors(prev => ({ ...prev, [stepNum]: "" }));
  };

  const verifyAndCompleteStep = (lab: LabStep) => {
    const stepNum = lab.step;
    const userText = (terminalOutputs[stepNum] || "").trim().toLowerCase();
    const hasImageProof = Boolean(uploadedProofs[stepNum]);

    // Validation Check: User must provide genuine terminal output or screenshot
    if (!hasImageProof && userText.length < 3) {
      setValidationErrors(prev => ({
        ...prev,
        [stepNum]: "⚠️ Step execution required! Please run the command inside your terminal and paste the command output or attach a screenshot to unlock the next step."
      }));
      return;
    }

    if (!hasImageProof && userText.length >= 3) {
      const matches = lab.validationKeywords.some(kw => userText.includes(kw.toLowerCase()));
      if (!matches && !isAdmin) {
        setValidationErrors(prev => ({
          ...prev,
          [stepNum]: `⚠️ Verification failed: Output did not match expected pattern ('${lab.expectedOutput}'). Please paste the authentic command output or attach a screenshot.`
        }));
        return;
      }
    }

    setVerifyingStep(stepNum);
    setValidationErrors(prev => ({ ...prev, [stepNum]: "" }));

    setTimeout(() => {
      setCompletedSteps(prev => {
        const next = prev.includes(stepNum) ? prev : [...prev, stepNum];
        try {
          localStorage.setItem("nextsem_day1_completed_steps", JSON.stringify(next));
        } catch {}
        return next;
      });
      setVerifyingStep(null);
    }, 800);
  };

  const nextLesson = CHRONOLOGICAL_LESSONS[1]; // Day 2
  const allStepsDone = completedSteps.length >= LAB_STEPS.length;

  return (
    <div className="min-h-screen bg-[#111216] text-gray-200 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-6 sm:py-8 px-3 sm:px-6 md:px-8">
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-7">
        
        {/* ── BREADCRUMB, CHRONOLOGY & TOP NAVIGATION BAR ── */}
        <div className="space-y-4 border-b border-gray-800 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 flex-wrap">
              <Link href="/full-stack-web-development-roadmap" className="text-gray-400 hover:text-[#04AA6D] transition-colors flex items-center gap-1 font-semibold">
                <span>« ROADMAP</span>
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-cyan-400 font-bold">PHASE 1: FOUNDATIONS</span>
              <span className="text-gray-600">/</span>
              <span className="px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/30 text-amber-300 font-bold">
                DAY 01 OF 100
              </span>
            </div>

            <button
              onClick={() => setShowLessonList(!showLessonList)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181920] hover:bg-[#22242f] border border-gray-700/80 text-xs font-sans font-bold text-gray-200 transition-colors cursor-pointer"
            >
              <ListFilter size={14} className="text-[#04AA6D]" />
              <span>{showLessonList ? "Hide Curriculum List" : "Browse All Lessons (Day 1–10+)"}</span>
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2 flex-wrap">
                <span className="text-[#04AA6D] font-mono">Day 1:</span>
                <span>Developer Environment & Git Setup</span>
              </h1>
              <p className="text-xs text-slate-400">
                Foundational Lab &bull; Step-by-Step Software Installation &bull; Output Verification Gatekeeper
              </p>
            </div>

            {nextLesson && (
              <div className="self-start md:self-auto shrink-0">
                <Link
                  href={allStepsDone ? nextLesson.href : "#"}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all ${
                    allStepsDone
                      ? "bg-slate-900 border-[#04AA6D] text-white hover:bg-[#04AA6D] hover:text-black cursor-pointer shadow-md"
                      : "bg-slate-900/50 border-slate-800 text-slate-500 cursor-not-allowed opacity-60"
                  }`}
                  title={allStepsDone ? "Day 2 Unlocked" : "Complete Day 1 steps to unlock Day 2"}
                >
                  <div className="text-right">
                    <div className="text-[10px] font-mono uppercase text-slate-400">
                      {allStepsDone ? "Unlocked" : "Locked"}
                    </div>
                    <div className="text-xs font-bold">Day 2: HTML Headings »</div>
                  </div>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    allStepsDone ? "bg-[#04AA6D] text-black" : "bg-slate-800 text-slate-600"
                  }`}>
                    {allStepsDone ? <ArrowRight size={14} /> : <Lock size={13} />}
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ── EXPANDABLE ALL-LESSONS MODAL / DRAWER ── */}
        {showLessonList && (
          <div className="bg-[#181920] border-2 border-[#04AA6D]/50 rounded-2xl p-5 space-y-4 shadow-2xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <div className="flex items-center gap-2">
                <BookOpen size={16} className="text-[#04AA6D]" />
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
                  Full Stack Practical Lab Sequence (Chronological)
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                100-Day Web Engineering Track
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-80 overflow-y-auto pr-1">
              {CHRONOLOGICAL_LESSONS.map((item) => (
                <Link
                  key={item.day}
                  href={item.href}
                  className={`p-3 rounded-xl border transition-all flex items-start gap-2.5 ${
                    item.active
                      ? "bg-[#04AA6D]/15 border-[#04AA6D] text-white shadow-sm"
                      : "bg-[#111216] border-gray-800 hover:border-gray-700 text-slate-300 hover:text-white"
                  }`}
                >
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                    item.active ? "bg-[#04AA6D] text-black" : "bg-gray-800 text-gray-400"
                  }`}>
                    {item.day < 10 ? `0${item.day}` : item.day}
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <span className="text-[10px] uppercase font-mono block text-[#04AA6D]">
                      {item.phase}
                    </span>
                    <p className="text-xs font-bold truncate leading-tight">
                      {item.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── MANDATORY STEP 0: EXPLICIT OS SELECTION PROMPT ── */}
        <StudentOSSelectorCard
          day={1}
          selectedOS={studentOS}
          onSelectOS={handleSelectOS}
        />

        {/* ── IF OS NOT SELECTED YET, BLOCK AND PROMPT USER TO PICK FIRST ── */}
        {!studentOS ? (
          <div className="p-8 rounded-3xl bg-[#14151b] border-2 border-amber-500/50 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto text-2xl font-black animate-bounce">
              👆
            </div>
            <div className="max-w-md mx-auto space-y-1">
              <h3 className="text-lg font-black text-white">Select Your Operating System Above</h3>
              <p className="text-xs text-slate-300">
                Please click on Windows 11, macOS, or Linux Mint to configure commands and unlock Step 1.
              </p>
            </div>
          </div>
        ) : (
          /* ── SEQUENTIAL STEP-BY-STEP WORKFLOW (LOCKED UNTIL PREVIOUS STEP COMPLETED) ── */
          <div className="space-y-7">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                <Layers size={16} className="text-[#04AA6D]" />
                <span>Sequential Lab Progress ({completedSteps.length}/{LAB_STEPS.length} Completed)</span>
              </h3>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                {allStepsDone ? "🎉 Day 1 100% Completed!" : `Currently on Step ${Math.min(5, completedSteps.length + 1)}`}
              </span>
            </div>

            {LAB_STEPS.map((lab) => {
              const isStepDone = completedSteps.includes(lab.step);
              const isUnlocked = lab.step === 1 || completedSteps.includes(lab.step - 1);
              const isCurrentActive = isUnlocked && !isStepDone;

              let currentCmd = lab.commandWin;
              let currentDesc = lab.descriptionWin;
              let currentInstall = lab.installPrereq?.installGuideWin;

              if (studentOS === "mac") {
                currentCmd = lab.commandMac;
                currentDesc = lab.descriptionMac;
                currentInstall = lab.installPrereq?.installGuideMac;
              } else if (studentOS === "linux") {
                currentCmd = lab.commandLinux;
                currentDesc = lab.descriptionLinux;
                currentInstall = lab.installPrereq?.installGuideLinux;
              }

              const currentScreenshot = studentOS === "windows" ? (lab.screenshotWin || lab.screenshotLinux) : (lab.screenshotLinux || lab.screenshotWin);

              // ── LOCKED STEP CARD (GREYED OUT & BLURRED) ──
              if (!isUnlocked) {
                return (
                  <div
                    key={lab.step}
                    className="relative rounded-3xl border border-gray-800/60 bg-[#121318]/40 p-6 opacity-40 grayscale select-none overflow-hidden"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 flex items-center justify-center font-mono font-bold">
                          0{lab.step}
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-slate-400">{lab.title}</h4>
                          <span className="text-xs text-slate-500 font-mono">🔒 Complete Step {lab.step - 1} to unlock this lab task</span>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-500 flex items-center gap-1.5 font-mono">
                        <Lock size={12} />
                        <span>Step {lab.step} Locked</span>
                      </div>
                    </div>
                  </div>
                );
              }

              // ── UNLOCKED / ACTIVE / COMPLETED STEP CARD ──
              return (
                <div 
                  key={lab.step}
                  className={`rounded-3xl border-2 transition-all p-5 sm:p-7 space-y-5 shadow-2xl relative ${
                    isStepDone
                      ? "bg-[#121d17] border-emerald-500/50 shadow-emerald-950/20"
                      : isCurrentActive
                      ? "bg-[#181920] border-emerald-400 shadow-emerald-950/40 ring-4 ring-emerald-500/10"
                      : "bg-[#181920] border-gray-800"
                  }`}
                >
                  {/* Top Step Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800/80 pb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-2xl font-black text-base flex items-center justify-center font-mono shadow-md ${
                        isStepDone
                          ? "bg-emerald-500 text-black shadow-emerald-950"
                          : "bg-cyan-500/20 border border-cyan-500/40 text-cyan-400"
                      }`}>
                        {isStepDone ? <Check size={20} className="stroke-[3]" /> : `0${lab.step}`}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-black text-white">{lab.title}</h3>
                        <div className="text-xs text-slate-400">
                          Target Shell: <span className="text-emerald-400 font-mono font-bold">{OS_DATA[studentOS].terminalName}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#22242f] text-gray-300 border border-gray-700/60 font-bold">
                        {lab.badge}
                      </span>
                      {isStepDone && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                          <CheckCircle2 size={13} className="text-emerald-400" />
                          <span>Verified & Done</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Software Prerequisite Download Box (if applicable) */}
                  {lab.installPrereq && (
                    <div className="p-4 rounded-2xl bg-blue-950/50 border border-blue-500/40 space-y-2.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-blue-300 font-bold text-sm">
                          <Download size={16} className="text-blue-400" />
                          <span>Prerequisite Software: Install {lab.installPrereq.toolName} first</span>
                        </div>
                        <a
                          href={lab.installPrereq.downloadUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition-colors shadow-md"
                        >
                          <span>Official Download Link</span>
                          <ExternalLink size={13} />
                        </a>
                      </div>
                      <p className="text-slate-300 text-xs leading-relaxed">
                        💡 <strong>Installation Guide ({OS_DATA[studentOS].name}): </strong> {currentInstall}
                      </p>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    {currentDesc}
                  </p>

                  {/* Code Terminal Block */}
                  <div className="bg-[#0b0c10] border border-gray-800 rounded-2xl overflow-hidden shadow-inner">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#14151c] border-b border-gray-800 text-xs font-mono text-gray-400">
                      <div className="flex items-center gap-2 text-cyan-300">
                        <Terminal className="w-4 h-4 text-cyan-400" />
                        <span>Run inside {OS_DATA[studentOS].name} {OS_DATA[studentOS].terminalName}:</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(currentCmd, lab.step)}
                        className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-cyan-400 transition-colors cursor-pointer px-2 py-1 rounded bg-black/40 border border-slate-800"
                      >
                        {copiedIndex === lab.step ? (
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
                      {currentCmd}
                    </pre>
                  </div>

                  {/* Expected Terminal Output & Verification Preview */}
                  <div className="p-3.5 rounded-xl bg-black/50 border border-slate-800/80 font-mono text-xs text-slate-300 space-y-1">
                    <span className="text-amber-400 font-bold uppercase block text-[10px] tracking-wider">
                      Expected Output on Terminal:
                    </span>
                    <code className="text-emerald-400 font-bold">{lab.expectedOutput}</code>
                  </div>

                  {/* ── MANDATORY PROOF SUBMISSION (TEXT OUTPUT OR SCREENSHOT) ── */}
                  <div className="p-4 rounded-2xl bg-black/50 border-2 border-slate-800 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={16} className="text-[#04AA6D]" />
                        <span className="text-xs sm:text-sm font-extrabold text-white">
                          Mandatory Execution Verification:
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-amber-400">
                        Paste output or upload screenshot
                      </span>
                    </div>

                    {/* Method 1: Paste Terminal Output */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                        <span>Paste your terminal output here:</span>
                        <span className="text-[10px] text-slate-500 font-mono">Example: {lab.expectedOutput}</span>
                      </label>
                      <input
                        type="text"
                        value={terminalOutputs[lab.step] || ""}
                        onChange={(e) => handleOutputChange(lab.step, e.target.value)}
                        placeholder={`Paste output from your terminal (e.g. ${lab.expectedOutput})`}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d0e12] border border-slate-700/80 focus:border-emerald-500 focus:outline-none text-xs font-mono text-emerald-300"
                      />
                    </div>

                    {/* Method 2: Screenshot Upload Proof */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-xs text-slate-400">Or attach terminal screenshot:</span>
                      <label className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer border border-slate-700 flex items-center gap-1.5">
                        <UploadCloud size={14} className="text-cyan-400" />
                        <span>{uploadedProofs[lab.step] ? "Change Screenshot" : "Upload Screenshot"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(lab.step, e)}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Show uploaded user screenshot */}
                    {uploadedProofs[lab.step] && (
                      <div className="p-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/20 inline-block">
                        <div className="text-[11px] text-emerald-400 font-bold mb-1 flex items-center gap-1">
                          <CheckCircle2 size={12} />
                          <span>Your Terminal Screenshot Attached:</span>
                        </div>
                        <img
                          src={uploadedProofs[lab.step]}
                          alt="User terminal proof"
                          className="max-h-52 rounded-lg object-contain"
                        />
                      </div>
                    )}

                    {/* Admin Reference Proof (ONLY visible to nextsem.academy@gmail.com) */}
                    {isAdmin && currentScreenshot && (
                      <div className="inline-block pt-2">
                        <span className="text-[11px] text-emerald-400 font-mono block mb-1">
                          🔒 Admin Verified Reference (Only visible to nextsem.academy@gmail.com):
                        </span>
                        <div className="rounded-xl overflow-hidden border border-emerald-700/60 bg-[#0d0e12] p-1.5 inline-block">
                          <img 
                            src={currentScreenshot} 
                            alt={`Step ${lab.step} reference proof`} 
                            className="max-h-56 rounded-lg object-contain"
                          />
                        </div>
                      </div>
                    )}

                    {/* Validation Error Message Box */}
                    {validationErrors[lab.step] && (
                      <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs text-rose-300 flex items-start gap-2 animate-in fade-in">
                        <AlertTriangle size={16} className="text-rose-400 shrink-0 mt-0.5" />
                        <span>{validationErrors[lab.step]}</span>
                      </div>
                    )}
                  </div>

                  {/* ── LARGE ANIMATED "VERIFY & MARK DONE" BUTTON AT EXACT BOTTOM ── */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => verifyAndCompleteStep(lab)}
                      disabled={verifyingStep === lab.step}
                      className={`w-full py-4 px-6 rounded-2xl font-black text-sm sm:text-base uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer shadow-xl ${
                        isStepDone
                          ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/80"
                          : "bg-gradient-to-r from-emerald-500 via-[#04AA6D] to-teal-400 text-black hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(4,170,109,0.5)] animate-pulse"
                      }`}
                    >
                      {verifyingStep === lab.step ? (
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 border-3 border-black border-t-transparent rounded-full animate-spin" />
                          <span>Verifying Your Terminal Output...</span>
                        </div>
                      ) : isStepDone ? (
                        <>
                          <CheckCircle2 size={20} className="stroke-[3]" />
                          <span>Step {lab.step} Verified! (Click to Re-verify)</span>
                        </>
                      ) : (
                        <>
                          <Check size={20} className="stroke-[3]" />
                          <span>Verify Output & Unlock Step {lab.step < 5 ? lab.step + 1 : "Day 2"}</span>
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Engineering Key Takeaway */}
                  <div className="text-xs text-gray-400 bg-[#121318] p-3.5 rounded-xl border border-gray-800 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Engineering Insight:</strong> {lab.takeaway}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── FINAL COMPLETION & DAY 2 JUMP BAR ── */}
        <div className="bg-[#181920] border-2 border-gray-800 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
          <Link
            href="/full-stack-web-development-roadmap"
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#111216] border border-gray-800 hover:border-gray-700 text-gray-300 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>« View Full Roadmap</span>
          </Link>

          <div className="text-center sm:text-right">
            <div className="text-xs text-slate-400 font-mono">
              Day 1 Progress: <span className="font-bold text-emerald-400">{completedSteps.length} of 5 Steps Done</span>
            </div>
            {!allStepsDone && (
              <div className="text-[11px] text-amber-400">
                Complete all steps sequentially to unlock Day 2
              </div>
            )}
          </div>

          {nextLesson && (
            <Link
              href={allStepsDone ? nextLesson.href : "#"}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl ${
                allStepsDone
                  ? "bg-[#04AA6D] hover:bg-[#039861] text-black shadow-emerald-950 cursor-pointer"
                  : "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed opacity-60"
              }`}
            >
              {allStepsDone ? (
                <>
                  <span>Continue to Day 2: HTML Headings »</span>
                  <ArrowRight size={16} />
                </>
              ) : (
                <>
                  <Lock size={14} />
                  <span>Day 2 Locked (Complete Day 1)</span>
                </>
              )}
            </Link>
          )}
        </div>

        {/* Upstream Footer */}
        <div className="pt-4 border-t border-gray-800 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            Verified GitHub Organization: <a href="https://github.com/nextsemorg" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">github.com/nextsemorg</a>
          </div>
          <div>
            NextSem Academy Full Stack Engineering &copy; 2026
          </div>
        </div>

      </div>
      </main>
    </div>
  );
}
