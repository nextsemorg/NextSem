"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Play,
  ArrowRight,
  Code2,
  Terminal,
  Sparkles,
  Laptop,
  CheckCircle2,
  ShieldCheck,
  Zap,
  BookOpen,
  ChevronRight,
  ExternalLink,
  Layers,
  Copy,
  Check,
  Compass,
  GraduationCap,
  Briefcase,
  GitBranch,
  Smartphone,
  Globe,
  Search
} from "lucide-react";
import WindowsIcon from "@/components/WindowsIcon";
import MultiTierCoursesPrototype from "@/components/portal/MultiTierCoursesPrototype";
import LiveFullStackJobsWidget from "@/components/LiveFullStackJobsWidget";
import SeamlessHeroSearch from "@/components/SeamlessHeroSearch";
import BcaStoriesTray from "@/components/bca/BcaStoriesTray";

type CodeSnippetLang = "html" | "c" | "python" | "css";

const CODE_SNIPPETS: Record<CodeSnippetLang, { title: string; filename: string; code: string; previewText: string; playgroundUrl: string }> = {
  html: {
    title: "HTML5 Semantic Web",
    filename: "index.html — VS Code",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Nextsem Academy</title>
</head>
<body>
  <h1>Hello, World! 🚀</h1>
  <p>Building real web projects on 🪟 Windows 11.</p>
</body>
</html>`,
    previewText: "Hello, World! 🚀",
    playgroundUrl: "/playground"
  },
  c: {
    title: "C Language (BCS-031)",
    filename: "pointers.c — GCC 14",
    code: `#include <stdio.h>

int main() {
  int score = 100;
  int *ptr = &score; // Memory pointer
  
  printf("Score Value: %d\\n", *ptr);
  printf("RAM Address: %p\\n", ptr);
  return 0;
}`,
    previewText: "Score: 100 [RAM: 0x7ffd9b8]",
    playgroundUrl: "/c"
  },
  python: {
    title: "Python 3 Automation",
    filename: "automate.py — Python 3.12",
    code: `# Nextsem Python Automation
def analyze_students(scores):
    passed = [s for s in scores if s >= 40]
    return f"Passed: {len(passed)}/{len(scores)}"

scores = [88, 92, 35, 76, 95]
print(analyze_students(scores))`,
    previewText: "Passed: 4/5 Students",
    playgroundUrl: "/playground"
  },
  css: {
    title: "CSS3 Bento & Grid",
    filename: "styles.css — Modern UI",
    code: `.bento-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  background: color-mix(in oklch, #38bdf8 15%, #070b14);
  border-radius: 24px;
}`,
    previewText: "Modern Bento Grid (117 Tips)",
    playgroundUrl: "/css/"
  }
};

export default function SimpleHeroClient() {
  const [activeLang, setActiveLang] = useState<CodeSnippetLang>("html");
  const [copied, setCopied] = useState(false);

  const activeSnippet = CODE_SNIPPETS[activeLang];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col w-full bg-[#0d0e12] text-white">
      {/* ── 1. REVAMPED HERO BANNER: 100% FULL-STACK WEB DEVELOPER FOCUSED ── */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20 border-b border-slate-800/60 bg-gradient-to-b from-[#17181c] via-[#111216] to-[#0d0e12]">
        {/* Glow ambient cyber ring & background lights */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-cyan-500/20 blur-[130px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 right-10 w-[380px] h-[280px] bg-cyan-500/10 blur-[110px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            
            {/* Top Command Center Bar: Search + High-Impact Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-3">
              <div className="w-full sm:max-w-lg">
                <SeamlessHeroSearch />
              </div>

              {/* High-Impact Badge Card */}
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-[#131d1a] to-emerald-950/50 border border-emerald-500/40 shadow-lg shadow-emerald-950/40 text-left shrink-0 self-center">
                <div className="w-7 h-7 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-[#04AA6D] shrink-0">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 block leading-tight">
                    100% Free Full-Stack Web Engineering
                  </span>
                  <span className="text-[10px] text-slate-300 font-medium block leading-tight">
                    Official Open Curriculum by NextSem Academy
                  </span>
                </div>
              </div>
            </div>

            {/* Pathway Quick Action Category Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <Link
                href="/full-stack-web-development-roadmap"
                className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <span>🗺️ Full-Stack Roadmap</span>
              </Link>
              <Link
                href="/course"
                className="px-3.5 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <span>⚡ 299+ Web Lessons</span>
              </Link>
              <Link
                href="/bca/practical"
                className="px-3.5 py-1.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <span>💻 50-Day Coding Lab</span>
              </Link>
              <Link
                href="/jobs"
                className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <span>💼 Web Developer Jobs</span>
              </Link>
            </div>

            {/* Main Centered Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Become a Production-Ready{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-[#04AA6D] to-teal-300">
                Full Stack Web Developer.
              </span>
            </h1>

            {/* High-Impact Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
              Master modern end-to-end web software engineering with <strong>NextSem Academy</strong>. Build real-world applications with HTML5, Modern CSS3, JavaScript ES6+, React 19, Node.js REST APIs, and Cloud deployment — verified line-by-line with <span className="text-white font-bold inline-flex items-center gap-1"><WindowsIcon className="w-4 h-4 inline-block text-cyan-400" /> Windows 11</span> VS Code, Git CLI, and automated GitHub workflows.
            </p>

            {/* Quick Highlights */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#04AA6D]" />
                <span className="text-white font-semibold">React 19 + Node.js Full Stack</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#04AA6D]" />
                <span className="text-white font-semibold">100% Free &amp; Open-Source</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#04AA6D]" />
                <span className="text-white font-semibold">GitHub Commits Verified</span>
              </div>
            </div>

            {/* Start Your Journey & Complete Roadmap Dual CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/webdeveloper/day-1"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-[#04AA6D] to-teal-500 text-white font-black text-base sm:text-lg shadow-xl shadow-emerald-950/50 hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 border border-emerald-400/40 group"
              >
                <span>🚀 Start Your Journey</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/full-stack-web-development-roadmap"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 hover:text-white font-bold text-sm sm:text-base border border-slate-700 transition-all"
              >
                <span>🗺️ View Complete Roadmap</span>
              </Link>
            </div>

            {/* ── 2. REAL-TIME STUDENT COMMUNITY FEED (Option 2 Highlight) ── */}
            <div className="pt-6 w-full text-left">
              <BcaStoriesTray />
            </div>

            {/* ── 3. INTERACTIVE 4-STEP ROADMAP VISUAL FLOW (Option 2 Bottom Highlight) ── */}
            <div className="pt-6 border-t border-slate-800/80">
              <div className="flex items-center justify-between mb-4 px-1 text-left">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
                    4-Stage Career Pathway
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-white">
                    End-to-End Full Stack Roadmap
                  </h3>
                </div>
                <Link
                  href="/full-stack-web-development-roadmap"
                  className="text-xs font-bold text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <span>Full Roadmap</span>
                  <ChevronRight size={13} />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
                <Link
                  href="/html"
                  className="p-3.5 rounded-2xl bg-[#14151a] hover:bg-[#181a20] border border-slate-800/80 hover:border-emerald-500/50 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Phase 1
                    </span>
                    <span className="text-xs text-slate-500 group-hover:text-emerald-400 transition-colors">➔</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-300">
                    Foundations
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    HTML5, Modern CSS3, Windows 11 VS Code &amp; Git CLI
                  </p>
                </Link>

                <Link
                  href="/react"
                  className="p-3.5 rounded-2xl bg-[#14151a] hover:bg-[#181a20] border border-slate-800/80 hover:border-cyan-500/50 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Phase 2
                    </span>
                    <span className="text-xs text-slate-500 group-hover:text-cyan-400 transition-colors">➔</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300">
                    Frontend Engineering
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    JavaScript ES6+, React 19, Hooks &amp; State Management
                  </p>
                </Link>

                <Link
                  href="/node"
                  className="p-3.5 rounded-2xl bg-[#14151a] hover:bg-[#181a20] border border-slate-800/80 hover:border-purple-500/50 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      Phase 3
                    </span>
                    <span className="text-xs text-slate-500 group-hover:text-purple-400 transition-colors">➔</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-purple-300">
                    Backend &amp; APIs
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Node.js, Express REST APIs, Databases &amp; Auth
                  </p>
                </Link>

                <Link
                  href="/bca/practical"
                  className="p-3.5 rounded-2xl bg-[#14151a] hover:bg-[#181a20] border border-slate-800/80 hover:border-amber-500/50 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      Phase 4
                    </span>
                    <span className="text-xs text-slate-500 group-hover:text-amber-400 transition-colors">➔</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300">
                    50-Day Lab &amp; Capstone
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Real GitHub portfolio, Live Deployments &amp; Jobs
                  </p>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. WHY NEXTSEM ACADEMY? (MOVED TO START, RIGHT ABOVE JOBS) ── */}
      <section className="py-14 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-slate-800/80 bg-gradient-to-b from-[#111216] to-[#0c0d11]">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-emerald-400 text-xs font-extrabold uppercase tracking-wider border border-slate-700">
            <span>🛡️</span>
            <span>The Nextsem Standard</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3">
            Why Learn on Nextsem Academy?
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Engineered by <strong>NextSem Academy</strong> to make learning fast, visual, and backed by authentic open-source code repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-2xl bg-[#17181c] border border-slate-800/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[#04AA6D]">
              <Laptop className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-white">
              1-to-1 Windows 11 Verification
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every lesson provides matching step-by-step screenshots of VS Code and Command Prompt on 🪟 Windows 11. Verify your PC terminal outputs line-by-line against your mobile screen.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#17181c] border border-slate-800/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <GitBranch className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-white">
              Dedicated Open-Source GitHub Repositories
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every subject has its own GitHub repository. Students can star, fork, clone with 1-click, and build an authentic developer portfolio with real Git commit histories.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#17181c] border border-slate-800/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-white">
              100% Free Open Education
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              No credit card, no 7-day trials, no locked curriculum. You have full, unrestricted access to all K-12 schooling, college university materials, and developer sandboxes.
            </p>
          </div>

        </div>
      </section>

      {/* ── 3. LIVE FULL STACK WEB DEVELOPER JOBS AGGREGATOR (DYNAMIC API) ── */}
      <LiveFullStackJobsWidget />

      {/* ── 4. FINAL HIGH-CONVERSION CTA ── */}
      <section className="py-14 bg-gradient-to-r from-emerald-950/40 via-[#17181c] to-teal-950/40 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to Start Learning Today?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Choose your learning track or clone any open-source course repository directly onto your Windows 11 PC.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#multi-tier-hub"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#04AA6D] hover:bg-[#039861] text-white font-extrabold text-base shadow-xl shadow-emerald-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore All Courses &amp; Repositories »</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <Link
              href="/bca/practical"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-base border border-slate-700 transition-colors"
            >
              <Laptop className="w-5 h-5 text-emerald-400" />
              <span>Launch 50-Day Coding Lab</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
