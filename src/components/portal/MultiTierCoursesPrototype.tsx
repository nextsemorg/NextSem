"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Code2,
  Terminal,
  Sparkles,
  GitBranch,
  Copy,
  Check,
  ExternalLink,
  Play,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileCode2,
  Laptop
} from "lucide-react";

type TierType = "all" | "school" | "college" | "skills";

interface CourseItem {
  id: string;
  tier: "school" | "college" | "skills";
  tierLabel: string;
  tierColor: string;
  title: string;
  codeOrGrade: string;
  badge: string;
  badgeColor: string;
  description: string;
  topics: string[];
  repoName: string;
  repoUrl: string;
  cloneCmd: string;
  readUrl: string;
  studioUrl?: string;
  isRepoLive?: boolean;
}

const DEMO_COURSES: CourseItem[] = [
  // ── TIER 1: SCHOOL LEVEL (K-12 & NIOS) ──
  {
    id: "ncert-class10-science",
    tier: "school",
    tierLabel: "🎒 School Level (K–12)",
    tierColor: "text-amber-400 bg-amber-950/70 border-amber-800/80",
    title: "Class 10 Science & Chemical Reactions",
    codeOrGrade: "CBSE Class 10 • NCERT",
    badge: "Bilingual (द्विभाषी)",
    badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    description: "Rationalized NEP 2026 NCERT textbook notes, bilingual line-by-line chapter exercises, balanced chemical equations, and virtual lab experiments.",
    topics: ["Chemical Equations & Balancing", "Acids, Bases & Salts", "Metals & Non-Metals", "Virtual Acid-Base Titration Lab"],
    repoName: "nextsem-manoj/ncert",
    repoUrl: "https://github.com/nextsem-manoj/ncert",
    cloneCmd: "git clone https://github.com/nextsem-manoj/ncert.git",
    readUrl: "https://nextsem-ncert-2403.web.app/?class=10",
    studioUrl: "https://nextsem-ncert-2403.web.app/",
    isRepoLive: true
  },
  {
    id: "middle-school-doubt-portal",
    tier: "school",
    tierLabel: "🎒 School Level (K–12)",
    tierColor: "text-amber-400 bg-amber-950/70 border-amber-800/80",
    title: "Middle School Diagnostic Studio (Classes 6–8)",
    codeOrGrade: "Classes 6th, 7th & 8th",
    badge: "Stitch Design 2026",
    badgeColor: "bg-orange-500/10 text-orange-300 border-orange-500/30",
    description: "Google Stitch powered Middle School portal for Mathematics & Science conceptual diagnostics with 0ms Google OAuth hydration.",
    topics: ["Integers & Fractions Studio", "Science Diagnostic Quizzes", "Interactive Concept Worksheets", "Formula Cheat Sheets"],
    repoName: "nextsem-manoj/school-labs",
    repoUrl: "https://github.com/nextsem-manoj/school-labs",
    cloneCmd: "git clone https://github.com/nextsem-manoj/school-labs.git",
    readUrl: "https://nextsem-ncert-2403.web.app/middle-school-doubt-diagnostic-studio.html",
    studioUrl: "https://nextsem-ncert-2403.web.app/middle-school-doubt-diagnostic-studio.html",
    isRepoLive: false
  },

  // ── TIER 2: COLLEGE LEVEL (BCA, MCA & B.TECH) ──
  {
    id: "bca-c-programming",
    tier: "college",
    tierLabel: "🎓 College Degree (BCA/MCA)",
    tierColor: "text-blue-400 bg-blue-950/70 border-blue-800/80",
    title: "C Programming & Pointer Memory Architecture",
    codeOrGrade: "BCS-031 • BCA Sem 2",
    badge: "Visual Logic Simulator",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    description: "Complete university syllabus for C language: physical memory pointers, dynamic heap allocation, stack frames, structs, and 50 solved term-end exam questions.",
    topics: ["Memory Addresses & Pointers (*, &)", "Dynamic Memory (malloc, free)", "Recursion Call Stack Visualizer", "Solved Previous Year Papers"],
    repoName: "nextsem-manoj/bca-c-programming",
    repoUrl: "https://github.com/nextsem-manoj/bca-c-programming",
    cloneCmd: "git clone https://github.com/nextsem-manoj/bca-c-programming.git",
    readUrl: "/bca",
    studioUrl: "/c",
    isRepoLive: true
  },
  {
    id: "bca-dbms-sql",
    tier: "college",
    tierLabel: "🎓 College Degree (BCA/MCA)",
    tierColor: "text-blue-400 bg-blue-950/70 border-blue-800/80",
    title: "Database Management Systems (DBMS) & SQL Lab",
    codeOrGrade: "MCS-023 • BCA Sem 3",
    badge: "University Lab Viva",
    badgeColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
    description: "Relational database schema modeling, ER-diagrams, 1NF to BCNF normalization proofs, ACID transactions, and live SQL query execution.",
    topics: ["ER-Diagram to Table Mapping", "SQL Joins, Group By & Subqueries", "Normalization (1NF, 2NF, 3NF, BCNF)", "Practical Viva Exam Kit"],
    repoName: "nextsem-manoj/bca-dbms-sql",
    repoUrl: "https://github.com/nextsem-manoj/bca-dbms-sql",
    cloneCmd: "git clone https://github.com/nextsem-manoj/bca-dbms-sql.git",
    readUrl: "/bca",
    studioUrl: "/bca/practical",
    isRepoLive: false
  },

  // ── TIER 3: SKILL-BASED (CODING LABS & WEB DEV) ──
  {
    id: "css-ecosystem",
    tier: "skills",
    tierLabel: "💻 Skill-Based Coding Lab",
    tierColor: "text-emerald-400 bg-emerald-950/70 border-emerald-800/80",
    title: "CSS3 Skills, 117+ Tips & 4 Component Studios",
    codeOrGrade: "Industry Frontend Track",
    badge: "🟢 LIVE ON GITHUB & PROD",
    badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    description: "Comprehensive modern CSS library featuring 117 tips, Apple & Vercel Bento Grid studio, Creative 3D UI kit, Quantum loaders, and :has() selectors lab.",
    topics: ["117+ Live CSS Tips Sandbox", "Bento Grid & Container Queries", "Creative 3D UI Components Kit", "Modern Animations & Loaders"],
    repoName: "nextsem-manoj/css",
    repoUrl: "https://github.com/nextsem-manoj/css",
    cloneCmd: "git clone https://github.com/nextsem-manoj/css.git",
    readUrl: "/css/css-introduction-syntax-selectors/",
    studioUrl: "/css/",
    isRepoLive: true
  },
  {
    id: "html-semantic-web",
    tier: "skills",
    tierLabel: "💻 Skill-Based Coding Lab",
    tierColor: "text-emerald-400 bg-emerald-950/70 border-emerald-800/80",
    title: "HTML5 Semantic Web Architecture & Tag Labs",
    codeOrGrade: "Foundational Web Track",
    badge: "102 Lessons Live",
    badgeColor: "bg-teal-500/10 text-teal-300 border-teal-500/30",
    description: "102 structured tag lessons written using the 5-point concise standard, pure HTML5 markup (no CSS/JS confusion), and 1-to-1 Windows 11 Chrome screenshots.",
    topics: ["Semantic Document Outlines", "Accessible Form Controls & Tables", "HTML5 Canvas 2D Graphics", "1-to-1 Windows 11 Verification"],
    repoName: "nextsem-manoj/html",
    repoUrl: "https://github.com/nextsem-manoj/html",
    cloneCmd: "git clone https://github.com/nextsem-manoj/html.git",
    readUrl: "/html",
    studioUrl: "/playground",
    isRepoLive: false
  },
  {
    id: "windows-cli-automation",
    tier: "skills",
    tierLabel: "💻 Skill-Based Coding Lab",
    tierColor: "text-emerald-400 bg-emerald-950/70 border-emerald-800/80",
    title: "Windows 11 Command Prompt (CLI) & Automation",
    codeOrGrade: "System & Terminal Track",
    badge: "101 Terminal Lessons",
    badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    description: "Eliminate terminal fear! 101 step-by-step Command Prompt commands, directory traversal, disk partitioning, network troubleshooting, and batch scripting.",
    topics: ["File Operations (dir, mkdir, copy, type)", "Network Tools (ping, ipconfig, netstat)", "Batch Scripting (.bat automation)", "Windows 11 Terminal Matching"],
    repoName: "nextsem-manoj/cli",
    repoUrl: "https://github.com/nextsem-manoj/cli",
    cloneCmd: "git clone https://github.com/nextsem-manoj/cli.git",
    readUrl: "/cli",
    studioUrl: "/terminal-fast-track",
    isRepoLive: false
  },
  {
    id: "bca-50-day-coding-sprint",
    tier: "skills",
    tierLabel: "💻 Skill-Based Coding Lab",
    tierColor: "text-emerald-400 bg-emerald-950/70 border-emerald-800/80",
    title: "50-Day Practical Coding Lab with GitHub Verification",
    codeOrGrade: "Capstone Placement Sprint",
    badge: "Automated API Checks",
    badgeColor: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    description: "Daily guided programming specifications. Students implement code locally in Windows 11 VS Code, push to GitHub, and pass automated test suites.",
    topics: ["Guided VS Code Specifications", "Live GitHub Commit Verification", "Full-Stack Project Capstones", "Automated Student Progress Badges"],
    repoName: "nextsem-manoj/50-days-coding-lab",
    repoUrl: "https://github.com/nextsem-manoj/bca.git",
    cloneCmd: "git clone https://github.com/nextsem-manoj/bca.git",
    readUrl: "/bca/practical",
    studioUrl: "/bca/practical/how-it-works",
    isRepoLive: true
  }
];

