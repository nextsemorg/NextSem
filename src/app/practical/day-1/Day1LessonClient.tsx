"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { 
  Terminal, ShieldCheck, CheckCircle2, 
  Copy, Check, ArrowRight, ArrowLeft, Sparkles,
  Monitor, Cpu, ListFilter, BookOpen, Layers,
  ChevronRight, ExternalLink
} from "lucide-react";
import WindowsIcon from "@/components/WindowsIcon";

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

// Chronological Sequence of Upcoming & Linked Lessons
const CHRONOLOGICAL_LESSONS = [
  { day: 1, title: "Dev Environment & Git Setup (Dual-OS)", phase: "Foundations", href: "/webdeveloper/day-1", active: true },
  { day: 2, title: "HTML Headings, Paragraphs & Text Formatting", phase: "HTML5", href: "/bca/practical/day-2-html-headings-paragraphs-text-formatting" },
  { day: 3, title: "HTML Links, Anchors & Image Assets", phase: "HTML5", href: "/bca/practical/day-3-html-links-and-images" },
  { day: 4, title: "HTML Ordered/Unordered Lists & Tables", phase: "HTML5", href: "/bca/practical/day-4-html-lists-and-tables" },
  { day: 5, title: "HTML Forms, Inputs & Client Validation", phase: "HTML5", href: "/bca/practical/day-5-html-forms-and-input-elements" },
  { day: 6, title: "Semantic Tags & Complete Page Layout", phase: "HTML5", href: "/bca/practical/day-6-html-semantic-elements-and-page-structure" },
  { day: 7, title: "Capstone: Personal Developer Portfolio v1", phase: "Project", href: "/bca/practical/day-7-html-mini-project-student-profile-website" },
  { day: 8, title: "CSS3 Fundamentals & Style Connecting", phase: "CSS3", href: "/bca/practical/day-8-css-introduction-and-connecting-css" },
  { day: 9, title: "CSS Selectors, Specificity & Box Model", phase: "CSS3", href: "/bca/practical/day-9-css-selectors-and-basic-styling" },
  { day: 10, title: "Colors, Modern Typography & Layout Units", phase: "CSS3", href: "/bca/practical/day-10-css-colors-fonts-and-text-styling" },
  { day: 14, title: "Modern Flexbox Alignment & Responsive Rows", phase: "CSS Layout", href: "/bca/practical/day-14-flexbox-container-direction-justify-content" },
];

export default function Day1LessonClient() {
  const [osTab, setOsTab] = useState<"win" | "linux">("win");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showLessonList, setShowLessonList] = useState<boolean>(false);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const currentLessonIndex = 0; // Day 1
  const nextLesson = CHRONOLOGICAL_LESSONS[1]; // Day 2

  return (
    <div className="min-h-screen bg-[#111216] text-gray-200 flex flex-col">
      {/* Universal Top Header with Auto-Fullscreen hide/show */}
      <Header />

      <main className="flex-1 py-8 px-4 md:px-8">
        <div className="max-w-5xl mx-auto space-y-7">
        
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
                <span>Developer Environment & Git Setup (Dual-OS)</span>
              </h1>
              <p className="text-xs text-slate-400">
                Current Topic: Node.js LTS Runtime &bull; Git Global Identity &bull; GitHub Workspace Synchronization
              </p>
            </div>

            {/* Quick Next Lesson Pill */}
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

        {/* ── EXPANDABLE ALL-LESSONS MODAL / DRAWER (WHEN CLICKED) ── */}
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

        {/* ── DUAL-OS SWITCHER BANNER ── */}
        <div className="bg-[#181920] border border-gray-800 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Environment Verification Standard</span>
            <h2 className="text-base sm:text-lg font-bold text-white">Cross-Platform Verification: Windows 11 & Linux Mint</h2>
            <p className="text-xs text-gray-400 max-w-xl">
              Har command ko Windows 11 host aur Linux Mint 22 (VirtualBox) me live execute karke verified kiya gaya hai.
            </p>
          </div>

          {/* OS Switcher Tabs */}
          <div className="flex items-center bg-[#111216] p-1.5 rounded-xl border border-gray-700/60 self-start md:self-auto shrink-0">
            <button
              onClick={() => setOsTab("win")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                osTab === "win"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md font-bold"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Windows 11 Pro</span>
            </button>
            <button
              onClick={() => setOsTab("linux")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                osTab === "linux"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-bold"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Linux Mint 22</span>
            </button>
          </div>
        </div>

        {/* ── 5 LABORATORY STEPS ── */}
        <div className="space-y-6">
          {LAB_STEPS.map((lab) => {
            const currentCmd = osTab === "win" ? lab.commandWin : lab.commandLinux;
            const currentDesc = osTab === "win" ? lab.descriptionWin : lab.descriptionLinux;
            const currentScreenshot = osTab === "win" ? (lab.screenshotWin || lab.screenshotLinux) : (lab.screenshotLinux || lab.screenshotWin);

            return (
              <div 
                key={lab.step}
                className="bg-[#181920] border border-gray-800 rounded-2xl p-5 sm:p-6 transition-all hover:border-gray-700 shadow-lg space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800/80 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold text-sm flex items-center justify-center font-mono">
                      0{lab.step}
                    </span>
                    <h3 className="text-base font-bold text-white">{lab.title}</h3>
                  </div>
                  <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded bg-[#22242f] text-gray-400 border border-gray-700/50">
                    {lab.badge}
                  </span>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {currentDesc}
                </p>

                {/* Code Terminal Block */}
                <div className="bg-[#0f1014] border border-gray-800/80 rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 bg-[#14151b] border-b border-gray-800 text-[11px] font-mono text-gray-400">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{osTab === "win" ? "PowerShell 7 (pwsh)" : "Linux Mint Bash Terminal"}</span>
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
                  <pre className="p-4 text-xs font-mono text-cyan-300/90 whitespace-pre overflow-x-auto">
                    {currentCmd}
                  </pre>
                </div>

                {/* Live Verified Screenshot Proof */}
                {currentScreenshot && (
                  <div className="pt-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-2">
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
                <div className="text-[11px] text-gray-400 bg-[#14151b] p-3 rounded-lg border border-gray-800 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Engineering Insight:</strong> {lab.takeaway}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── BOTTOM PREVIOUS / NEXT LESSON BAR (CHRONOLOGICAL) ── */}
        <div className="bg-[#181920] border border-gray-800 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          {/* Previous Lesson */}
          <Link
            href="/full-stack-web-development-roadmap"
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#111216] border border-gray-800 hover:border-gray-700 text-gray-300 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>« View Full Roadmap</span>
          </Link>

          {/* Direct Lesson Jumper */}
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span>Progress:</span>
            <span className="text-[#04AA6D] font-bold">Day 01 Completed</span>
          </div>

          {/* Next Lesson */}
          {nextLesson && (
            <Link
              href={nextLesson.href}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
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
