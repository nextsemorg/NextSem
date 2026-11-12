"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import StudentOSSelectorCard, { SupportedOS, OS_DATA } from "@/components/portal/StudentOSSelectorCard";
import { 
  Terminal, ShieldCheck, CheckCircle2, 
  Copy, Check, ArrowRight, ArrowLeft, Sparkles,
  Monitor, Cpu, ListFilter, BookOpen, Layers,
  ChevronRight, ExternalLink, Apple, PlayCircle, AlertCircle,
  Download, Laptop, FolderGit2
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
  takeaway: string;
}

const LAB_STEPS: LabStep[] = [
  {
    step: 1,
    title: "Runtime Engine: Node.js LTS & npm Installation & Verification",
    badge: "Toolchain Inspection",
    installPrereq: {
      toolName: "Node.js (LTS Version)",
      downloadUrl: "https://nodejs.org/en/download",
      installGuideWin: "Agar aapke PC me Node.js pehle se nahi hai: nodejs.org/en/download par jayein, 'Windows Installer (.msi) LTS' download karein aur Next-Next karke install karein (Restart terminal after install).",
      installGuideMac: "Agar macOS par Node.js nahi hai: nodejs.org se macOS pkg installer download karein ya terminal me 'brew install node' chalayein.",
      installGuideLinux: "Linux par install karne ke liye: terminal me 'sudo apt update && sudo apt install -y nodejs npm' chalayein."
    },
    commandWin: "node -v\nnpm -v",
    commandMac: "node -v\nnpm -v",
    commandLinux: "node -v\nnpm -v",
    descriptionWin: "Verify karein ki Node.js LTS runtime aur npm successfully install ho chuke hain. Dono command PowerShell ya Command Prompt me run karke version number check karein (jaise v20.x ya v22.x).",
    descriptionMac: "macOS Terminal (zsh) me Node.js aur npm version verify karein. Agar 'command not found' aaye to pehle upar diye link se Node install karein.",
    descriptionLinux: "Linux terminal me 'node -v' aur 'npm -v' run karke binaries verify karein.",
    screenshotLinux: "/screenshots/day1/step1_toolchain_linux.png",
    takeaway: "Node.js JavaScript ko aapke computer par locally run karta hai aur npm saare developer packages install karta hai."
  },
  {
    step: 2,
    title: "Git Distributed Version Control & Author Identity Setup",
    badge: "Identity Standard",
    installPrereq: {
      toolName: "Git for Windows / macOS / Linux",
      downloadUrl: "https://git-scm.com/downloads",
      installGuideWin: "Agar Git install nahi hai: git-scm.com/downloads/win par jayein, '64-bit Git for Windows Setup' download karke install karein (default settings choose karein).",
      installGuideMac: "macOS par Terminal me 'git' type karein, system automatically Apple Command Line Tools install karne ka prompt dega, ya 'brew install git' use karein.",
      installGuideLinux: "Linux terminal me 'sudo apt install -y git' run karein."
    },
    commandWin: "git --version\ngit config --global user.name \"Aapka Naam\"\ngit config --global user.email \"aapka.email@example.com\"",
    commandMac: "git --version\ngit config --global user.name \"Aapka Naam\"\ngit config --global user.email \"aapka.email@example.com\"",
    commandLinux: "git --version\ngit config --global user.name \"Aapka Naam\"\ngit config --global user.email \"aapka.email@example.com\"",
    descriptionWin: "Git version verify karein aur apna naam aur email global configuration me set karein. Har project commit par yehi author details record hongi.",
    descriptionMac: "Git version check karein aur ~/.gitconfig me global developer profile set karein taaki GitHub commits aapke account se link ho sakein.",
    descriptionLinux: "Git binaries confirm karein aur global author identity configure karein.",
    screenshotLinux: "/screenshots/day1/step2_git_linux.png",
    takeaway: "Git har commit ke sath aapka name aur email cryptographically record karta hai taaki team ko pata chale code kisne likha hai."
  },
  {
    step: 3,
    title: "Workspace Bootstrapping & Local Repository Initialization",
    badge: "Workspace Setup",
    commandWin: "mkdir nextsem-fullstack-lab\ncd nextsem-fullstack-lab\ngit init\ncode .",
    commandMac: "mkdir -p ~/Development/nextsem-fullstack-lab\ncd ~/Development/nextsem-fullstack-lab\ngit init\ncode .",
    commandLinux: "mkdir -p ~/nextsem-fullstack-lab\ncd ~/nextsem-fullstack-lab\ngit init\ncode .",
    descriptionWin: "Apne computer me pehla web project folder banayein (`mkdir`), us folder ke andar enter karein (`cd`), Git initialize karein (`git init`), aur direct VS Code me open karein (`code .`).",
    descriptionMac: "Development folder create karein, local git repository initialize karein aur seedha VS Code editor launch karein.",
    descriptionLinux: "Terminal se project folder banakar git tracking shuru karein aur VS Code me editor open karein.",
    screenshotLinux: "/screenshots/day1/step3_clone_linux.png",
    takeaway: "'git init' chalane par folder me ek hidden '.git' metadata catalog ban jata hai jo files ke har change ko track karta hai."
  },
  {
    step: 4,
    title: "Creating First Web File, Staging & First Commit",
    badge: "Atomic Commits",
    commandWin: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit status\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and initial commit\"",
    commandMac: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit status\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and initial commit\"",
    commandLinux: "echo \"# Full Stack Web Engineering - NextSem Academy\" > README.md\ngit status\ngit add README.md\ngit commit -m \"feat: Day 1 workspace setup and initial commit\"",
    descriptionWin: "README.md file banayein, 'git status' se check karein ki file track hui ya nahi, 'git add' se stage karein, aur apna pehla milestone commit karein.",
    descriptionMac: "Terminal se README.md file generate karein, git staging index me add karein aur clean semantic commit message record karein.",
    descriptionLinux: "File create karein, modified status inspect karein aur pehla git snapshot save karein.",
    screenshotWin: "/screenshots/day1/step4_commit_win11.png",
    screenshotLinux: "/screenshots/day1/step4_log_linux.png",
    takeaway: "Git me pehle 'git add' se files ko stage kiya jata hai, fir 'git commit' se permanent snapshot save hota hai."
  },
  {
    step: 5,
    title: "GitHub Remote Linking & Cloud Push",
    badge: "Cloud Sync",
    installPrereq: {
      toolName: "Free GitHub Account",
      downloadUrl: "https://github.com/signup",
      installGuideWin: "Agar aapka GitHub account nahi hai to github.com/signup par jakar 2 minute me free account banayein aur 'New Repository' par click karein.",
      installGuideMac: "github.com/signup par jakar free profile register karein aur naya empty repository create karein.",
      installGuideLinux: "GitHub par free student/developer account sign up karein."
    },
    commandWin: "git remote add origin https://github.com/<your-username>/nextsem-fullstack-lab.git\ngit branch -M main\ngit push -u origin main",
    commandMac: "git remote add origin https://github.com/<your-username>/nextsem-fullstack-lab.git\ngit branch -M main\ngit push -u origin main",
    commandLinux: "git remote add origin https://github.com/<your-username>/nextsem-fullstack-lab.git\ngit branch -M main\ngit push -u origin main",
    descriptionWin: "Apne GitHub repository ka URL link karein aur apna local project cloud par push karein. Ab aapka code internet par live aur safe hai!",
    descriptionMac: "GitHub upstream origin add karein aur main branch ko cloud remote repository par push karein.",
    descriptionLinux: "Remote origin connect karke local commit history ko GitHub repository par sync karein.",
    screenshotWin: "/screenshots/day1/step5_push_win11.png",
    screenshotLinux: "/screenshots/day1/step5_verified_linux.png",
    takeaway: "GitHub par push karne ke baad aapka code kabhi lost nahi hota aur team ke sath easily share kiya ja sakta hai."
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
  const [studentOS, setStudentOS] = useState<SupportedOS>("windows");
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showLessonList, setShowLessonList] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nextsem_student_os") as SupportedOS;
      if (saved && OS_DATA[saved]) {
        setStudentOS(saved);
      } else if (typeof navigator !== "undefined") {
        const ua = navigator.userAgent.toLowerCase();
        if (ua.includes("mac")) setStudentOS("mac");
        else if (ua.includes("linux")) setStudentOS("linux");
        else setStudentOS("windows");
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

  const toggleStepDone = (stepNum: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepNum) ? prev.filter(s => s !== stepNum) : [...prev, stepNum]
    );
  };

  const nextLesson = CHRONOLOGICAL_LESSONS[1]; // Day 2
  const allStepsDone = completedSteps.length >= LAB_STEPS.length;

  return (
    <div className="min-h-screen bg-[#111216] text-gray-200 flex flex-col">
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
                Beginner Friendly Lab &bull; Step-by-Step Software Installation &bull; Node.js LTS &bull; Git &bull; GitHub Push
              </p>
            </div>

            {nextLesson && (
              <Link
                href={nextLesson.href}
                className="self-start md:self-auto shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#04AA6D] transition-colors group"
              >
                <div className="text-right">
                  <div className="text-[10px] font-mono uppercase text-slate-400 group-hover:text-[#04AA6D]">Up Next</div>
                  <div className="text-xs font-bold text-white">Day 2: HTML Headings »</div>
                </div>
                <div className="w-7 h-7 rounded-lg bg-[#04AA6D]/15 border border-[#04AA6D]/30 flex items-center justify-center text-[#04AA6D] group-hover:bg-[#04AA6D] group-hover:text-black transition-colors">
                  <ArrowRight size={14} />
                </div>
              </Link>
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

        {/* ── STEP 0: MANDATORY INTERACTIVE OS SELECTION & TERMINAL ONBOARDING ── */}
        <StudentOSSelectorCard
          day={1}
          onSelectOS={handleSelectOS}
        />

        {/* ── ACTIVE OS BANNER ── */}
        <div className="bg-[#181920] border border-gray-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase">
                Active OS Profile
              </span>
              <span className="text-xs text-slate-400">Step-by-Step Hands-On Guide</span>
            </div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Selected Environment:</span>
              <span className="text-cyan-400 font-mono font-extrabold flex items-center gap-1.5">
                {OS_DATA[studentOS].icon} {OS_DATA[studentOS].name}
              </span>
            </h2>
            <p className="text-xs text-slate-300 max-w-xl">
              Agar aapne pehle koi software install nahi kiya hai, to har step me official direct download links aur installation guide provide ki gayi hai. Install karne ke baad commands run karein aur &quot;Mark Done&quot; par click karein.
            </p>
          </div>

          <div className="flex items-center bg-[#111216] p-1.5 rounded-xl border border-gray-700/60 self-start sm:self-auto shrink-0 gap-1">
            {(["windows", "mac", "linux"] as SupportedOS[]).map((osKey) => {
              const os = OS_DATA[osKey];
              const isActive = studentOS === osKey;
              return (
                <button
                  key={osKey}
                  type="button"
                  onClick={() => handleSelectOS(osKey)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-bold"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  <span>{os.icon}</span>
                  <span className="hidden sm:inline">{osKey === "windows" ? "Windows" : osKey === "mac" ? "macOS" : "Linux"}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 5 LABORATORY STEPS (WITH SOFTWARE DOWNLOAD & DETAILED GUIDES) ── */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <Layers size={16} className="text-[#04AA6D]" />
              <span>Interactive Hands-On Lab Tasks ({completedSteps.length}/{LAB_STEPS.length} Completed)</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">
              {allStepsDone ? "🎉 All Tasks Done!" : "Complete each step on your machine"}
            </span>
          </div>

          {LAB_STEPS.map((lab) => {
            const isStepDone = completedSteps.includes(lab.step);
            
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

            return (
              <div 
                key={lab.step}
                className={`bg-[#181920] border rounded-2xl p-4 sm:p-6 transition-all shadow-lg space-y-4 ${
                  isStepDone 
                    ? "border-emerald-500/60 bg-[#141d1a]" 
                    : "border-gray-800 hover:border-gray-700"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800/80 pb-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleStepDone(lab.step)}
                      className={`w-8 h-8 rounded-lg font-bold text-sm flex items-center justify-center font-mono transition-all cursor-pointer ${
                        isStepDone
                          ? "bg-emerald-500 text-black shadow-md shadow-emerald-950"
                          : "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20"
                      }`}
                      title={isStepDone ? "Mark as Incomplete" : "Mark as Completed on my machine"}
                    >
                      {isStepDone ? <Check size={16} className="stroke-[3]" /> : `0${lab.step}`}
                    </button>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">{lab.title}</h3>
                      <div className="text-[11px] text-slate-400">
                        Target Shell: <span className="text-emerald-400 font-mono">{OS_DATA[studentOS].terminalName}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase px-2.5 py-1 rounded bg-[#22242f] text-gray-400 border border-gray-700/50">
                      {lab.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStepDone(lab.step)}
                      className={`text-xs px-2.5 py-1 rounded-md font-bold transition-all flex items-center gap-1 cursor-pointer ${
                        isStepDone
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                      }`}
                    >
                      {isStepDone ? (
                        <>
                          <CheckCircle2 size={12} className="text-emerald-400" />
                          <span>Done</span>
                        </>
                      ) : (
                        <span>Mark Done</span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Direct Software Download Box (if tool needs to be installed first) */}
                {lab.installPrereq && (
                  <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-500/30 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-blue-400 font-bold">
                        <Download size={14} />
                        <span>Prerequisite: Install {lab.installPrereq.toolName} first</span>
                      </div>
                      <a
                        href={lab.installPrereq.downloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] transition-colors"
                      >
                        <span>Official Download Link</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      💡 <strong>Install Kaise Karein ({OS_DATA[studentOS].name}): </strong> {currentInstall}
                    </p>
                  </div>
                )}

                <p className="text-xs text-gray-300 leading-relaxed">
                  {currentDesc}
                </p>

                {/* Code Terminal Block */}
                <div className="bg-[#0f1014] border border-gray-800/80 rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-[#14151b] border-b border-gray-800 text-[11px] font-mono text-gray-400">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{OS_DATA[studentOS].name}: {OS_DATA[studentOS].terminalName}</span>
                    </div>
                    <button
                      onClick={() => handleCopy(currentCmd, lab.step)}
                      className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer"
                    >
                      {copiedIndex === lab.step ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3 sm:p-4 text-xs font-mono text-cyan-300/90 whitespace-pre overflow-x-auto">
                    {currentCmd}
                  </pre>
                </div>

                {/* Live Verified Screenshot Proof */}
                {currentScreenshot && (
                  <div className="pt-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verified Execution Reference ({studentOS === "windows" ? "Windows 11" : studentOS === "mac" ? "macOS Terminal" : "Linux Mint 22"}):</span>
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
                <div className="text-[11px] text-gray-400 bg-[#14151b] p-3 rounded-lg border border-gray-800 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Engineering Insight:</strong> {lab.takeaway}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── STEP PROGRESS & UNLOCK GATEKEEPER BANNER ── */}
        {!allStepsDone && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start sm:items-center justify-between gap-3 text-xs text-amber-300">
            <div className="flex items-start gap-2.5">
              <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-400" />
              <div>
                <strong>Lab Steps Remaining:</strong> Complete all 5 terminal verification tasks on your {OS_DATA[studentOS].name} machine and click &quot;Mark Done&quot; on each to ensure your dev environment is ready for Day 2.
              </div>
            </div>
            <span className="font-mono font-bold text-amber-400 shrink-0">
              {completedSteps.length} / 5
            </span>
          </div>
        )}

        {/* ── BOTTOM PREVIOUS / NEXT LESSON BAR (CHRONOLOGICAL) ── */}
        <div className="bg-[#181920] border border-gray-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <Link
            href="/full-stack-web-development-roadmap"
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#111216] border border-gray-800 hover:border-gray-700 text-gray-300 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>« View Full Roadmap</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span>Progress:</span>
            <span className={allStepsDone ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
              {allStepsDone ? "Day 01 Fully Completed 🎉" : `${completedSteps.length}/5 Tasks Done`}
            </span>
          </div>

          {nextLesson && (
            <Link
              href={nextLesson.href}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                allStepsDone
                  ? "bg-[#04AA6D] hover:bg-[#039861] text-black"
                  : "bg-slate-800 hover:bg-[#04AA6D] text-slate-200 hover:text-black border border-slate-700"
              }`}
            >
              <span>Continue to Day 2: HTML Headings »</span>
              <ArrowRight size={14} />
            </Link>
          )}
        </div>

        {/* Footer & Upstream Link */}
        <div className="pt-4 border-t border-gray-800 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            GitHub Repository: <a href="https://github.com/nextsemorg/nextsem-cli" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">github.com/nextsemorg/nextsem-cli</a>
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