export default function MultiTierCoursesPrototype() {
  const [activeTier, setActiveTier] = useState<TierType>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCourses = DEMO_COURSES.filter((c) => {
    if (activeTier === "all") return true;
    return c.tier === activeTier;
  });

  const handleCopyClone = (course: CourseItem) => {
    navigator.clipboard.writeText(course.cloneCmd);
    setCopiedId(course.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="multi-tier-hub" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-slate-800/80">
      
      {/* ── SECTION HEADER ── */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-black uppercase tracking-wider border border-emerald-500/30 shadow-sm">
          <Sparkles className="w-4 h-4 text-[#04AA6D]" />
          <span>Unified 3-Tier Multi-Repository Architecture</span>
        </div>

        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
          One Platform. All Levels.{" "}
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-[#04AA6D] to-teal-300">
            Dedicated GitHub Repositories for Every Course.
          </span>
        </h2>

        <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
          Whether you are in school, studying for university college exams, or building production software—every course is a clean, standalone open-source repository you can read online or clone to your PC.
        </p>

        {/* ── 3-TIER INTERACTIVE FILTER TABS ── */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setActiveTier("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTier === "all"
                ? "bg-white text-black shadow-lg shadow-white/10"
                : "bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/80"
            }`}
          >
            🌟 All Levels ({DEMO_COURSES.length})
          </button>

          <button
            onClick={() => setActiveTier("school")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              activeTier === "school"
                ? "bg-amber-400 text-black shadow-lg shadow-amber-400/20"
                : "bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/80"
            }`}
          >
            <span>🎒 School Level (K–12)</span>
          </button>

          <button
            onClick={() => setActiveTier("college")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              activeTier === "college"
                ? "bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                : "bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/80"
            }`}
          >
            <span>🎓 College Degrees (BCA/MCA)</span>
          </button>

          <button
            onClick={() => setActiveTier("skills")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              activeTier === "skills"
                ? "bg-[#04AA6D] text-white shadow-lg shadow-emerald-500/25"
                : "bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/80"
            }`}
          >
            <span>💻 Skill-Based Labs</span>
          </button>
        </div>
      </div>

      {/* ── COURSE REPOSITORY CARDS GRID ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="rounded-3xl bg-gradient-to-b from-[#16171f] to-[#101117] border border-slate-800/90 hover:border-slate-600 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between group space-y-6 shadow-xl relative overflow-hidden"
          >
            {/* Top Badges */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className={`text-[11px] font-black uppercase px-2.5 py-1 rounded-full border ${course.tierColor}`}>
                  {course.tierLabel}
                </span>

                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${course.badgeColor}`}>
                  {course.badge}
                </span>
              </div>

              {/* Title & Code */}
              <div>
                <div className="text-xs font-mono font-bold text-slate-400 mb-1">
                  {course.codeOrGrade}
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-emerald-400 transition-colors leading-snug">
                  {course.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                  {course.description}
                </p>
              </div>

              {/* Topics Pills */}
              <div className="space-y-2 border-t border-slate-800/80 pt-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Curriculum Modules Included:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {course.topics.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                    >
                      ✓ {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dedicated GitHub Repository Banner */}
              <div className="p-3 rounded-2xl bg-[#0c0d12] border border-slate-800 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <GitBranch className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-mono text-slate-400 truncate">
                    {course.repoName}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {course.isRepoLive ? (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                      Repo Ready ⭐
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                      In Queue ⏳
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* ── 4-ACTION INTERACTIVE TOOLBAR ── */}
            <div className="space-y-2.5 pt-4 border-t border-slate-800/90">
              
              {/* Row 1: Read Online & Run Studio Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={course.readUrl}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs transition-colors border border-slate-700"
                >
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Read Lessons</span>
                </Link>

                {course.studioUrl ? (
                  <Link
                    href={course.studioUrl}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-white font-extrabold text-xs transition-all shadow-md shadow-emerald-500/20"
                  >
                    <Play className="w-3.5 h-3.5 text-white" />
                    <span>Run Studio ⚡</span>
                  </Link>
                ) : (
                  <Link
                    href={course.readUrl}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-extrabold text-xs transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 text-slate-400" />
                    <span>View Outline</span>
                  </Link>
                )}
              </div>

              {/* Row 2: GitHub Repo Link & 1-Click Copy Clone Command */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={course.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1c1d25] hover:bg-[#252631] text-slate-300 hover:text-white font-bold text-xs transition-colors border border-slate-700/80"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  <span>GitHub Repository</span>
                </a>

                <button
                  onClick={() => handleCopyClone(course)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1c1d25] hover:bg-[#252631] text-slate-300 hover:text-white font-mono text-[11px] font-bold transition-colors border border-slate-700/80"
                  title="Copy git clone command to clipboard"
                >
                  {copiedId === course.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy git clone</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

